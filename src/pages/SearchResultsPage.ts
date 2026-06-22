
import { Locator, Page } from "@playwright/test";
import { BasePage } from "./BasePage";

export class SearchResultsPage extends BasePage {

    //Locators
    private readonly searchResults: Locator;

    constructor(page: Page) {
        super(page);
        this.searchResults = page.locator('div.product-layout');
    }

    //Actions
    async getProductSearchResultsCount(): Promise<number> {
        return this.searchResults.count();
    }

    async selectProduct(productName: string) {
        console.log('product name: ', productName);
        await this.page.getByRole('link', { name: productName, exact: true }).first().click();
    }

}