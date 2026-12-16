const { test, expect } = require('@playwright/test');
const dotenv = require('dotenv');
const { Routes } = require('../../api/endpoints/routes');
const { RandomDataUtil } = require('../../utils/dataGenerator');

dotenv.config();

test.describe('FakeStore Carts API Tests', () => {
    // ---------------------------------------------------------
    // Configuration
    // ---------------------------------------------------------

    const BASE_URL = process.env.API_BASE_URL || Routes.BASE_URL;
    const CART_ID = Number(process.env.CART_ID || 1);
    const USER_ID = Number(process.env.USER_ID || 1);
    const LIMIT = Number(process.env.LIMIT || 3);
    const START_DATE = process.env.START_DATE;
    const END_DATE = process.env.END_DATE;

    // ---------------------------------------------------------
    // GET - Carts
    // ---------------------------------------------------------

    test('GET - All carts @master @sanity @api', async ({ request }) => {
        const response = await request.get(`${BASE_URL}${Routes.GET_ALL_CARTS}`);
        expect(response.status(), 'Cart list should return HTTP 200').toBe(200);

        const carts = await response.json();
        expect(Array.isArray(carts)).toBeTruthy();
        expect(carts.length, 'At least one cart should be returned').toBeGreaterThan(0);
    });

    test('GET - Cart by ID @master @sanity @api', async ({ request }) => {
        const route = Routes.GET_CART_BY_ID.replace('{id}', String(CART_ID));
        const response = await request.get(`${BASE_URL}${route}`);
        expect(response.status(), 'Cart lookup should return HTTP 200').toBe(200);

        const cart = await response.json();
        expect(cart.id).toBe(CART_ID);
        expect(cart.userId).toEqual(expect.any(Number));
        expect(Array.isArray(cart.products)).toBeTruthy();
    });

    test('GET - Carts by date range @master @regression @api', async ({ request }) => {
        expect(START_DATE, 'START_DATE must be configured').toBeTruthy();
        expect(END_DATE, 'END_DATE must be configured').toBeTruthy();

        const route = Routes.GET_CARTS_BY_DATE_RANGE
            .replace('{startdate}', encodeURIComponent(START_DATE))
            .replace('{enddate}', encodeURIComponent(END_DATE));
        const response = await request.get(`${BASE_URL}${route}`);
        expect(response.status(), 'Cart date-range lookup should return HTTP 200').toBe(200);

        const carts = await response.json();
        expect(Array.isArray(carts)).toBeTruthy();

        const rangeStart = Date.parse(`${START_DATE}T00:00:00.000Z`);
        const rangeEnd = Date.parse(`${END_DATE}T23:59:59.999Z`);
        expect(Number.isNaN(rangeStart)).toBeFalsy();
        expect(Number.isNaN(rangeEnd)).toBeFalsy();

        for (const cart of carts) {
            const cartDate = Date.parse(cart.date);
            expect(Number.isNaN(cartDate), 'Cart date should be a valid date').toBeFalsy();
            expect(cartDate).toBeGreaterThanOrEqual(rangeStart);
            expect(cartDate).toBeLessThanOrEqual(rangeEnd);
        }
    });

    test('GET - Carts by user @master @regression @api', async ({ request }) => {
        const route = Routes.GET_USER_CART.replace('{userId}', String(USER_ID));
        const response = await request.get(`${BASE_URL}${route}`);
        expect(response.status(), 'User cart lookup should return HTTP 200').toBe(200);

        const carts = await response.json();
        expect(Array.isArray(carts)).toBeTruthy();
        expect(carts.length).toBeGreaterThan(0);
        expect(carts.every((cart) => cart.userId === USER_ID)).toBeTruthy();
    });

    test('GET - Carts with limit @master @regression @api', async ({ request }) => {
        const route = Routes.GET_CARTS_WITH_LIMIT.replace('{limit}', String(LIMIT));
        const response = await request.get(`${BASE_URL}${route}`);
        expect(response.status(), 'Limited cart lookup should return HTTP 200').toBe(200);

        const carts = await response.json();
        expect(Array.isArray(carts)).toBeTruthy();
        expect(carts.length, 'Response count should match the requested limit').toBe(LIMIT);
    });

    test('GET - Carts sorted ascending @master @regression @api', async ({ request }) => {
        const route = Routes.GET_CARTS_SORTED.replace('{order}', 'asc');
        const response = await request.get(`${BASE_URL}${route}`);
        expect(response.status(), 'Ascending cart sort should return HTTP 200').toBe(200);

        const carts = await response.json();
        const ids = carts.map((cart) => cart.id);
        expect(ids.length).toBeGreaterThan(0);
        expect(ids).toEqual([...ids].sort((first, second) => first - second));
    });

    test('GET - Carts sorted descending @master @regression @api', async ({ request }) => {
        const route = Routes.GET_CARTS_SORTED.replace('{order}', 'desc');
        const response = await request.get(`${BASE_URL}${route}`);
        expect(response.status(), 'Descending cart sort should return HTTP 200').toBe(200);

        const carts = await response.json();
        const ids = carts.map((cart) => cart.id);
        expect(ids.length).toBeGreaterThan(0);
        expect(ids).toEqual([...ids].sort((first, second) => second - first));
    });

    // ---------------------------------------------------------
    // POST - Create
    // ---------------------------------------------------------

    test('POST - Create cart @master @regression @api', async ({ request }) => {
        const payload = RandomDataUtil.generateCartPayload(USER_ID);
        const response = await request.post(`${BASE_URL}${Routes.CREATE_CART}`, { data: payload });
        expect(response.status(), 'Cart creation should return HTTP 201').toBe(201);

        const createdCart = await response.json();
        expect(createdCart.id, 'Created cart should include a numeric ID').toEqual(expect.any(Number));
        expect(createdCart.userId).toBe(USER_ID);
        expect(createdCart.products).toEqual(payload.products);

        const deleteRoute = Routes.DELETE_CART.replace('{id}', String(createdCart.id));
        const cleanupResponse = await request.delete(`${BASE_URL}${deleteRoute}`);
        expect(cleanupResponse.status(), 'Created cart cleanup should return HTTP 200').toBe(200);
    });

    // ---------------------------------------------------------
    // PUT - Update
    // ---------------------------------------------------------

    test('PUT - Update cart @master @regression @api', async ({ request }) => {
        const payload = RandomDataUtil.generateUpdatedCartPayload(USER_ID);
        const route = Routes.UPDATE_CART.replace('{id}', String(CART_ID));
        const response = await request.put(`${BASE_URL}${route}`, { data: payload });
        expect(response.status(), 'Cart update should return HTTP 200').toBe(200);

        const updatedCart = await response.json();
        expect(updatedCart.id).toBe(CART_ID);
        expect(updatedCart).toMatchObject(payload);
    });

    // ---------------------------------------------------------
    // DELETE - Cart
    // ---------------------------------------------------------

    test('DELETE - Cart @master @regression @api', async ({ request }) => {
        const route = Routes.DELETE_CART.replace('{id}', String(CART_ID));
        const response = await request.delete(`${BASE_URL}${route}`);
        expect(response.status(), 'Cart deletion should return HTTP 200').toBe(200);

        const deletedCart = await response.json();
        expect(deletedCart.id).toBe(CART_ID);
    });
});
