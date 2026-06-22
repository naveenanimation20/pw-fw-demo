
import { Locator, Page } from "@playwright/test";
import { BasePage } from "./BasePage";

export class ProductInfoPage extends BasePage {

    //Locators
    private readonly header: Locator;
    private readonly productImages: Locator;
    private readonly productMetaData: Locator;
    private readonly productPricing: Locator;
    private map: Map<string, string | number>;

    constructor(page: Page) {
        super(page);
        this.header = page.getByRole('heading', { name: 'MacBook Pro', level: 1 });
        this.productImages = page.locator('div#content img');
        this.productMetaData = page.locator('div#content ul.list-unstyled:nth-of-type(1) li');
        this.productPricing = page.locator('div#content ul.list-unstyled:nth-of-type(2) li');
        this.map = new Map<string, string | number>();
    }

    //Actions
    async getProductHeader(): Promise<string> {
        return await this.header.innerText();
    }

    async getProductImagesCount(): Promise<number> {
        //await this.page.waitForTimeout(4000);
        await this.productImages.first().waitFor({ state: 'visible' });
        return (await this.productImages.all()).length;
    }

    async getProductInfo(): Promise<Map<string, string | number>> {
        this.map.set('productheader', await this.getProductHeader());
        this.map.set('productimages', await this.getProductImagesCount());
        await this.getProductMetaData();
        await this.getProductPricingData();
        return this.map;
    }

    private async getProductMetaData() {
        let metaData = await this.productMetaData.allInnerTexts();
        for (let data of metaData) {
            let meta = data.split(':');
            let metaKey = meta[0].trim();
            let metaVal = meta[1].trim();
            this.map.set(metaKey, metaVal);
        }
    }

    private async getProductPricingData() {
        let priceData = await this.productPricing.allTextContents();
        console.log(priceData);
        this.map.set('productprice', priceData[0].trim());
        this.map.set('productexprice', priceData[1].split(':')[1].trim());
    }

}


