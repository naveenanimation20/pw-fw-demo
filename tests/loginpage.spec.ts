
import { test, expect } from '@playwright/test';
import { LoginPage } from '../src/pages/LoginPage';
import { HomePage } from '../src/pages/HomePage';


let loginPage: LoginPage;
let homePage: HomePage;


test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.goToLoginPage();
    homePage = new HomePage(page);
});

test.skip('login page title test', async () => {
    expect(await loginPage.getLoginPageTitle()).toBe('Account Login');
});

test('forgot Password link exist test', async () => {
    expect(await loginPage.isForgotPwdLinkExist()).toBeTruthy();

});


test('user is able to login to app test', async () => {
    await loginPage.doLogin(process.env.USERNAME!, process.env.PASSWORD!);
    expect(await homePage.isLogooutLinkVisible()).toBeTruthy();
});

test("@smoke - should display login page elements", async () => {
    expect(await loginPage.isLogoVisible()).toBeTruthy();
    expect(await loginPage.isEmailIdFieldVisible()).toBeTruthy();
    expect(await loginPage.isloginButtonVisible()).toBeTruthy();
});
