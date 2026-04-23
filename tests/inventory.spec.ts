import { test, expect } from '../src/fixtures/baseFixtures';

test.describe('Inventory / Product Listing', () => {
  test.beforeEach(async ({ authenticatedPage }) => {
    // authenticatedPage fixture logs in and returns InventoryPage
    await authenticatedPage.expectLoaded();
  });

  test('displays six products', async ({ authenticatedPage }) => {
    await expect(authenticatedPage.inventoryItems).toHaveCount(6);
  });

  test('sort A→Z produces alphabetical order', async ({ authenticatedPage }) => {
    await authenticatedPage.sortBy('az');
    const names = await authenticatedPage.getItemNames();
    expect(names).toEqual([...names].sort());
  });

  test('sort Z→A produces reverse alphabetical order', async ({ authenticatedPage }) => {
    await authenticatedPage.sortBy('za');
    const names = await authenticatedPage.getItemNames();
    expect(names).toEqual([...names].sort().reverse());
  });

  test('sort price low→high produces ascending prices', async ({ authenticatedPage }) => {
    await authenticatedPage.sortBy('lohi');
    const prices = await authenticatedPage.getItemPrices();
    expect(prices).toEqual([...prices].sort((a, b) => a - b));
  });

  test('sort price high→low produces descending prices', async ({ authenticatedPage }) => {
    await authenticatedPage.sortBy('hilo');
    const prices = await authenticatedPage.getItemPrices();
    expect(prices).toEqual([...prices].sort((a, b) => b - a));
  });

  test('add single item updates cart badge', async ({ authenticatedPage }) => {
    await authenticatedPage.addItemToCartByIndex(0);
    await authenticatedPage.expectCartCount(1);
  });

  test('add two items updates cart badge to 2', async ({ authenticatedPage }) => {
    await authenticatedPage.addItemToCartByIndex(0);
    await authenticatedPage.addItemToCartByIndex(1);
    await authenticatedPage.expectCartCount(2);
  });

  test('remove item from cart decrements badge', async ({ authenticatedPage }) => {
    const name = 'Sauce Labs Backpack';
    await authenticatedPage.addItemToCartByName(name);
    await authenticatedPage.expectCartCount(1);
    await authenticatedPage.removeItemFromCartByName(name);
    await authenticatedPage.expectCartCount(0);
  });
});
