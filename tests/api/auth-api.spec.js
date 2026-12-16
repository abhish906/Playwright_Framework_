const { test, expect } = require('@playwright/test');
const dotenv = require('dotenv');
const { Routes } = require('../../api/endpoints/routes');
const { RandomDataUtil } = require('../../utils/dataGenerator');

const dotenvConfig = dotenv.config();

test.describe('FakeStore Authentication API Tests', () => {
    // ---------------------------------------------------------
    // Configuration
    // ---------------------------------------------------------

    const BASE_URL = process.env.API_BASE_URL || Routes.BASE_URL;
    const FILE_CONFIG = dotenvConfig.parsed || {};
    const USERNAME = process.env.API_USERNAME || FILE_CONFIG.USERNAME || process.env.USERNAME;
    const PASSWORD = process.env.API_PASSWORD || process.env.PASSWORD || FILE_CONFIG.PASSWORD;

    // ---------------------------------------------------------
    // POST - Login
    // ---------------------------------------------------------

    test('POST - Valid login returns a token @master @sanity @api', async ({ request }) => {
        expect(USERNAME, 'USERNAME must be configured for a valid login test').toBeTruthy();
        expect(PASSWORD, 'PASSWORD must be configured for a valid login test').toBeTruthy();

        const response = await request.post(`${BASE_URL}${Routes.AUTH_LOGIN}`, {
            data: { username: USERNAME, password: PASSWORD },
        });

        expect(response.status(), 'Valid login should return HTTP 201').toBe(201);

        const responseBody = await response.json();
        expect(responseBody).toHaveProperty('token');
        expect(typeof responseBody.token).toBe('string');
        expect(responseBody.token.length).toBeGreaterThan(0);
    });

    test('POST - Invalid login returns the expected error @master @regression @api', async ({ request }) => {
        const payload = RandomDataUtil.generateInvalidLoginPayload();
        const response = await request.post(`${BASE_URL}${Routes.AUTH_LOGIN}`, { data: payload });

        expect(response.status(), 'Invalid login should return HTTP 401').toBe(401);

        const responseBody = await response.text();
        expect(responseBody).toBe('username or password is incorrect');
    });
});
