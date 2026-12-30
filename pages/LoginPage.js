exports.LoginPage = class LoginPage {

    constructor(page) {

        this.page = page;
        this.usernameInput = '#user-name';
        this.passwordInput = '#password';
        this.loginBtn = '#login-button';

    }

    async goToUrl() {

        await this.page.goto('https://www.saucedemo.com/');

    }

    async login(userName, passWord) {

        await this.page.locator(this.usernameInput).fill(userName);

        await this.page.locator(this.passwordInput).fill(passWord);

        await this.page.locator(this.loginBtn).click();

    }

}