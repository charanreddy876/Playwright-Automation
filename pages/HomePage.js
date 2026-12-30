const { expect } = require('@playwright/test');

exports.HomePage = class HomePage {

    constructor(page) {

        this.page = page;
        this.productList = '.inventory_item';
        this.cart = '.shopping_cart_link';
        this.cartBadge = '.shopping_cart_badge';

    }

    async addProducts(productName) {

        const product = this.page
            .locator(this.productList)
            .filter({ hasText: productName });

        await expect(product).toBeVisible();

        await product.getByRole('button', {
            name: 'Add to cart',
            exact: true
        }).click();

        await expect(this.page.locator(this.cartBadge))
            .toHaveText('1');

        console.log('Product added: ' + productName);

    }

    async goToCart() {

        await this.page.locator(this.cart).click();

    }

}