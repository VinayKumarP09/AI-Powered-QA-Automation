
import { test, expect } from '@playwright/test';

const API_BASE_URL = 'https://api.practicesoftwaretesting.com';

test.describe('Practice Software Testing - API Tests', () => {

  test('GET - Verify products API', async ({ request }) => {
    const response = await request.get(`${API_BASE_URL}/products`);

    expect(response.status()).toBe(200);

    const responseBody = await response.json();

    expect(responseBody.data).toBeDefined();
    expect(Array.isArray(responseBody.data)).toBeTruthy();
    expect(responseBody.data.length).toBeGreaterThan(0);

    expect(responseBody.data[0].id).toBeDefined();
    expect(responseBody.data[0].name).toBeDefined();
    expect(responseBody.data[0].price).toBeDefined();
  });

  test('GET - Verify brands API', async ({ request }) => {
    const response = await request.get(`${API_BASE_URL}/brands`);

    expect(response.status()).toBe(200);

    const responseBody = await response.json();

    expect(Array.isArray(responseBody)).toBeTruthy();
    expect(responseBody.length).toBeGreaterThan(0);

    expect(responseBody[0].id).toBeDefined();
    expect(responseBody[0].name).toBeDefined();
  });

  test('GET - Verify product search API', async ({ request }) => {
    const response = await request.get(
      `${API_BASE_URL}/products/search?q=hammer`
    );

    expect(response.status()).toBe(200);

    const responseBody = await response.json();

    expect(responseBody.data).toBeDefined();
    expect(Array.isArray(responseBody.data)).toBeTruthy();

    expect(
      responseBody.data.some((product: { name: string }) =>
        product.name.toLowerCase().includes('hammer')
      )
    ).toBeTruthy();
  });

});
