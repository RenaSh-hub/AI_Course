import type { FullResult, Reporter } from '@playwright/test/reporter';
import { cleanupCreatedPrograms } from './cleanup-programs';
import { cleanupCreatedUsers } from './cleanup-users';

class ProgramCleanupReporter implements Reporter {
  async onEnd(_result: FullResult): Promise<void> {
    await cleanupCreatedPrograms();
    await cleanupCreatedUsers();
  }
}

export default ProgramCleanupReporter;
