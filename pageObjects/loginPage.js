import {users, password, userErr} from '../testDataFixtures/loginCredentials.json';
import{test as base, expect as baseExpect} from '@playwright/test';

export class LoginPage
{
    constructor(page)
    {
        this.page = page;
        this.usernameField = page.locator("#user-name");
        this.pswrdField = page.locator("#password");
        this.lckUserError = page.locator("[data-test='error']");
        this.loginbtn = page.locator("#login-button");
    }
    
    async standarduser()
    {
        await baseExpect(this.usernameField).toBeVisible();
        await this.usernameField.fill(users.standardUser);
        const value = await this.usernameField.inputValue();
        if (value !== users.standardUser)
            {
                throw new Error(`Expected username "${users.standardUser}", but got "${value}"`);
            }
        await baseExpect(this.pswrdField).toBeVisible();
        await this.pswrdField.fill(password.pswrd);
        const pswrdValue = await this.pswrdField.inputValue();
        if (pswrdValue !== password.pswrd)
            {
                throw new Error(`Expected password "${password.pswrd}", but got "${pswrdValue}"`);
            }
        await this.loginbtn.click();
    }
}