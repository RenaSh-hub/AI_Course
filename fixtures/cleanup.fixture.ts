import { test as base, expect } from '@playwright/test';
import { trackProgramId } from '../support/program-tracker';
import { trackUserId } from '../support/user-tracker';

const PROGRAMS_POST = /\/api\/programs\/?$/;
const USERS_POST = /\/api\/users\/?$/;

export function trackProgram(uuid: string): void {
  trackProgramId(uuid);
}

export function trackUser(uuid: string): void {
  trackUserId(uuid);
}

export const test = base.extend({
  page: async ({ page }, use) => {
    page.on('response', async (response) => {
      const request = response.request();
      if (request.method() !== 'POST' || response.status() !== 201) {
        return;
      }

      let pathname: string;
      try {
        pathname = new URL(response.url()).pathname;
      } catch {
        return;
      }

      try {
        const body = await response.json();
        const id = body?.data?.id;
        if (typeof id !== 'string' || id.length === 0) {
          return;
        }

        if (PROGRAMS_POST.test(pathname)) {
          trackProgram(id);
          return;
        }

        if (USERS_POST.test(pathname)) {
          trackUser(id);
        }
      } catch {
        // Ignore non-JSON responses.
      }
    });

    await use(page);
  },
});

export { expect };
export type { Page, Locator } from '@playwright/test';
