import type {
  IExecuteFunctions,
  IHttpRequestOptions,
  IHttpRequestMethods,
} from 'n8n-workflow';

export async function apiRequest(
  this: IExecuteFunctions,
  method: IHttpRequestMethods,           
  path: string,
  query?: Record<string, any>,
  body?: Record<string, any>,           
) {
  const creds = (await this.getCredentials('goCardlessBADApi')) as any;

  const options: IHttpRequestOptions = {
    method,
    url: `https://bankaccountdata.gocardless.com${path}`,
    headers: { 'Content-Type': 'application/json' },
    qs: query,
    json: true,
  };

  // Solo añade body si viene definido
  if (body) {
    options.body = body;
  }

  const res = await this.helpers.httpRequest(options);
  return res;
}
