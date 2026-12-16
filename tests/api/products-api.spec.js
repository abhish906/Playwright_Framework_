const { test, expect } = require('@playwright/test');
const dotenv = require('dotenv');
const { Routes } = require('../../api/endpoints/routes');
const { RandomDataUtil } = require('../../utils/dataGenerator');

dotenv.config();

test.describe('FakeStore Products API Tests', () => {
    // ---------------------------------------------------------
    // Configuration
    // ---------------------------------------------------------

    const BASE_URL = process.env.API_BASE_URL || Routes.BASE_URL;
    const PRODUCT_ID = Number(process.env.PRODUCT_ID || 1);
    const LIMIT = Number(process.env.LIMIT || 3);
    const CATEGORY = 'electronics';

    // ---------------------------------------------------------
    // GET - Products
    // ---------------------------------------------------------

    test('GET - All products @master @sanity @api', async ({ request }) => {
        const response = await request.get(`${BASE_URL}${Routes.GET_ALL_PRODUCTS}`);
        expect(response.status(), 'Product list should return HTTP 200').toBe(200);

        const products = await response.json();
        expect(Array.isArray(products), 'Product response should be an array').toBeTruthy();
        expect(products.length, 'At least one product should be returned').toBeGreaterThan(0);

        for (const product of products) {
            expect(product).toMatchObject({
                id: expect.any(Number),
                title: expect.any(String),
                price: expect.any(Number),
                category: expect.any(String),
                image: expect.any(String),
            });
        }
    });

    test('GET - Product by ID @master @sanity @api', async ({ request }) => {
        const route = Routes.GET_PRODUCT_BY_ID.replace('{id}', String(PRODUCT_ID));
        const response = await request.get(`${BASE_URL}${route}`);
        expect(response.status(), 'Product lookup should return HTTP 200').toBe(200);

        const product = await response.json();
        expect(product.id).toBe(PRODUCT_ID);
        expect(product).toMatchObject({
            title: expect.any(String),
            price: expect.any(Number),
            description: expect.any(String),
            category: expect.any(String),
            image: expect.any(String),
            rating: {
                rate: expect.any(Number),
                count: expect.any(Number),
            },
        });
    });

    test('GET - Products with limit @master @regression @api', async ({ request }) => {
        const route = Routes.GET_PRODUCTS_WITH_LIMIT.replace('{limit}', String(LIMIT));
        const response = await request.get(`${BASE_URL}${route}`);
        expect(response.status(), 'Limited product lookup should return HTTP 200').toBe(200);

        const products = await response.json();
        expect(Array.isArray(products)).toBeTruthy();
        expect(products.length, 'Response count should match the requested limit').toBe(LIMIT);
    });

    test('GET - Products sorted ascending @master @regression @api', async ({ request }) => {
        const route = Routes.GET_PRODUCTS_SORTED.replace('{order}', 'asc');
        const response = await request.get(`${BASE_URL}${route}`);
        expect(response.status(), 'Ascending product sort should return HTTP 200').toBe(200);

        const products = await response.json();
        const ids = products.map((product) => product.id);
        expect(ids.length).toBeGreaterThan(0);
        expect(ids).toEqual([...ids].sort((first, second) => first - second));
    });

    test('GET - Products sorted descending @master @regression @api', async ({ request }) => {
        const route = Routes.GET_PRODUCTS_SORTED.replace('{order}', 'desc');
        const response = await request.get(`${BASE_URL}${route}`);
        expect(response.status(), 'Descending product sort should return HTTP 200').toBe(200);

        const products = await response.json();
        const ids = products.map((product) => product.id);
        expect(ids.length).toBeGreaterThan(0);
        expect(ids).toEqual([...ids].sort((first, second) => second - first));
    });

    test('GET - All product categories @master @sanity @api', async ({ request }) => {
        const response = await request.get(`${BASE_URL}${Routes.GET_ALL_CATEGORIES}`);
        expect(response.status(), 'Product categories should return HTTP 200').toBe(200);

        const categories = await response.json();
        expect(Array.isArray(categories)).toBeTruthy();
        expect(categories.length, 'At least one category should be returned').toBeGreaterThan(0);
        expect(categories.every((category) => typeof category === 'string')).toBeTruthy();
    });

    test('GET - Products by category @master @regression @api', async ({ request }) => {
        const route = Routes.GET_PRODUCTS_BY_CATEGORY.replace('{category}', encodeURIComponent(CATEGORY));
        const response = await request.get(`${BASE_URL}${route}`);
        expect(response.status(), 'Category product lookup should return HTTP 200').toBe(200);

        const products = await response.json();
        expect(Array.isArray(products)).toBeTruthy();
        expect(products.length).toBeGreaterThan(0);
        expect(products.every((product) => product.category === CATEGORY)).toBeTruthy();
    });

    // ---------------------------------------------------------
    // POST - Create
    // ---------------------------------------------------------

    test('POST - Create product @master @regression @api', async ({ request }) => {
        const payload = RandomDataUtil.generateProductPayload();
        const response = await request.post(`${BASE_URL}${Routes.CREATE_PRODUCT}`, { data: payload });
        expect(response.status(), 'Product creation should return HTTP 201').toBe(201);

        const createdProduct = await response.json();
        expect(createdProduct.id, 'Created product should include a numeric ID').toEqual(expect.any(Number));
        expect(createdProduct).toMatchObject(payload);

        const deleteRoute = Routes.DELETE_PRODUCT.replace('{id}', String(createdProduct.id));
        const cleanupResponse = await request.delete(`${BASE_URL}${deleteRoute}`);
        expect(cleanupResponse.status(), 'Created product cleanup should return HTTP 200').toBe(200);
    });

    // ---------------------------------------------------------
    // PUT - Update
    // ---------------------------------------------------------

    test('PUT - Update product @master @regression @api', async ({ request }) => {
        const payload = RandomDataUtil.generateUpdatedProductPayload();
        const route = Routes.UPDATE_PRODUCT.replace('{id}', String(PRODUCT_ID));
        const response = await request.put(`${BASE_URL}${route}`, { data: payload });
        expect(response.status(), 'Product update should return HTTP 200').toBe(200);

        const updatedProduct = await response.json();
        expect(updatedProduct.id).toBe(PRODUCT_ID);
        expect(updatedProduct).toMatchObject(payload);
    });

    // ---------------------------------------------------------
    // DELETE - Product
    // ---------------------------------------------------------

    test('DELETE - Product @master @regression @api', async ({ request }) => {
        const route = Routes.DELETE_PRODUCT.replace('{id}', String(PRODUCT_ID));
        const response = await request.delete(`${BASE_URL}${route}`);
        expect(response.status(), 'Product deletion should return HTTP 200').toBe(200);

        const deletedProduct = await response.json();
        expect(deletedProduct.id).toBe(PRODUCT_ID);
    });
});
