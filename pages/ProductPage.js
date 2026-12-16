const { CartPage } = require('./CartPage');

class ProductPage {
    constructor(page) {
        this.page = page;

        // Locators
        this.productHeading = page.getByRole('heading', { level: 1 });
        this.productPrice = page.getByRole('heading', { level: 2 });
        this.quantityInput = page.locator('#input-quantity');
        this.addToCartButton = page.getByRole('button', { name: 'Add to Cart', exact: true });
        this.addToCartSuccessMessage = page.getByText('Success: You have added', { exact: false });
        this.shoppingCartLink = page.getByTitle('Shopping Cart');
    }

    /**
     * Adds the selected product to the shopping cart
     * @returns {Promise<void>}
     */
    async addToCart() {
        try {
            await this.addToCartButton.click();
        } catch (error) {
            console.error(`Adding product to cart failed: ${error.message}`);
            throw error;
        }
    }

    /**
     * Opens the shopping cart
     * @returns {Promise<CartPage>} Shopping cart page object
     */
    async openShoppingCart() {
        await this.shoppingCartLink.click();
        return new CartPage(this.page);
    }
}

module.exports = { ProductPage };
