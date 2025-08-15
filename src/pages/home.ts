import { Locator, Page } from "@playwright/test";
import BasePage from "./base.page";

export default class HomePage extends BasePage {

    constructor(page: Page) {
        super(page);
    };

    private get searchTextBox(): Locator {
        return this.page.locator('#searchBox');
    }

    private get login(): Locator {
        return this.page.locator('#login')
    }


    private get bookStoreBtn(): Locator {
        return this.page.locator('#gotoStore')
    }

    async navigateToLoginPage() {
        await this.login.click()
    }

    async navigateToBookStore() {
        await this.bookStoreBtn.click()
    }


    async searchBook(bookTitle: string) {
        await this.searchTextBox.fill(bookTitle);
        await this.searchTextBox.press('Enter');
    }


    async getBookByName(name: string): Promise<Locator> {
        return this.page.locator(`span[id="see-book-${name}"]`);
    }

}