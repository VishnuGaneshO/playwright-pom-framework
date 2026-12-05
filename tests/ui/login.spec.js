const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../../pages/login.page');


test.describe('Login Page', () => {

    let loginPage;

    test.beforeEach(async ({ page }) => {
        loginPage = new LoginPage(page);
        await loginPage.goto();
    })

    test('should show error message with invalid credentials', async () => {

        await loginPage.login('wrong@example.com', 'wrongpass');
        await expect(loginPage.alertMessage).toBeVisible();
        await expect(loginPage.alertMessage).toContainText('Incorrect email address or password');

    })

    test('should show validation errors when submitting empty fields', async () => {
        await loginPage.clickLogin();
        await expect(loginPage.emailRequiredErrorText).toBeVisible();
        await expect(loginPage.passwordRequiredErrorText).toBeVisible();

    })
});
