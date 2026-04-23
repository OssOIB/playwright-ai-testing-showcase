import { test, expect } from '../src/fixtures/baseFixtures';

const PRODUCT_A = 'Sauce Labs Backpack';
const PRODUCT_B = 'Sauce Labs Bike Light';

test.describe('Shopping Cart', () => {
  test.beforeEach(async ({ authenticatedPage }) => {
    await authenticatedPage.expectLoaded();
  });

  test('cart is empty on fresh login', async ({ authenticatedPage, cartPage }) => {
    await authenticatedPage.goToCart();
    await cartPage.expectLoaded();
    await cartPage.expectItemCount(0);
  });

  test('added item appears in cart', async ({ authenticatedPage, cartPage }) => {
    await authenticatedPage.addItemToCartByName(PRODUCT_A);
    await authenticatedPage.goToCart();
    await cartPage.expectLoaded();
    await cartPage.expectItemCount(1);
    await cartPage.expectItemPresent(PRODUCT_A);
  });

  test('multiple items appear in cart', async ({ authenticatedPage, cartPage }) => {
    await authenticatedPage.addItemToCartByName(PRODUCT_A);
    await authenticatedPage.addItemToCartByName(PRODUCT_B);
    await authenticatedPage.goToCart();
    await cartPage.expectItemCount(2);
    await cartPage.expectItemPresent(PRODUCT_A);
    await cartPage.expectItemPresent(PRODUCT_B);
  });

  test('remove from cart updates item list', async ({ authenticatedPage, cartPage }) => {
    await authenticatedPage.addItemToCartByName(PRODUCT_A);
    await authenticatedPage.addItemToCartByName(PRODUCT_B);
    await authenticatedPage.goToCart();
    await cartPage.removeItem(PRODUCT_A);
    await cartPage.expectItemCount(1);
    await cartPage.expectItemPresent(PRODUCT_B);
  });

  test('continue shopping returns to inventory', async ({ authenticatedPage, cartPage, inventoryPage }) => {
    await authenticatedPage.goToCart();
    await cartPage.continueShopping();
    await inventoryPage.expectLoaded();
  });

  test('checkout button navigates to checkout step one', async ({ authenticatedPage, cartPage, page }) => {
    await authenticatedPage.addItemToCartByName(PRODUCT_A);
    await authenticatedPage.goToCart();
    await cartPage.proceedToCheckout();
    await expect(page).toHaveURL(/checkout-step-one/);
  });
});
