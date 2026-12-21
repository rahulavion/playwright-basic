import { test as base } from '@playwright/test';
import { LoginPage } from '../pages/saucedemo/LoginPage';
import { CartPage } from '../pages/saucedemo/CartPage';
import { InventoryPage } from '../pages/saucedemo/InventoryPage';
import { CheckoutPage } from '../pages/saucedemo/CheckoutPage';
import { env } from '../utils/env';

type MyFixtures = {
	loginPage: LoginPage;
	cartPage: CartPage;
	inventoryPage: InventoryPage;
	checkoutPage: CheckoutPage;
	loggedInPage: InventoryPage;
}

export const users = {
	standard: { username: env.sauce.username, password: env.sauce.username },
	locked: { username: 'locked_out_user', password: 'secret_sauce'}
}

export const test = base.extend<MyFixtures>({
	loginPage: async ({page}, use) => {
		await use(new LoginPage(page));
	},
	inventoryPage: async ({ page }, use) => {
	    await use(new InventoryPage(page));
	},
	cartPage: async ({page},use) => {
		await use(new CartPage(page));
	},
	checkoutPage: async ({page}, use) => {
		await use(new CheckoutPage(page));
	},
	loggedInPage: async ({page}, use) => {
		const loginPage = new LoginPage(page);
		await loginPage.goto();
		await loginPage.login(users.standard.username, users.standard.password);

		const inventoryPage = new InventoryPage(page);
		await inventoryPage.expectLoaded();

		await use(inventoryPage);
	},
});
export { expect } from '@playwright/test';