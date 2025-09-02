"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.apiRequest = apiRequest;
const BASE_URL = 'https://bankaccountdata.gocardless.com';
async function createNewToken() {
    const creds = (await this.getCredentials('goCardlessBADApi'));
    const options = {
        method: 'POST',
        url: `${BASE_URL}/api/v2/token/new/`,
        json: true,
        body: {
            secret_id: creds.secretId,
            secret_key: creds.secretKey,
        },
    };
    const res = (await this.helpers.httpRequest(options));
    const now = Date.now();
    const cache = this.getWorkflowStaticData('node');
    cache.access = res.access;
    cache.accessExpiresAt = res.access_expires ? now + res.access_expires * 1000 : now + 5 * 60 * 1000;
    if (res.refresh)
        cache.refresh = res.refresh;
    if (res.refresh_expires)
        cache.refreshExpiresAt = now + res.refresh_expires * 1000;
    return cache.access;
}
// Si tuvieras endpoint de refresh, puedes implementarlo así.
// (Si BAD no expone refresh endpoint público, puedes omitir esto y crear token nuevo siempre.)
async function refreshAccessToken() {
    const cache = this.getWorkflowStaticData('node');
    if (!cache.refresh)
        return undefined;
    try {
        const options = {
            method: 'POST',
            url: `${BASE_URL}/api/v2/token/refresh/`, // <-- usa el real si existe; si no, comenta este bloque.
            json: true,
            body: { refresh: cache.refresh },
        };
        const res = (await this.helpers.httpRequest(options));
        const now = Date.now();
        cache.access = res.access;
        cache.accessExpiresAt = res.access_expires ? now + res.access_expires * 1000 : now + 5 * 60 * 1000;
        return cache.access;
    }
    catch {
        // si falla el refresh, generamos uno nuevo con secrets
        return undefined;
    }
}
async function getValidAccessToken() {
    const cache = this.getWorkflowStaticData('node');
    const now = Date.now();
    const safetyWindow = 10000; // 10s
    // 1) usar el token cacheado si no venció
    if (cache.access && cache.accessExpiresAt && now < cache.accessExpiresAt - safetyWindow) {
        return cache.access;
    }
    // 2) intentar refresh si existe y no está vencido
    if (cache.refresh && (!cache.refreshExpiresAt || now < cache.refreshExpiresAt - safetyWindow)) {
        const refreshed = await refreshAccessToken.call(this);
        if (refreshed)
            return refreshed;
    }
    // 3) crear token nuevo
    return createNewToken.call(this);
}
async function apiRequest(method, path, query, body) {
    var _a;
    let token = await getValidAccessToken.call(this);
    const doRequest = async () => {
        const options = {
            method,
            url: `${BASE_URL}${path}`,
            headers: { Authorization: `Bearer ${token}` },
            qs: query,
            json: true,
        };
        if (body && Object.keys(body).length)
            options.body = body;
        return this.helpers.httpRequest(options);
    };
    try {
        return await doRequest();
    }
    catch (err) {
        // Si nos dan 401, intentamos una sola vez con token nuevo
        const status = (_a = err === null || err === void 0 ? void 0 : err.response) === null || _a === void 0 ? void 0 : _a.status;
        if (status === 401) {
            token = await createNewToken.call(this);
            return await doRequest();
        }
        throw err;
    }
}
