import { test, expect } from '../fixtures/cleanup.fixture';
import { SettingsPage } from '../pages/settings.page';
import { createUserViaApi } from '../support/create-user';
import {
  buildPasswordOfLength,
  buildUser,
} from '../test-data/factories/user.factory';
import { USER_PASSWORD_TOO_SHORT } from '../test-data/invalid-user-inputs';

test.describe('DS-214 — Add user in Settings', () => {
  test.beforeEach(async ({ page }) => {
    await new SettingsPage(page).goto();
  });

  test('TC-001 — Navigate to Settings and open Add User dialog', {
    tag: '@smoke',
  }, async ({ page }) => {
    const settings = new SettingsPage(page);

    await expect(page).toHaveURL(/\/settings/);
    await expect(settings.heading).toBeVisible();
    await expect(settings.usersHeading).toBeVisible();
    await expect(settings.addUserButton).toBeVisible();

    await settings.openAddUser();
    const modal = settings.addUserModal;

    await expect(modal.dialog).toBeVisible();
    await expect(modal.nameInput).toBeVisible();
    await expect(modal.emailInput).toBeVisible();
    await expect(modal.passwordInput).toBeVisible();
    await expect(modal.roleInput).toBeVisible();
    await expect(modal.roleInput).toHaveValue('EDITOR');
    await expect(modal.createUserButton).toBeDisabled();
  });

  test('TC-002 — Successfully create a user with EDITOR role', {
    tag: '@smoke',
  }, async ({ page }) => {
    const settings = new SettingsPage(page);
    const user = buildUser({ role: 'EDITOR' });

    await settings.openAddUser();
    const modal = settings.addUserModal;
    await expect(modal.dialog).toBeVisible();

    await modal.fill(user.name, user.email, user.password);
    await expect(modal.roleInput).toHaveValue('EDITOR');
    await expect(modal.createUserButton).toBeEnabled();
    await modal.submit();

    await expect(modal.dialog).not.toBeVisible();
    const row = settings.userRow(user.email);
    await expect(row).toBeVisible();
    await expect(row.getByText(user.name, { exact: true })).toBeVisible();
    await expect(row.getByText('EDITOR', { exact: true })).toBeVisible();
  });

  test('TC-003 — Create a user with VIEWER role', {
    tag: '@sanity',
  }, async ({ page }) => {
    const settings = new SettingsPage(page);
    const user = buildUser({ role: 'VIEWER' });

    await settings.openAddUser();
    const modal = settings.addUserModal;
    await modal.fill(user.name, user.email, user.password);
    await modal.selectRole('VIEWER');
    await expect(modal.createUserButton).toBeEnabled();
    await modal.submit();

    await expect(modal.dialog).not.toBeVisible();
    const row = settings.userRow(user.email);
    await expect(row).toBeVisible();
    await expect(row.getByText('VIEWER', { exact: true })).toBeVisible();
  });

  test('TC-004 — Create a user with ADMIN role', {
    tag: '@sanity',
  }, async ({ page }) => {
    const settings = new SettingsPage(page);
    const user = buildUser({ role: 'ADMIN' });

    await settings.openAddUser();
    const modal = settings.addUserModal;
    await modal.fill(user.name, user.email, user.password);
    await modal.selectRole('ADMIN');
    await expect(modal.createUserButton).toBeEnabled();
    await modal.submit();

    await expect(modal.dialog).not.toBeVisible();
    const row = settings.userRow(user.email);
    await expect(row).toBeVisible();
    await expect(row.getByText('ADMIN', { exact: true })).toBeVisible();
  });

  test('TC-005 — Create User stays disabled when required fields are empty', {
    tag: '@regression',
  }, async ({ page }) => {
    const settings = new SettingsPage(page);

    await settings.openAddUser();
    const modal = settings.addUserModal;
    await expect(modal.dialog).toBeVisible();

    await expect(modal.nameInput).toHaveValue('');
    await expect(modal.emailInput).toHaveValue('');
    await expect(modal.passwordInput).toHaveValue('');
    await expect(modal.createUserButton).toBeDisabled();
  });

  test('TC-006 — Create User stays disabled when Password is shorter than 8 characters', {
    tag: '@regression',
  }, async ({ page }) => {
    const settings = new SettingsPage(page);
    const user = buildUser();

    await settings.openAddUser();
    const modal = settings.addUserModal;
    await modal.nameInput.fill(user.name);
    await modal.emailInput.fill(user.email);
    await modal.passwordInput.fill(USER_PASSWORD_TOO_SHORT);

    await expect(modal.createUserButton).toBeDisabled();
  });

  test('TC-007 — Closing the dialog without submitting does not create a user', {
    tag: '@regression',
  }, async ({ page }) => {
    const settings = new SettingsPage(page);
    const user = buildUser();

    await settings.openAddUser();
    const modal = settings.addUserModal;
    await modal.fill(user.name, user.email, user.password);
    await modal.close();

    await expect(modal.dialog).not.toBeVisible();
    await expect(settings.userRowsForEmail(user.email)).toHaveCount(0);
  });

  test('TC-008 — User is not created when Create User remains disabled', {
    tag: '@regression',
  }, async ({ page }) => {
    const settings = new SettingsPage(page);

    await settings.openAddUser();
    const modal = settings.addUserModal;
    await expect(modal.createUserButton).toBeDisabled();

    const beforeCount = await page.getByRole('row').count();
    await modal.createUserButton.click({ force: true });

    await expect(modal.dialog).toBeVisible();
    await expect(page.getByRole('row')).toHaveCount(beforeCount);
  });

  test('TC-009 — Password of exactly 8 characters enables Create User', {
    tag: '@regression',
  }, async ({ page }) => {
    const settings = new SettingsPage(page);
    const user = buildUser();
    const eightCharPassword = buildPasswordOfLength(8);

    await settings.openAddUser();
    const modal = settings.addUserModal;
    await modal.nameInput.fill(user.name);
    await modal.emailInput.fill(user.email);
    await modal.passwordInput.fill(eightCharPassword);

    await expect(modal.createUserButton).toBeEnabled();
  });

  test('TC-010 — Name with special characters is accepted on create', {
    tag: '@regression',
  }, async ({ page }) => {
    const settings = new SettingsPage(page);
    const suffix = Date.now();
    const user = buildUser({
      name: `María O'Connor-Smith (QA) ${suffix}`,
    });

    await settings.openAddUser();
    const modal = settings.addUserModal;
    await modal.fill(user.name, user.email, user.password);
    await modal.submit();

    await expect(modal.dialog).not.toBeVisible();
    await expect(settings.userRow(user.email)).toBeVisible();
    await expect(
      settings.userRow(user.email).getByText(user.name, { exact: true }),
    ).toBeVisible();
  });

  test('TC-011 — Duplicate email is rejected', {
    tag: '@regression',
  }, async ({ page, request }) => {
    const settings = new SettingsPage(page);
    const seed = buildUser({ role: 'EDITOR' });
    await createUserViaApi(request, seed);

    await settings.goto();
    await expect(settings.userRowsForEmail(seed.email)).toHaveCount(1);

    const duplicateName = `QA Dup ${Date.now()}`;
    const duplicate = buildUser({
      email: seed.email,
      name: duplicateName,
    });

    await settings.openAddUser();
    const modal = settings.addUserModal;
    await modal.fill(duplicate.name, duplicate.email, duplicate.password);
    await modal.submit();

    // Observable outcomes: no second row; dialog stays open (API 409).
    // Exact toast copy is not surfaced in the accessible tree — do not invent it.
    await expect(settings.userRowsForEmail(seed.email)).toHaveCount(1);
    await expect(modal.dialog).toBeVisible();
    await expect(settings.userRow(duplicateName)).toHaveCount(0);
  });
});
