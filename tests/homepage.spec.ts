import { test, expect } from '@playwright/test';
import { LoginPage } from '../src/pages/LoginPage';
import { HomePage } from '../src/pages/HomePage';


let loginPage: LoginPage;
let homePage: HomePage;

test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.goToLoginPage();
    await loginPage.doLogin(process.env.USERNAME!, process.env.PASSWORD!);
    homePage = new HomePage(page);
});

test('home page title test', async () => {
    expect(await homePage.getHomePageTitle()).toBe('My Account');
});

test('logout link exist test', async () => {
    expect(await homePage.isLogooutLinkVisible()).toBeTruthy();
});

test('home page headers exist test', async () => {
    expect(await homePage.getHomePageHeaders()).toHaveLength(4);
    expect(await homePage.getHomePageHeaders()).toEqual([
        "My Account",
        "My Orders",
        "My Affiliate Account",
        "Newsletter"
    ]);
});