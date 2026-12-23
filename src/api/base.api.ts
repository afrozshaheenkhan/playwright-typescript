import type { APIRequestContext, APIResponse } from '@playwright/test';

export class BaseApi {
  constructor(
    protected readonly request: APIRequestContext,
    protected readonly baseUrl: string
  ) {}

  async get(path: string): Promise<APIResponse> {
    return this.request.get(new URL(path, this.baseUrl).toString());
  }

  async post(path: string, data: unknown): Promise<APIResponse> {
    return this.request.post(new URL(path, this.baseUrl).toString(), { data });
  }

  async put(path: string, data: unknown): Promise<APIResponse> {
    return this.request.put(new URL(path, this.baseUrl).toString(), { data });
  }

  async delete(path: string): Promise<APIResponse> {
    return this.request.delete(new URL(path, this.baseUrl).toString());
  }
}
