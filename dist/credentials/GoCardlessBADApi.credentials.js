"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GoCardlessBADApi = void 0;
class GoCardlessBADApi {
    constructor() {
        this.name = 'goCardlessBADApi';
        this.displayName = 'GoCardless Bank Account Data API';
        this.properties = [
            {
                displayName: 'Secret ID',
                name: 'secretId',
                type: 'string',
                default: '',
                required: true,
            },
            {
                displayName: 'Secret Key',
                name: 'secretKey',
                type: 'string',
                typeOptions: { password: true },
                default: '',
                required: true,
            },
        ];
    }
}
exports.GoCardlessBADApi = GoCardlessBADApi;
