class LoginPage {

    constructor(page) {
        this.page = page;

        this.emailInput = page.getByTestId('login-email');
        this.passwordInput = page.getByTestId('login-password');
        this.loginButton = page.getByTestId('login-submit');
        this.alertMessage = page.getByTestId('alert-message');
        this.emailRequiredErrorText = page.getByText('Email address is required');
        this.passwordRequiredErrorText = page.getByText('Password is required');
    }

    async goto() {
        await this.page.goto('/notes/app/login');
        await this.loginButton.waitFor({state: 'visible'});
    }

    async clickLogin() {
        await this.loginButton.click();
    }

    async login(email, password) {
        await this.emailInput.fill(email);
        await this.passwordInput.fill(password);
        await this.loginButton.click();
    }

}

module.exports = { LoginPage };