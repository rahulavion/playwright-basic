import { APIRequestContext, APIResponse } from '@playwright/test';

export class AccountClient{
	constructor(private readonly request: APIRequestContext){}

	async createUser(userName: string, password: string): Promise<APIResponse>{
		return this.request.post('Account/v1/User', {
			data: {userName, password}
		});
	}

	async generateToken(userName: string, password: string): Promise<APIResponse>{
		return this.request.post('Account/v1/GenerateToken', {
			data: {userName, password}
		});
	}

	async deleteUser(userId: string, token: string): Promise<APIResponse> {
		return this.request.delete(`/Account/v1/User/${userId}`, {
		    headers: { Authorization: `Bearer ${token}` },
		});
	}

	async getUser(userId: string, token: string): Promise<APIResponse> {
  		return this.request.get(`/Account/v1/User/${userId}`, {
    		headers: { Authorization: `Bearer ${token}` },
  		});
	}
}