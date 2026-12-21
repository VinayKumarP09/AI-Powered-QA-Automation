
import { Page, Locator } from '@playwright/test';

export class RegisterPage {
  readonly page: Page;
  readonly firstNameInput: Locator;
  readonly lastNameInput: Locator;
  readonly dateOfBirthInput: Locator;
  readonly countryDropdown: Locator;
  readonly postalCodeInput: Locator;
  readonly houseNumberInput: Locator;
  readonly streetInput: Locator;
  readonly cityInput: Locator;
  readonly stateInput: Locator;
  readonly phoneInput: Locator;
  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly registerButton: Locator;
  readonly firstNameError: Locator;
  readonly emailError: Locator;
  readonly lastNameError: Locator;
  readonly dateOfBirthError: Locator;
  readonly countryError: Locator;
  readonly postalCodeError: Locator;
  readonly houseNumberError: Locator;
  readonly streetError: Locator;
  readonly cityError: Locator;
  readonly stateError: Locator;
  readonly phoneError: Locator;
  readonly passwordError: Locator;

  constructor(page: Page) {
    this.page = page;

    this.firstNameInput = page.locator('[data-test="first-name"]');
    this.lastNameInput = page.locator('[data-test="last-name"]');
    this.dateOfBirthInput = page.locator('[data-test="dob"]');
    this.countryDropdown = page.locator('[data-test="country"]');
    this.postalCodeInput = page.locator('[data-test="postal_code"]');
    this.houseNumberInput = page.locator('[data-test="house_number"]');
    this.streetInput = page.locator('[data-test="street"]');
    this.cityInput = page.locator('[data-test="city"]');
    this.stateInput = page.locator('[data-test="state"]');
    this.phoneInput = page.locator('[data-test="phone"]');
    this.emailInput = page.locator('[data-test="email"]');
    this.passwordInput = page.locator('[data-test="password"]');
    this.registerButton = page.locator('[data-test="register-submit"]');
    this.firstNameError = page.locator('[data-test="first-name-error"]');
    this.emailError = page.locator('[data-test="email-error"]');
    this.lastNameError = page.locator('[data-test="last-name-error"]');
    this.dateOfBirthError = page.locator('[data-test="dob-error"]');
    this.countryError = page.locator('[data-test="country-error"]');
    this.postalCodeError = page.locator('[data-test="postal_code-error"]');
    this.houseNumberError = page.locator('[data-test="house_number-error"]');
    this.streetError = page.locator('[data-test="street-error"]');
    this.cityError = page.locator('[data-test="city-error"]');
    this.stateError = page.locator('[data-test="state-error"]');
    this.phoneError = page.locator('[data-test="phone-error"]');
    this.passwordError = page.locator('[data-test="password-error"]');
  }

  async navigate() {
    await this.page.goto('/auth/register');
  }
}
