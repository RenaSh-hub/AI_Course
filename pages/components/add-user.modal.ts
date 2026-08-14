import type { Locator, Page } from '@playwright/test';
import type { UserRole } from '../../test-data/factories/user.factory.js';

export class AddUserModal {
  readonly dialog: Locator;
  readonly heading: Locator;
  readonly nameInput: Locator;
  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly roleInput: Locator;
  readonly createUserButton: Locator;
  readonly closeButton: Locator;

  constructor(private readonly page: Page) {
    this.dialog = page.getByRole('dialog', { name: 'Add User' });
    this.heading = this.dialog.getByRole('heading', { name: 'Add User' });
    this.nameInput = this.dialog.getByRole('textbox', { name: 'Name' });
    this.emailInput = this.dialog.getByRole('textbox', { name: 'Email' });
    this.passwordInput = this.dialog.getByRole('textbox', { name: 'Password' });
    this.roleInput = this.dialog.getByRole('textbox', { name: 'Role' });
    this.createUserButton = this.dialog.getByRole('button', { name: 'Create User' });
    this.closeButton = this.dialog.getByRole('banner').getByRole('button');
  }

  /**
   * Fills Name, Email, and Password. Role is left unchanged unless selectRole is called.
   */
  async fill(name: string, email: string, password: string): Promise<void> {
    await this.nameInput.fill(name);
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
  }

  /**
   * Opens the Role listbox and selects ADMIN, EDITOR, or VIEWER.
   */
  async selectRole(role: UserRole): Promise<void> {
    await this.roleInput.click();
    await this.page.getByRole('option', { name: role }).click();
  }

  /**
   * Submits the Add User dialog via Create User.
   */
  async submit(): Promise<void> {
    await this.createUserButton.click();
  }

  /**
   * Closes the dialog via the banner icon button (no accessible name).
   */
  async close(): Promise<void> {
    await this.closeButton.click();
  }
}
