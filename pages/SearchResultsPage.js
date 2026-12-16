const { ProductPage } = require('./ProductPage');

class SearchResultsPage {
    constructor(page) {
        this.page = page;

        // Locators
        this.resultsHeading = page.getByRole('heading', {
            name: 'Products meeting the search criteria',
            exact: true,
        });
    }

    /**
     * Checks whether a product appears in the search results
     * @param {string} productName - Product name to find
     * @returns {Promise<boolean>} true when the product is displayed
     */
    async isProductVisible(productName) {
        return await this.page.getByText(productName, { exact: true }).isVisible();
    }

    /**
     * Opens a product from the search results
     * @param {string} productName - Product name to open
     * @returns {Promise<ProductPage>} Product details page object
     */
    async openProduct(productName) {
        await this.page.getByText(productName, { exact: true }).click();
        return new ProductPage(this.page);
    }
}

module.exports = { SearchResultsPage };
