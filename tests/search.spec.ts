import { test, expect } from '../src/fixtures/pageFixtures';
import { CsvHelper } from '../src/utils/CsvHelper';



test.beforeEach(async ({ loginPage }) => {
    await loginPage.goToLoginPage();
    await loginPage.doLogin(process.env.USERNAME!, process.env.PASSWORD!);
});

const productData = CsvHelper.readCsv("src/data/product.csv");

let count = 0;
for (const row of productData) {
    test(`verify search results count - ${row.searchkey} - ${count}`, async ({ homePage, searchResultsPage }) => {
        await homePage.doSearch(row.searchkey);
        expect(await searchResultsPage.getProductSearchResultsCount()).toBe(Number(row.resultcount));

    });
    count++;
}


for (const row of productData) {

    test(`verify user is able to land on product page - ${row.searchkey} - ${row.productname}`, async ({ homePage, searchResultsPage, page }) => {
        await homePage.doSearch(row.searchkey);
        await searchResultsPage.selectProduct(row.productname);
        expect(await page.title()).toBe(row.productname);
    });
}