import {test} from '../../pageObjects/pageObjectManager';

test.describe('Verify login credentials with different users', () =>
{
    test.beforeEach('Go to URL', async ({page}) =>
    {
        await page.goto(process.env.SAUCE_DEMO_URL);
    });

    test('Verify login with standard user', async ({loginPage}) =>
    {
        await loginPage.standarduser();
    });
});