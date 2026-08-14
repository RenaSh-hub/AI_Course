import { cleanupCreatedPrograms } from './cleanup-programs';
import { cleanupCreatedUsers } from './cleanup-users';

export default async function globalTeardown(): Promise<void> {
  await cleanupCreatedPrograms();
  await cleanupCreatedUsers();
}
