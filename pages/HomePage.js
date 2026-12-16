const { RegisterPage } = require('./RegisterPage');
const { LoginPage } = require('./LoginPage');
const { SearchResultsPage } = require('./SearchResultsPage');

class HomePage {
    constructor(page) {
        this.page = page;

        // Locators
        this.accountMenuButton = page.locator(
            '#top-links a.dropdown-toggle[href*="route=account/account"]',
        );
        this.registerLink = page.getByRole('link', { name: 'Register', exact: true });
        this.loginLink = page.getByRole('link', { name: 'Login', exact: true });
        this.searchInput = page.getByRole('textbox', { name: 'Search', exact: true });
    }

    /**
     * Opens the registration page from the account menu
     * @returns {Promise<RegisterPage>} Registration page object
     */
    async clickRegister() {
        await this.accountMenuButton.click();
        await this.registerLink.click();
        return new RegisterPage(this.page);
    }

    /**
     * Opens the login page from the account menu
     * @returns {Promise<LoginPage>} Login page object
     */
    async clickLogin() {
        await this.accountMenuButton.click();
        await this.loginLink.click();
        return new LoginPage(this.page);
    }

    /**
     * Searches for a product using the site header
     * @param {string} productName - Product name to search for
     * @returns {Promise<SearchResultsPage>} Search results page object
     */
    async searchProduct(productName) {
        await this.searchInput.fill(productName);
        await this.searchInput.press('Enter');
        return new SearchResultsPage(this.page);
    }
}

module.exports = { HomePage };
