import { deactivateUsersByIds } from './deactivate-user';
import { getTrackedUserIds, initUserTracker } from './user-tracker';

export async function cleanupCreatedUsers(): Promise<void> {
  const userIds = getTrackedUserIds();
  if (userIds.length === 0) {
    return;
  }

  console.log(`Deactivating ${userIds.length} test user(s)...`);

  const results = await deactivateUsersByIds(userIds);

  for (const result of results) {
    if (!result.ok) {
      console.warn(
        `Failed to deactivate user ${result.id}: ${result.status} ${result.message}`,
      );
      continue;
    }

    console.log(`Deactivated user ${result.id}`);
  }

  initUserTracker();
}
