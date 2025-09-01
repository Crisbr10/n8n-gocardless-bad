"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.apiRequest = apiRequest;
async function apiRequest(method, path, query, body) {
    const creds = (await this.getCredentials('goCardlessBADApi'));
    const options = {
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
