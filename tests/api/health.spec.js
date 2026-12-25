const { test, expect } = require('@playwright/test');

test('Should return a 200 OK from health-check endpoint', async ({ request }) => {

    const response = await request.get('/notes/api/health-check');
    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(body.message).toBe('Notes API is Running');

    console.log('Health Check Response:', body);


});