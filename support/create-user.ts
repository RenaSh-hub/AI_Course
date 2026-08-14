import type { APIRequestContext } from '@playwright/test';
import type { UserInput, UserRole } from '../test-data/factories/user.factory';
import { trackUserId } from './user-tracker';

export type CreatedUser = {
  id: string;
  email: string;
  name: string;
  role: UserRole;
};

/**
 * Creates a user via POST /api/users and tracks the id for cleanup.
 */
export async function createUserViaApi(
  request: APIRequestContext,
  user: UserInput,
): Promise<CreatedUser> {
  const token = process.env.DIDAXIS_API_TOKEN;
  if (!token) {
    throw new Error('DIDAXIS_API_TOKEN is not set');
  }

  const response = await request.post('/api/users', {
    headers: {
      Authorization: `Bearer ${token}`,
    },
    data: {
      name: user.name,
      email: user.email,
      password: user.password,
      role: user.role,
    },
  });

  if (response.status() !== 201) {
    const body = await response.text();
    throw new Error(`POST /api/users failed: ${response.status()} ${body}`);
  }

  const body = (await response.json()) as {
    data?: { id?: string; email?: string; name?: string; role?: UserRole };
  };
  const id = body?.data?.id;
  if (typeof id !== 'string' || id.length === 0) {
    throw new Error('POST /api/users did not return data.id');
  }

  trackUserId(id);

  return {
    id,
    email: typeof body.data?.email === 'string' ? body.data.email : user.email,
    name: typeof body.data?.name === 'string' ? body.data.name : user.name,
    role: (body.data?.role ?? user.role) as UserRole,
  };
}
