import { test, expect } from '../fixtures/api';
// import { AccountClient } from '../api/clients/AccountClient';

test('Create a User and Generate token', async ({ accountClient }) => {
	const userName = `user_${Date.now()}`;
	const password = 'Test@12345';

	console.log(userName);

	const createRes = await accountClient.createUser(userName, password);
	expect(createRes.status()).toBe(201);
	const userBody = await createRes.json();
	expect(userBody).toHaveProperty('userID');

	const generateRes = await accountClient.generateToken(userName, password);
	expect(generateRes.status()).toBe(200);
	const tokenBody = await generateRes.json();
	expect(tokenBody.token).toBeTruthy();

	// const delRes = await accountClient.deleteUser(userBody.userID, tokenBody.token);
	// expect(delRes.status()).toBe(204);

});

test('new user has zero books', async ({ accountClient, authUser }) => {
  const res = await accountClient.getUser(authUser.userId, authUser.token);
  expect(res.status()).toBe(200);
  console.log(authUser.userId);

  const body = await res.json();
  expect(body.username).toBe(authUser.userName);
  expect(body.books).toHaveLength(0);
});

test('Add a book to the user', async ({accountClient, booksClient, authUser}) => {
	const res = await booksClient.getAll();
	const { books } = await res.json();
	const isbn = books[0].isbn;


	const addRes = await booksClient.addBookToUser(authUser.userId, isbn, authUser.token);
  expect(addRes.status()).toBe(201);

  const addRes_2 = await booksClient.addBookToUser(authUser.userId, isbn, authUser.token);
  expect(addRes_2.status()).toBe(400);

  const userRes = await accountClient.getUser(authUser.userId, authUser.token);
	expect(userRes.status()).toBe(200);

	const body = await userRes.json();
	console.log(body);
	expect(body.username).toBe(authUser.userName);
	expect(body.books).toHaveLength(1);
	expect(body.books[0].isbn).toBe(isbn);
});

test('Add a book to the user without token', async ({accountClient, booksClient, authUser}) => {
	const res = await booksClient.getAll();
	const { books } = await res.json();
	const isbn = books[0].isbn;


	const addRes = await booksClient.addBookToUser(authUser.userId, isbn, " ");
  	expect(addRes.status()).toBe(401);

  	const userRes = await accountClient.getUser(authUser.userId, authUser.token);
	expect(userRes.status()).toBe(200);

	const body = await userRes.json();
	console.log(body);
	expect(body.username).toBe(authUser.userName);
	expect(body.books).toHaveLength(0);
});

test('Delete a book from the user', async ({accountClient, booksClient, authUser}) => {
	const res = await booksClient.getAll();
	const { books } = await res.json();
	const isbn = books[0].isbn;

	const addRes = await booksClient.addBookToUser(authUser.userId, isbn, authUser.token);
  	expect(addRes.status()).toBe(201);

  	const delRes = await booksClient.deleteBookFromUser(authUser.userId, isbn, authUser.token);
  	expect(delRes.status()).toBe(204);

  	const userRes = await accountClient.getUser(authUser.userId, authUser.token);
	expect(userRes.status()).toBe(200);

	const body = await userRes.json();
	console.log(body);
	expect(body.username).toBe(authUser.userName);
	expect(body.books).toHaveLength(0);
});