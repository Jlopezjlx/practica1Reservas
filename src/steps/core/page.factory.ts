import { Page } from "@playwright/test";

import LoginPage from "../../pages/login";
import HomePage from "../../pages/home";
import BookSearchPage from "../../pages/bookStore";

export default class PageFactory {
    page: Page;
    constructor(page: Page) {
        this.page = page;
    }

    get homePage(): HomePage {
        return new HomePage(this.page);
    }

    get loginPage(): LoginPage {
        return new LoginPage(this.page);
    }

    get BookSearchPage(): BookSearchPage {
        return new BookSearchPage(this.page);
    }
    

}