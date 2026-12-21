import { Page, Locator, expect } from '@playwright/test';

export class ProfilePage{
	readonly page: Page;
	
	constructor(page: Page ){
		this.page = page;
	}

	async checkBookPresent(writer: string){
		const author = this.page.getByText(writer);
		await expect(author).toBeVisible();
		// await expect(this.page.getByRole('link', { name: title })).toBeVisible();
	}
}