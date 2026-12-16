const { LoginPage } = require('./LoginPage');

class AccountLogoutPage {
    constructor(page) {
        this.page = page;

        // Locators
        this.logoutHeading = page.getByRole('heading', {
            name: 'Account Logout',
            exact: true,
        });
        this.loginLink = page.getByRole('link', { name: 'Login', exact: true });
    }

    /**
     * Opens the login page after logout
     * @returns {Promise<LoginPage>} Login page object
     */
    async clickLogin() {
        await this.loginLink.click();
        return new LoginPage(this.page);
    }
}

module.exports = { AccountLogoutPage };
