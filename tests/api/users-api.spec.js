const { test, expect } = require('@playwright/test');
const dotenv = require('dotenv');
const { Routes } = require('../../api/endpoints/routes');
const { RandomDataUtil } = require('../../utils/dataGenerator');

dotenv.config();

test.describe('FakeStore Users API Tests', () => {
    // ---------------------------------------------------------
    // Configuration
    // ---------------------------------------------------------

    const BASE_URL = process.env.API_BASE_URL || Routes.BASE_URL;
    const USER_ID = Number(process.env.USER_ID || 1);
    const LIMIT = Number(process.env.LIMIT || 3);

    // ---------------------------------------------------------
    // GET - Users
    // ---------------------------------------------------------

    test('GET - All users @master @sanity @api', async ({ request }) => {
        const response = await request.get(`${BASE_URL}${Routes.GET_ALL_USERS}`);
        expect(response.status(), 'User list should return HTTP 200').toBe(200);

        const users = await response.json();
        expect(Array.isArray(users)).toBeTruthy();
        expect(users.length, 'At least one user should be returned').toBeGreaterThan(0);
        expect(users.every((user) => Number.isInteger(user.id))).toBeTruthy();
    });

    test('GET - User by ID @master @sanity @api', async ({ request }) => {
        const route = Routes.GET_USER_BY_ID.replace('{id}', String(USER_ID));
        const response = await request.get(`${BASE_URL}${route}`);
        expect(response.status(), 'User lookup should return HTTP 200').toBe(200);

        const user = await response.json();
        expect(user.id).toBe(USER_ID);
        expect(user.email).toEqual(expect.any(String));
        expect(user.username).toEqual(expect.any(String));
    });

    test('GET - Users with limit @master @regression @api', async ({ request }) => {
        const route = Routes.GET_USERS_WITH_LIMIT.replace('{limit}', String(LIMIT));
        const response = await request.get(`${BASE_URL}${route}`);
        expect(response.status(), 'Limited user lookup should return HTTP 200').toBe(200);

        const users = await response.json();
        expect(Array.isArray(users)).toBeTruthy();
        expect(users.length, 'Response count should match the requested limit').toBe(LIMIT);
    });

    test('GET - Users sorted ascending @master @regression @api', async ({ request }) => {
        const route = Routes.GET_USERS_SORTED.replace('{order}', 'asc');
        const response = await request.get(`${BASE_URL}${route}`);
        expect(response.status(), 'Ascending user sort should return HTTP 200').toBe(200);

        const users = await response.json();
        const ids = users.map((user) => user.id);
        expect(ids.length).toBeGreaterThan(0);
        expect(ids).toEqual([...ids].sort((first, second) => first - second));
    });

    test('GET - Users sorted descending @master @regression @api', async ({ request }) => {
        const route = Routes.GET_USERS_SORTED.replace('{order}', 'desc');
        const response = await request.get(`${BASE_URL}${route}`);
        expect(response.status(), 'Descending user sort should return HTTP 200').toBe(200);

        const users = await response.json();
        const ids = users.map((user) => user.id);
        expect(ids.length).toBeGreaterThan(0);
        expect(ids).toEqual([...ids].sort((first, second) => second - first));
    });

    // ---------------------------------------------------------
    // POST - Create
    // ---------------------------------------------------------

    test('POST - Create user @master @regression @api', async ({ request }) => {
        const payload = RandomDataUtil.generateUserPayload();
        const response = await request.post(`${BASE_URL}${Routes.CREATE_USER}`, { data: payload });
        expect(response.status(), 'User creation should return HTTP 201').toBe(201);

        const createdUser = await response.json();
        expect(createdUser.id, 'Created user should include a numeric ID').toEqual(expect.any(Number));

        const deleteRoute = Routes.DELETE_USER.replace('{id}', String(createdUser.id));
        const cleanupResponse = await request.delete(`${BASE_URL}${deleteRoute}`);
        expect(cleanupResponse.status(), 'Created user cleanup should return HTTP 200').toBe(200);
    });

    // ---------------------------------------------------------
    // PUT - Update
    // ---------------------------------------------------------

    test('PUT - Update user @master @regression @api', async ({ request }) => {
        const payload = RandomDataUtil.generateUserUpdatePayload();
        const route = Routes.UPDATE_USER.replace('{id}', String(USER_ID));
        const response = await request.put(`${BASE_URL}${route}`, { data: payload });
        expect(response.status(), 'User update should return HTTP 200').toBe(200);

        const updatedUser = await response.json();
        expect(updatedUser).toMatchObject(payload);
    });

    // ---------------------------------------------------------
    // DELETE - User
    // ---------------------------------------------------------

    test('DELETE - User @master @regression @api', async ({ request }) => {
        const route = Routes.DELETE_USER.replace('{id}', String(USER_ID));
        const response = await request.delete(`${BASE_URL}${route}`);
        expect(response.status(), 'User deletion should return HTTP 200').toBe(200);

        const deletedUser = await response.json();
        expect(deletedUser.id).toBe(USER_ID);
    });
});
