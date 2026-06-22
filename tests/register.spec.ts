import { test, expect } from '../src/fixtures/pageFixtures';
import { StringUtils } from '../src/utils/StringUtils';


test.beforeEach(async ({ loginPage }) => {
    await loginPage.goToLoginPage();
    await loginPage.navigateToRegisterPage();
});

test('register user test', async ({ registerPage }) => {
    await registerPage.doRegister({
        firstName: "John",
        lastName: "Doe",
        email: StringUtils.getRandomEmailId(),
        telephone: "9876543210",
        password: "Test@123"
    });
    // assert success...
});