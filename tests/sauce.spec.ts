import { test, expect, Page } from '@playwright/test';

async function login(page: Page, user: string, password: string){
	await page.getByPlaceholder('Username' ).fill(user);
	await page.getByPlaceholder('Password' ).fill(password);	
	await page.getByRole('button', {name: 'Login'}).click();
}
test.describe('Saucedemo tests', () => {

	test.beforeEach(async({ page }) => {
		await page.goto('https://www.saucedemo.com/');
	});

	test('saucedemo login success', async( { page } ) => {
		await login(page, 'standard_user', 'secret_sauce');
		await expect(page).toHaveURL(/inventory/);
	});

	test('failed login', async({ page }) => {
		await login(page, 'standard_user', 'sauce');

		const errorLoc = await page.getByText('Epic sadface: Username and password do not match any user in this service');
		await expect(errorLoc).toBeVisible();
	});

	test('Cart Test case', async( { page } ) => {
		await login(page, 'standard_user', 'secret_sauce');

		await expect(page).toHaveURL(/inventory/);

		await page.getByRole('button', {name: 'Add to cart'}).first().click();
		await expect(page.locator('[data-test="shopping-cart-badge"]')).toHaveText('1');

		await page.locator('[data-test="shopping-cart-link"]').click();
  		await expect(page).toHaveURL(/cart/);		
  		await expect(page.locator('[data-test="title"]')).toHaveText('Your Cart');

  		await expect(page.locator('[data-test="inventory-item-name"]')).toHaveText('Sauce Labs Backpack');
	});

	test('Checkout flow', async({ page}) => {
		  await login(page, 'standard_user', 'secret_sauce');
		  await expect(page).toHaveURL(/inventory/);

		  await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
		  await page.locator('[data-test="add-to-cart-sauce-labs-fleece-jacket"]').click();
		  await expect(page.locator('[data-test="shopping-cart-badge"]')).toHaveText('2');

		  await page.locator('[data-test="shopping-cart-link"]').click();

		  await page.locator('[data-test="checkout"]').click();

		  await page.locator('[data-test="firstName"]').fill('Rahul');
		  await page.locator('[data-test="lastName"]').fill('Jha');
		  await page.locator('[data-test="postalCode"]').fill('638003');

		  await page.locator('[data-test="continue"]').click();

		  await page.locator('[data-test="finish"]').click();

		  await page.locator('[data-test="back-to-products"]').click();
	});

});