const { AccountCreatedPage } = require('./AccountCreatedPage');

class RegisterPage {
    constructor(page) {
        this.page = page;

        // Locators
        this.firstNameInput = page.getByPlaceholder('First Name');
        this.lastNameInput = page.getByPlaceholder('Last Name');
        this.emailInput = page.getByPlaceholder('E-Mail');
        this.telephoneInput = page.getByPlaceholder('Telephone');
        this.passwordInput = page.getByPlaceholder('Password', { exact: true });
        this.passwordConfirmInput = page.getByPlaceholder('Password Confirm');
        this.privacyPolicyCheckbox = page.locator('input[name="agree"]');
        this.continueButton = page.getByRole('button', { name: 'Continue', exact: true });
    }

    /**
     * Registers a customer and opens the confirmation page
     * @param {{firstName: string, lastName: string, email: string, password: string}} customer - Customer registration details
     * @returns {Promise<AccountCreatedPage>} Account-created page object
     */
    async registerCustomer(customer) {
        try {
            await this.firstNameInput.fill(customer.firstName);
            await this.lastNameInput.fill(customer.lastName);
            await this.emailInput.fill(customer.email);
            await this.telephoneInput.fill(customer.telephone);
            await this.passwordInput.fill(customer.password);
            await this.passwordConfirmInput.fill(customer.password);
            await this.privacyPolicyCheckbox.check();
            await this.continueButton.click();
            return new AccountCreatedPage(this.page);
        } catch (error) {
            console.error(`Customer registration failed: ${error.message}`);
            throw error;
        }
    }
}

module.exports = { RegisterPage };
