import { Then, When } from "@cucumber/cucumber";
import { CustomWorld } from "./core/custom.world";

When('User navigates to login page', async function (this: CustomWorld) {
    await this.pages.homePage.navigateToLoginPage()
});

When('User login using credentials: {string} and {string}', async function (this: CustomWorld, username: string, password: string) {
    await this.pages.loginPage.login(username, password);
});

Then('User verifies that the login is successful, username is {string}', async function (this: CustomWorld, username: string) {
    await this.pages.loginPage.isLoginSuccess(this.parameters.timeOut, username);
});

Then('User verifies that the login is unsuccessful', async function (this: CustomWorld) {
    await this.pages.loginPage.isLoginUnsuccess(this.parameters.timeOut);
});