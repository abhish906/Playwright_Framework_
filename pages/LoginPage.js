const { MyAccountPage } = require('./MyAccountPage');

class LoginPage {
    constructor(page) {
        this.page = page;

        // Locators
        this.emailInput = page.getByRole('textbox', { name: 'E-Mail Address' });
        this.passwordInput = page.getByRole('textbox', { name: 'Password' });
        this.loginButton = page.getByRole('button', { name: 'Login', exact: true });
    }

    /**
     * Authenticates a customer and opens the account page
     * @param {string} email - Registered customer email
     * @param {string} password - Registered customer password
     * @returns {Promise<MyAccountPage>} Customer account page object
     */
    async login(email, password) {
        try {
            await this.emailInput.fill(email);
            await this.passwordInput.fill(password);
            await this.loginButton.click();
            return new MyAccountPage(this.page);
        } catch (error) {
            console.error(`Customer login failed: ${error.message}`);
            throw error;
        }
    }
}

module.exports = { LoginPage };
