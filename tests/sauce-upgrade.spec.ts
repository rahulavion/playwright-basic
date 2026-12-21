import { test, expect} from '@playwright/test';
import { LoginPage } from '../pages/saucedemo/LoginPage';
import { InventoryPage } from '../pages/saucedemo/InventoryPage';
import { CheckoutPage } from '../pages/saucedemo/CheckoutPage';
import { CartPage } from '../pages/saucedemo/CartPage';

test.describe('Saucedemo Tests', () => {
	let loginPage: LoginPage;
	let inventoryPage: InventoryPage;
	let cartPage: CartPage;
    let checkoutPage: CheckoutPage;

    test.beforeEach(async({ page }) => {
    	loginPage = new LoginPage(page);
    	checkoutPage = new CheckoutPage(page);
    	inventoryPage = new InventoryPage(page);
    	cartPage = new CartPage(page);

    	await loginPage.goto();
    });

    test('login success', async () => {
    	await loginPage.login('standard_user', 'secret_sauce');
    	await inventoryPage.expectLoaded();
    });

    test('failed login', async () => {
	    await loginPage.login('standard_user', 'sauce');
	    await loginPage.expectError('Username and password do not match');
	 });

    test('checkout flow', async () => {
    	await loginPage.login('standard_user', 'secret_sauce');
    	await inventoryPage.expectLoaded();

    	await inventoryPage.addToCart('sauce-labs-backpack');
    	await inventoryPage.addToCart('sauce-labs-bike-light');
    	await inventoryPage.expectCartCount(2);
    	await inventoryPage.openCart();

    	await cartPage.expectLoaded();
    	await cartPage.expectItems(['Sauce Labs Backpack', 'Sauce Labs Bike Light'])
    	await cartPage.checkout();

    	await checkoutPage.fillDetails('Rahul', 'Jha', '12345');
    	await checkoutPage.finish();
    	await checkoutPage.backToProducts();
    });
    
});