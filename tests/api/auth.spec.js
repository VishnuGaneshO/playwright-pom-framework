const { test, expect } = require('@playwright/test');
const { AuthApi } = require('../../api/auth.api');
const { generateUser } = require('../../utils/dataGenerator');

test.describe('Auth API', () => {
    test('should register and login a new user', async ({ request }) => {
        const authApi = new AuthApi(request);
        const user = generateUser();

        const registerResponse = await authApi.register(user.name, user.email, user.password);
        expect(registerResponse.status()).toBe(201);

        const loginResponse = await authApi.login(user.email, user.password);
        expect(loginResponse.status()).toBe(200);

        const loginBody = await loginResponse.json();
        expect(loginBody.data.token).toBeTruthy();
    });
});