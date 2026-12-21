import { test, expect } from '../fixtures/api';
import { BooksClient } from '../api/clients/BooksClient';

test('Books API get', async ({request}) => {
	const res = await request.get('/BookStore/v1/Books');

	expect(res.status()).toBe(200);

	const body = await res.json();

	expect(body.books.length).toBeGreaterThan(0);
	expect(body.books[0]).toHaveProperty('isbn');
} );

test('get books via API', async ({ request }) => {
	const booksClient = new BooksClient(request);
	const res = await booksClient.getAll();

	expect(res.status()).toBe(200);

	const body = await res.json();

	expect(body.books.length).toBeGreaterThan(0);
	expect(body.books[0]).toHaveProperty('isbn');
});

test('get books via API fixtures', async ({ booksClient }) => {
	const res = await booksClient.getAll();

	expect(res.status()).toBe(200);

	const body = await res.json();

	expect(body.books.length).toBeGreaterThan(0);
	expect(body.books[0]).toHaveProperty('isbn');
});

test('Positive - verify first book', async ({ booksClient }) => {
	const res = await booksClient.getAll();
	expect(res.status()).toBe(200);
	const body = await res.json();
	expect(body.books.length).toBeGreaterThan(3);

	for(let i = 0 ; i < 3 ; i++){
		const currentIsbn = body.books[i].isbn;
		const currentTitle = body.books[i].title;
		const resp = await booksClient.getByIsbn(currentIsbn);
		expect(resp.status()).toBe(200);
		const body2 = await resp.json();

		expect(body2.isbn).toBe(currentIsbn);      
		expect(body2.title).toBe(currentTitle);
	}
});

test('Positive - verify first 3 books by ISBN', async ({ booksClient }) => {
  const res = await booksClient.getAll();
  expect(res.status()).toBe(200);

  const body = await res.json();
  expect(body.books.length).toBeGreaterThan(0);

  for (const book of body.books.slice(0, 3)) {
    const resp = await booksClient.getByIsbn(book.isbn);
    expect(resp.status(), `ISBN ${book.isbn}`).toBe(200);

    const detail = await resp.json();
    expect(detail.isbn).toBe(book.isbn);
    expect(detail.title).toBe(book.title);
  }
});

test('Negative - verify absent book', async ({ booksClient }) => {
	const res = await booksClient.getByIsbn('4567564');
	expect(res.status()).toBe(400);
	const body = await res.json();

	expect(body).toHaveProperty('message');
	expect(body).not.toHaveProperty('isbn');
});

