import { test, expect } from '../src/fixtures/baseFixtures';
import { generateCustomer } from '../src/utils/testDataGenerator';

const PRODUCT = 'Sauce Labs Backpack';

test.describe('Checkout Flow', () => {
  test.beforeEach(async ({ authenticatedPage, cartPage }) => {
    await authenticatedPage.expectLoaded();
    await authenticatedPage.addItemToCartByName(PRODUCT);
    await authenticatedPage.goToCart();
    await cartPage.proceedToCheckout();
  });

  test('step one — valid info advances to overview', async ({ checkoutPage }) => {
    const customer = generateCustomer(1);
    await checkoutPage.fillCustomerInfo(customer);
    await checkoutPage.continue();
    await checkoutPage.expectOnStepTwo();
  });

  test('step one — missing first name shows error', async ({ checkoutPage }) => {
    await checkoutPage.fillCustomerInfo({ firstName: '', lastName: 'Doe', postalCode: '12345' });
    await checkoutPage.continue();
    await checkoutPage.expectStepOneError('First Name is required');
  });

  test('step one — missing last name shows error', async ({ checkoutPage }) => {
    await checkoutPage.fillCustomerInfo({ firstName: 'Jane', lastName: '', postalCode: '12345' });
    await checkoutPage.continue();
    await checkoutPage.expectStepOneError('Last Name is required');
  });

  test('step one — missing postal code shows error', async ({ checkoutPage }) => {
    await checkoutPage.fillCustomerInfo({ firstName: 'Jane', lastName: 'Doe', postalCode: '' });
    await checkoutPage.continue();
    await checkoutPage.expectStepOneError('Postal Code is required');
  });

  test('overview shows correct item count', async ({ checkoutPage }) => {
    const customer = generateCustomer(2);
    await checkoutPage.fillCustomerInfo(customer);
    await checkoutPage.continue();
    await checkoutPage.expectSummaryItemCount(1);
  });

  test('overview total is positive number', async ({ checkoutPage }) => {
    const customer = generateCustomer(3);
    await checkoutPage.fillCustomerInfo(customer);
    await checkoutPage.continue();
    const total = await checkoutPage.getTotalAmount();
    expect(total).toBeGreaterThan(0);
  });

  test('finishing order shows confirmation', async ({ checkoutPage }) => {
    const customer = generateCustomer(4);
    await checkoutPage.fillCustomerInfo(customer);
    await checkoutPage.continue();
    await checkoutPage.expectOnStepTwo();
    await checkoutPage.finish();
    await checkoutPage.expectOrderConfirmed();
  });

  test('back to products after confirmation returns to inventory', async ({ checkoutPage, inventoryPage }) => {
    const customer = generateCustomer(5);
    await checkoutPage.fillCustomerInfo(customer);
    await checkoutPage.continue();
    await checkoutPage.finish();
    await checkoutPage.backToProducts();
    await inventoryPage.expectLoaded();
  });

  test('AI-generated customer data completes full checkout', async ({ checkoutPage }) => {
    // Demonstrates AI data generation integration: each seed produces a unique persona
    const customer = generateCustomer(Date.now() % 1000);
    await checkoutPage.fillCustomerInfo(customer);
    await checkoutPage.continue();
    await checkoutPage.expectOnStepTwo();
    await checkoutPage.finish();
    await checkoutPage.expectOrderConfirmed();
  });
});
