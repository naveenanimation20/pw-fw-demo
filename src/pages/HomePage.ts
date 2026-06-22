
import { Locator, Page } from "@playwright/test";
import { BasePage } from "./BasePage";

export class HomePage extends BasePage {

    //Locators
    private readonly logout: Locator;
    private readonly headers: Locator;
    private readonly search: Locator;
    private readonly serachIcon: Locator;


    constructor(page: Page) {
        super(page);
        this.logout = page.getByRole('link', { name: 'logout' });
        this.headers = page.getByRole('heading', { level: 2 });
        this.search = page.getByRole('textbox', { name: 'Search' });
        this.serachIcon = page.locator('div#search button');
    }

    //Actions
    async getHomePageTitle(): Promise<string> {
        return await this.page.title();
    }

    async isLogooutLinkVisible(): Promise<boolean> {
        return await this.logout.isVisible();
    }

    async getHomePageHeaders(): Promise<string[]> {
        return await this.headers.allInnerTexts();
    }

    async doSearch(searchKey: string) {
        console.log(`search key ${searchKey}`);
        await this.search.fill(searchKey);
        await this.serachIcon.click();
    }

}


