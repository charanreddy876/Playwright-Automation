const { expect } = require('@playwright/test');

exports.CartPage = class CartPage {

    constructor(page) {

        this.page = page;
        this.productCount = '.cart_item .inventory_item_name';

    }

    async checkProduct(productName) {

        const product = this.page
            .locator(this.productCount)
            .filter({ hasText: productName });

        await expect(product).toBeVisible();

        await expect(product).toHaveText(productName);

        console.log('Product verified: ' + productName);

        return true;

    }

}