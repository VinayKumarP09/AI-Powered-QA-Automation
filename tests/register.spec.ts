import { test, expect } from '@playwright/test';
import { RegisterPage } from '../pages/RegisterPage';

test('Verify registration page elements', async ({ page }) => {
  const registerPage = new RegisterPage(page);

  await registerPage.navigate();

  await expect(registerPage.firstNameInput).toBeVisible();
  await expect(registerPage.lastNameInput).toBeVisible();
  await expect(registerPage.dateOfBirthInput).toBeVisible();
  await expect(registerPage.countryDropdown).toBeVisible();
  await expect(registerPage.emailInput).toBeVisible();
  await expect(registerPage.passwordInput).toBeVisible();
  await expect(registerPage.registerButton).toBeVisible();
});

test('Verify registration form validation', async ({ page }) => {
  const registerPage = new RegisterPage(page);

  await registerPage.navigate();
  await registerPage.registerButton.click();

  await expect(registerPage.firstNameInput).toBeVisible();
  await expect(registerPage.emailInput).toBeVisible();
  await expect(registerPage.firstNameError).toHaveText('First name is required');
  await expect(registerPage.emailError).toHaveText('Email is required');
  await expect(registerPage.lastNameError).toHaveText('Last name is required');
  await expect(registerPage.dateOfBirthError).toContainText('Date of Birth is required');
  await expect(registerPage.countryError).toContainText('Country is required');
  await expect(registerPage.postalCodeError).toContainText('Postcode is required');
  await expect(registerPage.houseNumberError).toContainText('House number is required');
  await expect(registerPage.streetError).toContainText('Street is required');
  await expect(registerPage.cityError).toContainText('City is required');
  await expect(registerPage.stateError).toContainText('State is required');
  await expect(registerPage.phoneError).toContainText('Phone is required');
  await expect(registerPage.passwordError).toContainText('Password is required');
});