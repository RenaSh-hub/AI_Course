import { initTracker } from './program-tracker';
import { initUserTracker } from './user-tracker';

export default function globalSetup(): void {
  initTracker();
  initUserTracker();
}
