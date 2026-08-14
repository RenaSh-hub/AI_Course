export type DeactivateUserResult = {
  id: string;
  ok: boolean;
  status: number;
  message: string;
};

function getConfig(): { token: string; baseUrl: string } | null {
  const token = process.env.DIDAXIS_API_TOKEN;
  const baseUrl = process.env.DIDAXIS_URL;

  if (!token || !baseUrl) {
    return null;
  }

  return { token, baseUrl };
}

/**
 * Soft-delete a user: PATCH /api/users/:id with `{ is_active: false }`.
 * Hard DELETE is not available (returns 404).
 */
export async function deactivateUserById(id: string): Promise<DeactivateUserResult> {
  const config = getConfig();
  if (!config) {
    return {
      id,
      ok: false,
      status: 0,
      message: 'DIDAXIS_API_TOKEN or DIDAXIS_URL is not set in .env',
    };
  }

  const response = await fetch(`${config.baseUrl}/api/users/${id}`, {
    method: 'PATCH',
    headers: {
      Authorization: `Bearer ${config.token}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ is_active: false }),
  });

  const body = await response.text();

  return {
    id,
    ok: response.ok,
    status: response.status,
    message: body,
  };
}

export async function deactivateUsersByIds(ids: string[]): Promise<DeactivateUserResult[]> {
  const results: DeactivateUserResult[] = [];

  for (const id of ids) {
    results.push(await deactivateUserById(id));
  }

  return results;
}
