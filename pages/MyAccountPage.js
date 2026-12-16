class MyAccountPage {
    constructor(page) {
        this.page = page;

        // Locators
        this.accountHeading = page.locator('#content').getByRole('heading', {
            name: 'My Account',
            exact: true,
        });
    }

    /**
     * Checks whether the customer account page is displayed
     * @returns {Promise<boolean>} true when the account page is displayed
     */
    async isMyAccountPageExists() {
        try {
            return await this.accountHeading.isVisible();
        } catch (error) {
            console.error(`Error checking customer account page: ${error.message}`);
            return false;
        }
    }
}

module.exports = { MyAccountPage };
