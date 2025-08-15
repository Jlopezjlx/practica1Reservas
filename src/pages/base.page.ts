import { Locator, Page } from "@playwright/test";

export default class BasePage {
    page: Page;
    constructor(page: Page) {
        this.page = page;
    }

    async openUrl(baseUrl: string) {
        await this.page.goto(baseUrl);
    }

    async isTextDisplayed(text: string): Promise<boolean> {
        return await this.page.getByText(text, { exact: false })
            .isVisible();
    }
}