const { test, expect } = require('@playwright/test');
const Ajv = require('ajv');
const dotenv = require('dotenv');
const path = require('path');
const { Routes } = require('../../api/endpoints/routes');
const { DataProvider } = require('../../utils/DataReader');

dotenv.config();

test.describe('FakeStore API Schema Validation Tests', () => {
    // ---------------------------------------------------------
    // Configuration
    // ---------------------------------------------------------

    const BASE_URL = process.env.API_BASE_URL || Routes.BASE_URL;
    const PRODUCT_ID = Number(process.env.PRODUCT_ID || 1);
    const USER_ID = Number(process.env.USER_ID || 1);
    const CART_ID = Number(process.env.CART_ID || 1);
    const ajv = new Ajv();

    test('GET - Product response matches schema @master @regression @api', async ({ request }) => {
        const route = Routes.GET_PRODUCT_BY_ID.replace('{id}', String(PRODUCT_ID));
        const response = await request.get(`${BASE_URL}${route}`);
        expect(response.status(), 'Product schema source should return HTTP 200').toBe(200);

        const product = await response.json();
        const schema = DataProvider.readJson(
            path.join(__dirname, '../../api/schemas/product_api_schema.json'),
        );
        const validate = ajv.compile(schema);
        const isValid = validate(product);

        expect(
            isValid,
            `Product response schema validation failed: ${ajv.errorsText(validate.errors)}`,
        ).toBeTruthy();
    });

    test('GET - User response matches schema @master @regression @api', async ({ request }) => {
        const route = Routes.GET_USER_BY_ID.replace('{id}', String(USER_ID));
        const response = await request.get(`${BASE_URL}${route}`);
        expect(response.status(), 'User schema source should return HTTP 200').toBe(200);

        const user = await response.json();
        const schema = DataProvider.readJson(
            path.join(__dirname, '../../api/schemas/user_api_schema.json'),
        );
        const validate = ajv.compile(schema);
        const isValid = validate(user);

        expect(
            isValid,
            `User response schema validation failed: ${ajv.errorsText(validate.errors)}`,
        ).toBeTruthy();
    });

    test('GET - Cart response matches schema @master @regression @api', async ({ request }) => {
        const route = Routes.GET_CART_BY_ID.replace('{id}', String(CART_ID));
        const response = await request.get(`${BASE_URL}${route}`);
        expect(response.status(), 'Cart schema source should return HTTP 200').toBe(200);

        const cart = await response.json();
        const schema = DataProvider.readJson(
            path.join(__dirname, '../../api/schemas/cart_api_schema.json'),
        );
        const validate = ajv.compile(schema);
        const isValid = validate(cart);

        expect(
            isValid,
            `Cart response schema validation failed: ${ajv.errorsText(validate.errors)}`,
        ).toBeTruthy();
    });
});
