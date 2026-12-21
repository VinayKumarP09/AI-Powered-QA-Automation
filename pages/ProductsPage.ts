import { Page, Locator } from '@playwright/test';


export class ProductsPage {
  readonly page: Page;
  readonly searchInput: Locator;
  readonly searchButton: Locator;
  readonly searchResetButton: Locator;
  readonly sortDropdown: Locator;
  readonly productName: Locator;
  readonly addToCartButton: Locator;
  readonly cartLink: Locator;
  readonly cartQuantity: Locator;
 


  constructor(page: Page) {
    this.page = page;
    this.searchInput = page.locator('[data-test="search-query"]');
    this.searchButton = page.locator('[data-test="search-submit"]');
    this.searchResetButton = page.locator('[data-test="search-reset"]');
    this.sortDropdown = page.locator('[data-test="sort"]');
    this.productName = page.locator('[data-test="product-name"]');
    this.addToCartButton = page.locator('[data-test="add-to-cart"]');
    this.cartLink = page.locator('[data-test="nav-cart"]');
    this.cartQuantity = page.locator('[data-test="cart-quantity"]');
    
  }

 async openProductByName(productName: string) {
  const product = this.productName.filter({
    hasText: new RegExp(`^\\s*${productName}\\s*$`),
  });

  await product.click();
}
  async openFirstProduct() {
  await this.productName.first().click();
}

async addProductToCart() {
  await this.addToCartButton.click();
}

async searchProduct(productName: string) {
  await this.searchInput.fill(productName);
  await this.searchButton.click();
  await this.page.waitForLoadState('networkidle');
}

async getCartQuantity() {
  return await this.cartQuantity.textContent();
}

async openCart() {
  await this.cartLink.click();
}
}

