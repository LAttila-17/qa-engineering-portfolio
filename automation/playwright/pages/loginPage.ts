import { Page } from '@playwright/test';

export class LoginPage {

  constructor(private page: Page) {}

  // Navigate to the login page
  async navigate() {
    await this.page.goto('/');
  }

  // Fill in the username and password, then click the login button
  async login(username: string, password: string) {
    await this.page.fill('#user-name', username);
    await this.page.fill('#password', password);
    await this.page.click('#login-button');
  }

  // Get the error message element on the page
  getErrorMessage() {
    return this.page.locator('[data-test="error"]');
  }
}