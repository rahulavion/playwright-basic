import { test, expect, users } from '../fixtures/base';

test.describe('fixtures test', () => {
	test('login success', async ({loginPage, inventoryPage}) => {
		await loginPage.goto();
    	await loginPage.login(users.standard.username, users.standard.password);
    	await inventoryPage.expectLoaded();
    });


    test('checkout flow', async ({loggedInPage, cartPage, checkoutPage}) => {
    	await loggedInPage.addToCart('sauce-labs-backpack');
    	await loggedInPage.addToCart('sauce-labs-bike-light');
    	await loggedInPage.expectCartCount(2);
    	await loggedInPage.openCart();

    	await cartPage.expectLoaded();
    	await cartPage.expectItems(['Sauce Labs Backpack', 'Sauce Labs Bike Light'])
    	await cartPage.checkout();

    	await checkoutPage.fillDetails('Rahul', 'Jha', '12345');
    	await checkoutPage.finish();
    	await checkoutPage.backToProducts();
    });

    test('Remove an Item and Verify the Cart', async ({loggedInPage, cartPage}) => {
        await loggedInPage.addToCart('sauce-labs-backpack');
        await loggedInPage.addToCart('sauce-labs-bike-light');
        await loggedInPage.expectCartCount(2);
        await loggedInPage.openCart();

        await cartPage.expectLoaded();
        await cartPage.expectItems(['Sauce Labs Backpack', 'Sauce Labs Bike Light']);

        await cartPage.removeItem('backpack');
        await cartPage.expectItems(['Sauce Labs Bike Light']);
        await loggedInPage.expectCartCount(1);

    })
});