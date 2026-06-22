import{test as base, expect as baseExpect} from '@playwright/test';
import { LoginPage } from './loginPage';

export const test = base.extend
(
    {
        loginPage: async ({ page }, use) =>
        {
            const loginPage = new LoginPage(page);
            await use(loginPage);
        }
    }
);
export const expect = baseExpect;
