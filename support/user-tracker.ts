import fs from 'fs';
import path from 'path';

export const USER_TRACKER_PATH = path.join(
  process.cwd(),
  '.test-artifacts',
  'created-user-ids.jsonl',
);

export function initUserTracker(): void {
  fs.mkdirSync(path.dirname(USER_TRACKER_PATH), { recursive: true });
  fs.writeFileSync(USER_TRACKER_PATH, '');
}

export function trackUserId(id: string): void {
  fs.appendFileSync(USER_TRACKER_PATH, `${id}\n`);
}

export function getTrackedUserIds(): string[] {
  if (!fs.existsSync(USER_TRACKER_PATH)) {
    return [];
  }

  const content = fs.readFileSync(USER_TRACKER_PATH, 'utf8').trim();
  if (!content) {
    return [];
  }

  return [...new Set(content.split('\n').filter(Boolean))];
}
