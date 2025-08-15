import { Then, When } from "@cucumber/cucumber";
import { CustomWorld } from "./core/custom.world";
import { expect } from "@playwright/test";

When('User type book key word: {string}', async function (this: CustomWorld, keyWord: string) {
    await this.pages.BookSearchPage.searchBook(keyWord)
});

When('User validates book is present: {string}', async function (this: CustomWorld, bookName: string) {
    await expect(await this.pages.BookSearchPage.getBookByName(bookName)).toBeVisible({ timeout: 6000 });
});

When('User validates book is not present: {string}', async function (this: CustomWorld, bookName: string) {
    await expect(await this.pages.BookSearchPage.getBookByName(bookName)).not.toBeVisible({ timeout: 6000 });
});