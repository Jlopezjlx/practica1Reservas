import { expect, Locator, Page } from "@playwright/test";
import BasePage from "./base.page";

export default class LoginPage extends BasePage {

    constructor(page: Page) {
        super(page);
    }

    private get username(): Locator {
        return this.page.locator('#userName');
    }

    private get password() {
        return this.page.locator('#password');
    }

    private get loginBtn() {
        return this.page.locator('#login');
    }

    private get newUserBtn() {
        return this.page.locator('#newUser')
    }

    async login(username: string, passWord: string) {
        await this.username.fill(username);
        await this.password.fill(passWord);
        await this.loginBtn.click();
    }

    async isLoginSuccess(timeOut: number = 5000, username: string) {
        await expect(this.page.locator('#userName-label')).toBeVisible({ timeout: timeOut });

        await expect(this.page.locator('#userName-value')).toHaveText(username)
    }

    async isLoginUnsuccess(timeOut: number = 5000) {
        await expect(this.page.getByText('Invalid username or password!')).toBeVisible({ timeout: timeOut });
    }
}
