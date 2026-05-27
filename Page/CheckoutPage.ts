import { Page, Locator } from '@playwright/test';
 
export class CheckoutPage {
  private page: Page;
  private submitButton: Locator;
  private totalPrice: Locator;
 
  constructor(page: Page) {
    this.page = page;
    this.submitButton = page.locator('#submit-order');
    this.totalPrice = page.locator('.total-price');
  }
 
  public async submitOrder(): Promise<void> {
    await this.submitButton.click();
  }
 
  public async getTotalPrice(): Promise<string> {
    return await this.totalPrice.innerText();
  }
}