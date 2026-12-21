import { Page, Locator } from '@playwright/test';

export class DemoLoginPage{
	readonly page: Page;
	readonly userName: Locator;
	readonly password: Locator;
	readonly loginButton: Locator;

	constructor(page: Page){
		this.page= page;
		this.userName = page.getByPlaceholder('UserName');
		this.password = page.getByPlaceholder('Password');
		this.loginButton = page.getByRole('button', {name: 'Login'});
	}

	async goto(){
		await this.page.goto('/login');
	}

	async login(userName: string, password: string){
		await this.userName.fill(userName);
		await this.password.fill(password);
		await this.loginButton.click();
		await expect(page).toHaveURL(/profile/);
	}
} 