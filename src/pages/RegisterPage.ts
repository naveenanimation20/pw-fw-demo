

import { Locator, Page } from "@playwright/test";
import { BasePage } from "./BasePage";
import { RegisterUser } from "../types/types";

export class RegisterPage extends BasePage {

    //Locators
    private readonly firstname: Locator;
    private readonly lastname: Locator;
    private readonly email: Locator;
    private readonly telephone: Locator;
    private readonly password: Locator;
    private readonly confirmPassword: Locator;
    private readonly privacyPolicy: Locator;
    private readonly continueBtn: Locator;



    constructor(page: Page) {
        super(page);
        this.firstname = page.getByRole('textbox', { name: 'First Name' });
        this.lastname = page.getByRole('textbox', { name: 'Last Name' });
        this.email = page.getByRole('textbox', { name: 'E-Mail' });
        this.telephone = page.getByRole('textbox', { name: 'Telephone' });
        this.password = page.locator('#input-password')
        this.confirmPassword = page.locator('#input-confirm');
        this.privacyPolicy = page.locator('[name="agree"]');
        this.continueBtn = page.getByRole('button', { name: 'Continue' });
    }

    //Actions
    async doRegister(user: RegisterUser): Promise<void> {
        await this.firstname.fill(user.firstName);
        await this.lastname.fill(user.lastName);
        await this.email.fill(user.email);
        await this.telephone.fill(user.telephone);
        await this.password.fill(user.password);
        await this.confirmPassword.fill(user.password);
        await this.privacyPolicy.check();
        await this.continueBtn.click();
    }

}