import type { Locator, Page } from '@playwright/test';
import { AppNavigation } from './components/app-navigation.js';
import { AddUserModal } from './components/add-user.modal.js';

export class SettingsPage {
  readonly path = '/settings';

  readonly heading: Locator;
  readonly usersHeading: Locator;
  readonly addUserButton: Locator;
  readonly nameColumnHeader: Locator;
  readonly emailColumnHeader: Locator;
  readonly roleColumnHeader: Locator;
  readonly activeColumnHeader: Locator;
  readonly addUserModal: AddUserModal;
  readonly nav: AppNavigation;

  constructor(private readonly page: Page) {
    this.heading = page.getByRole('heading', { name: 'Settings' });
    this.usersHeading = page.getByRole('heading', { name: 'Users' });
    this.addUserButton = page.getByRole('button', { name: 'Add User' });
    this.nameColumnHeader = page.getByRole('columnheader', { name: 'Name' });
    this.emailColumnHeader = page.getByRole('columnheader', { name: 'Email' });
    this.roleColumnHeader = page.getByRole('columnheader', { name: 'Role' });
    this.activeColumnHeader = page.getByRole('columnheader', { name: 'Active' });
    this.addUserModal = new AddUserModal(page);
    this.nav = new AppNavigation(page);
  }

  /**
   * Navigates to Settings and waits for the network to settle.
   */
  async goto(): Promise<void> {
    await this.page.goto(this.path);
    await this.page.waitForLoadState('networkidle');
  }

  /**
   * Opens the Add User dialog from the Users section.
   */
  async openAddUser(): Promise<void> {
    await this.addUserButton.click();
  }

  /**
   * Returns a table row matching the given name or email text.
   */
  userRow(nameOrEmail: string): Locator {
    return this.page.getByRole('row', { name: new RegExp(escapeRegExp(nameOrEmail), 'i') });
  }

  /**
   * All rows that include the given email (for duplicate-count assertions).
   */
  userRowsForEmail(email: string): Locator {
    return this.page.getByRole('row').filter({ hasText: email });
  }
}

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}
