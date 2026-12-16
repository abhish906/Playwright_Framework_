class CartPage {
    constructor(page) {
        this.page = page;

        // Locators
        this.cartHeading = page.getByRole('heading', { name: /Shopping Cart/ });
        this.cartTable = page.getByRole('table');
        this.totalRow = page.getByRole('row', { name: /^Total:/ });
        this.cartTotal = this.totalRow.getByRole('cell').last();
    }

    /**
     * Finds a product row in the cart
     * @param {string} productName - Product name to find
     * @returns {import('@playwright/test').Locator} Cart row for the product
     */
    getProductRow(productName) {
        return this.cartTable.getByRole('row').filter({ hasText: productName });
    }

    /**
     * Gets the quantity field for a cart product
     * @param {string} productName - Product name to find
     * @returns {import('@playwright/test').Locator} Product quantity field
     */
    getProductQuantity(productName) {
        return this.getProductRow(productName).getByRole('textbox');
    }

    /**
     * Gets the unit-price cell for a cart product
     * @param {string} productName - Product name to find
     * @returns {import('@playwright/test').Locator} Product unit-price cell
     */
    getProductUnitPrice(productName) {
        return this.getProductRow(productName).getByRole('cell').nth(4);
    }
}

module.exports = { CartPage };
