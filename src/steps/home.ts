import { Given } from "@cucumber/cucumber";
import { CustomWorld } from "./core/custom.world";

Given('User opens home page', async function (this: CustomWorld) {
    await this.pages.homePage.openUrl(this.parameters.appUrl);
});
