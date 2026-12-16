const { AccountLogoutPage } = require('./AccountLogoutPage');

class AccountCreatedPage {
    constructor(page) {
        this.page = page;

        // Locators
        this.registrationSuccessHeading = page.getByRole('heading', {
            name: 'Your Account Has Been Created!',
            exact: true,
        });
        this.logoutLink = page.getByRole('link', { name: 'Logout', exact: true });
    }

    /**
     * Logs out after confirming account creation
     * @returns {Promise<AccountLogoutPage>} Account logout page object
     */
    async clickLogout() {
        await this.logoutLink.click();
        return new AccountLogoutPage(this.page);
    }
}

module.exports = { AccountCreatedPage };
