import type { IExecuteFunctions, IHttpRequestMethods } from 'n8n-workflow';
export declare function apiRequest(this: IExecuteFunctions, method: IHttpRequestMethods, path: string, query?: Record<string, any>, body?: Record<string, any>): Promise<any>;
