import { test, expect } from '@playwright/test';
import { createApiContext } from '../../utils/apiContext';
import { login } from '../../clients/authClient';
import { apiUser } from '../../test-data/apiUsers';
import { faker } from '@faker-js/faker';

test.describe('Login API Tests', () => {

    test('Successful login', async () => {
        const apiContext = await createApiContext();
        const token = await login(apiContext, apiUser.username, apiUser.password);
        expect(token).toBeTruthy();
    });

    test('Failed login with random invalid credentials', async () => {
        const apiContext = await createApiContext();

        // Generate random username and password using faker
        const randomUsername = faker.internet.username();
        const randomPassword = faker.internet.password();

        const response = await apiContext.post('/login', {
            data: {
                username: randomUsername,
                password: randomPassword
            }
        });

        // Assert that the response status is 401 Unauthorized
        expect(response.status()).toBe(401);

        // The body explains the error
        const body = await response.json();
        expect(body.error).toBe('Invalid credentials');
    });

});