import { Locator, Page } from "@playwright/test";
import { BasePage } from "./BasePage";

export class LoginPage extends BasePage {

    //Locators
    private readonly emailId: Locator;
    private readonly password: Locator;
    private readonly loginBtn: Locator;
    private readonly forgotPasswordLink: Locator;
    private readonly loginError: Locator;
    private readonly registerLink: Locator;

    constructor(page: Page) {
        super(page);
        this.emailId = page.getByRole('textbox', { name: 'E-Mail Address' });
        this.password = page.getByRole('textbox', { name: 'Password' });
        this.loginBtn = page.getByRole('button', { name: 'Login' });
        this.forgotPasswordLink = page.getByRole('link', { name: 'Forgotten Password' });
        this.loginError = page.locator('.alert.alert-danger.alert-dismissible');
        this.registerLink = page.getByRole('link', { name: 'Register' });

    }

    //Actions
    async goToLoginPage(): Promise<void> {
        await this.page.goto("/opencart/index.php?route=account/login");
    }

    // async getLoginPageTitle(): Promise<string> {
    //     return await this.page.title();
    // }

    async isForgotPwdLinkExist(): Promise<boolean> {
        return await this.forgotPasswordLink.first().isVisible();
    }

    async doLogin(username: string, password: string): Promise<void> {
        console.log(`user creds: ${username} : ${password}`);
        await this.emailId.fill(username);
        await this.password.fill(password);
        await this.loginBtn.click();
    }

    //element states:
    async isLogoVisible(): Promise<boolean> {
        return await this.logo.isVisible();
    }

    async isEmailIdFieldVisible(): Promise<boolean> {
        return await this.emailId.isVisible();
    }

    async isloginButtonVisible(): Promise<boolean> {
        return await this.loginBtn.isVisible();
    }

    async isLoginErrorMessgDisplayed(): Promise<boolean> {
        return await this.loginError.isVisible();
    }

    async navigateToRegisterPage(): Promise<void> {
        await this.registerLink.click();
    }

}