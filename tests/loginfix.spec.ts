import { test, expect } from '../src/fixtures/pageFixtures';
import * as allure from "allure-js-commons";
import { CsvHelper } from '../src/utils/CsvHelper';
import { ExcelHelper } from '../src/utils/ExcelHelper';
import { JsonHelper } from '../src/utils/JsonHelper';



test.beforeEach(async ({ loginPage }) => {
    await loginPage.goToLoginPage();
});

test('login page title test', async ({ loginPage }) => {
    expect(await loginPage.getPageTitle()).toBe('Account Login');
});

test('forgot Password link exist test', async ({ loginPage }) => {
    expect(await loginPage.isForgotPwdLinkExist()).toBeTruthy();
});

test('user is able to login to app test', async ({ loginPage, homePage }) => {
    await loginPage.doLogin(process.env.USERNAME!, process.env.PASSWORD!);
    expect(await homePage.isLogooutLinkVisible()).toBeTruthy();
});

test("@smoke - should display login page elements", async ({ loginPage }) => {
    expect(await loginPage.isLogoVisible()).toBeTruthy();
    expect(await loginPage.isEmailIdFieldVisible()).toBeTruthy();
    expect(await loginPage.isloginButtonVisible()).toBeTruthy();
});

//with allure decorations:
test('pw user able to login @positive', async ({ loginPage, homePage }) => {
    await allure.suite("Login Tests");
    await allure.severity("critical");
    await allure.feature("Authentication");
    await allure.story("Valid Login");
    await allure.description("Verify user can login with valid credentials");

    await allure.step("Go to login page", async () => {
        await loginPage.goToLoginPage();
    });

    await allure.step("Login with valid creds", async () => {
        await loginPage.doLogin(process.env.USERNAME!, process.env.PASSWORD!);
    });

    await allure.step("Verify logout link is visible", async () => {
        expect(await homePage.isLogooutLinkVisible()).toBeTruthy();
    });
});

//option 1: using testData fixture. But with single test
test('data driven login with wrong credentials test', async ({ loginPage, testData }) => {
    for (const row of testData) {
        await loginPage.goToLoginPage();
        await loginPage.doLogin(row.username, row.password);
        expect(await loginPage.isLoginErrorMessgDisplayed()).toBeTruthy();
    }
});

//option 2 : withiout using fixtures: read csv data directly and loop the test method. With row wise tests
const loginData = CsvHelper.readCsv("src/data/loginData.csv");

for (const row of loginData) {
    test(`login test - ${row.username} - ${row.expected}`, async ({ loginPage }) => {
        await loginPage.goToLoginPage();
        await loginPage.doLogin(row.username, row.password);
        expect(await loginPage.isLoginErrorMessgDisplayed()).toBeTruthy();
    });
};


//get data from excel sheet
const registerData = ExcelHelper.readExcel("src/data/OpenCartTestData.xlsx", "login");
for (const row of loginData) {
    test(`Invalid login test with Excel Data - ${row.username}`, async ({ loginPage }) => {
        await loginPage.goToLoginPage();
        await loginPage.doLogin(row.username, row.password);
        expect(await loginPage.isLoginErrorMessgDisplayed()).toBeTruthy();
    });
}


//get data from json directly - no helper and external lib needed.
const loginJsonData = JsonHelper.readJson("src/data/loginData.json");
for (const row of loginJsonData) {
    test(`Invalid login test with JSON Data - ${row.username} - ${row.password}`, async ({ loginPage }) => {
        await loginPage.goToLoginPage();
        await loginPage.doLogin(row.username, row.password);
        expect(await loginPage.isLoginErrorMessgDisplayed()).toBeTruthy();
    });
}


//test for common elements:
test('login page logo test', async ({ loginPage }) => {
    expect(await loginPage.isLogoVisible()).toBeTruthy();
});

test('login page footer test', async ({ loginPage }) => {
    expect((await loginPage.getFooterLinks()).length).toBe(16);
});