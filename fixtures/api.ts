import { test as base, expect } from '@playwright/test';
import { BooksClient } from '../api/clients/BooksClient';
import { AccountClient } from '../api/clients/AccountClient';
import { env } from '../utils/env';

type AuthUser = { userId: string; userName: string; token: string };

type ApiFixtures = {
	booksClient: BooksClient;
	accountClient: AccountClient;
	authUser: AuthUser;
}

export const test = base.extend<ApiFixtures>({
	booksClient: async ({ request }, use) => {
		await use(new BooksClient(request));
	},

	accountClient: async ({ request }, use) => {
		await use(new AccountClient(request));
	},

	authUser: async ({ accountClient }, use) => {
		  const password = env.demoqa.password;
		  const userName = `user_${Date.now()}_${Math.floor(Math.random() * 1000)}`;

		  const createRes = await accountClient.createUser(userName, password);
		  expect(createRes.status()).toBe(201);
		  const { userID } = await createRes.json();

		  const tokenRes = await accountClient.generateToken(userName, password);
		  expect(tokenRes.status()).toBe(200);
		  const { token } = await tokenRes.json();
		  // shortcut on below
		  // const body = await tokenRes.json();   // { token: "abc123", expires: "...", status: "Success" }
		  // const token = body.token;

		  await use({ userId: userID, userName, token });

		  // cleanup after the test
		  const tokenResLatest = await accountClient.generateToken(userName, password);
		  expect(tokenResLatest.status()).toBe(200);
		  const { token: token_up } = await tokenResLatest.json();
		  const delRes = await accountClient.deleteUser(userID, token_up);
		  console.log(delRes.status(), await delRes.text());
		  expect(delRes.status()).toBe(204);
		}

});

export { expect } from '@playwright/test';
