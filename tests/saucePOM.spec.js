const { test, expect } = require('@playwright/test');

const { LoginPage } = require('../pages/LoginPage');
const { HomePage } = require('../pages/HomePage');
const { CartPage } = require('../pages/CartPage');

test('SauceDemo POM', async ({ page }) => {

    // Login Page

    const login = new LoginPage(page);

    await login.goToUrl();

    await login.login('standard_user', 'secret_sauce');

    await expect(page).toHaveURL(/inventory.html/);


    // Home Page

    const home = new HomePage(page);

    await home.addProducts('Sauce Labs Backpack');

    await home.goToCart();

    await expect(page).toHaveURL(/cart.html/);


    // Cart Page

    const cart = new CartPage(page);

    const status = await cart.checkProduct('Sauce Labs Backpack');

    expect(status).toBe(true);

});