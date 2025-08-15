import { Locator, Page } from "@playwright/test";
import BasePage from "./base.page";

export default class BookSearchPage extends BasePage {

    constructor(page: Page) {
        super(page);
    };

    private get searchTextBox(): Locator {
        return this.page.locator('#searchBox');
    }

    async searchBook(bookTitle: string) {
        await this.searchTextBox.fill(bookTitle);
        await this.searchTextBox.press('Enter');
    }


    async getBookByName(name: string): Promise<Locator> {
        return this.page.locator(`span[id="see-book-${name}"]`);
    }

}