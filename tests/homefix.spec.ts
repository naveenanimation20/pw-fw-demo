import { test, expect } from '../src/fixtures/pageFixtures';



test.beforeEach(async ({ loginPage }) => {
    await loginPage.goToLoginPage();
    await loginPage.doLogin(process.env.USERNAME!, process.env.PASSWORD!);
});

test('home page title test', async ({ homePage }) => {
    expect(await homePage.getHomePageTitle()).toBe('My Account');
});

test('logout link exist test', async ({ homePage }) => {
    expect(await homePage.isLogooutLinkVisible()).toBeTruthy();
});

test('home page headers exist test', async ({ homePage }) => {
    expect(await homePage.getHomePageHeaders()).toHaveLength(4);
    expect(await homePage.getHomePageHeaders()).toEqual([
        "My Account",
        "My Orders",
        "My Affiliate Account",
        "Newsletter"
    ]);
});