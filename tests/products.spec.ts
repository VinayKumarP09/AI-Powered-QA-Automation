
import { test, expect } from '@playwright/test';
import { ProductsPage } from '../pages/ProductsPage';
import { CartPage } from '../pages/CartPage';

test('Verify product search and add to cart', async ({ page }) => {
  await page.goto('/');

  const productsPage = new ProductsPage(page);

  // Search for Hammer
  await productsPage.searchProduct('Hammer');

  // Verify exact product exists
  const hammerProduct = productsPage.productName.filter({
  hasText: /^\s*Hammer\s*$/,
});

await expect(hammerProduct).toHaveCount(1);
await expect(hammerProduct).toBeVisible();

await expect(hammerProduct).toHaveCount(1);
await expect(hammerProduct).toBeVisible();

  // Open Hammer product
  await productsPage.openProductByName('Hammer');

  // Verify product details
  await expect(productsPage.productName).toContainText('Hammer');

  // Add product to cart
  await productsPage.addProductToCart();

  // Verify cart badge
  await expect(productsPage.cartQuantity).toHaveText('1');

  // Open cart
  await productsPage.openCart();

  // Verify cart details
  const cartPage = new CartPage(page);

  await expect(page).toHaveURL(/checkout/);
  await expect(cartPage.productTitle).toHaveText('Hammer');
  await expect(cartPage.productQuantity).toHaveValue('1');
});
