import { test, expect } from '../src/fixtures/baseFixtures';
import { env } from '../src/utils/envConfig';
import { generateInvalidCredentials } from '../src/utils/testDataGenerator';

test.describe('Login', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.goto();
  });

  test('valid credentials redirect to inventory', async ({ loginPage, inventoryPage }) => {
    await loginPage.login(env.standardUser, env.password);
    await inventoryPage.expectLoaded();
  });

  test('locked-out user sees error message', async ({ loginPage }) => {
    await loginPage.login(env.lockedUser, env.password);
    await loginPage.expectErrorContaining('locked out');
  });

  // AI-generated invalid credential scenarios
  const invalidCreds = generateInvalidCredentials();
  for (const cred of invalidCreds) {
    test(`invalid login — "${cred.username || '<empty>'}":"${cred.password || '<empty>'}"`, async ({ loginPage }) => {
      await loginPage.login(cred.username, cred.password);
      await loginPage.expectErrorContaining(cred.expectedError);
    });
  }

  test('page title is correct', async ({ page }) => {
    await expect(page).toHaveTitle(/Swag Labs/);
  });
});
