import { APIRequestContext, APIResponse } from '@playwright/test';

export class BooksClient {
	constructor(private readonly request: APIRequestContext){}

	async getAll(): Promise<APIResponse> {
		return this.request.get('/BookStore/v1/Books');
	}

	async getByIsbn(isbn: string): Promise<APIResponse> {
		// return this.request.get(`/BookStore/v1/Book?ISBN=${isbn}`);
		return this.request.get('/BookStore/v1/Book', { params: { ISBN: isbn } });
	}

	async addBookToUser(userId: string, isbn: string, token: string): Promise<APIResponse> {
		return this.request.post('/BookStore/v1/Books',{
			data: {userId, collectionOfIsbns: [{ isbn }] },
			headers: { Authorization: `Bearer ${token}` }
		});
	}

	async deleteBookFromUser(userId: string, isbn: string, token: string): Promise<APIResponse> {
		return this.request.delete('/BookStore/v1/Book',{
			data: {userId, isbn },
			headers: { Authorization: `Bearer ${token}` }
		});
	}
}