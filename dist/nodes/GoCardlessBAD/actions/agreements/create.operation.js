"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.agreementsCreateDescription = void 0;
exports.agreementsCreate = agreementsCreate;
const helpers_1 = require("../../methods/helpers");
exports.agreementsCreateDescription = [
    {
        displayName: 'Institution ID',
        name: 'institution_id',
        type: 'string',
        default: '',
        required: true,
    },
    {
        displayName: 'Max Historical Days',
        name: 'max_historical_days',
        type: 'number',
        default: 90,
    },
    {
        displayName: 'Access Valid For Days',
        name: 'access_valid_for_days',
        type: 'number',
        default: 90,
    },
    {
        displayName: 'Scopes',
        name: 'scopes',
        type: 'multiOptions',
        options: [
            { name: 'Details', value: 'details' },
            { name: 'Balances', value: 'balances' },
            { name: 'Transactions', value: 'transactions' },
        ],
        default: ['details', 'balances', 'transactions'],
    },
];
async function agreementsCreate() {
    const institutionId = this.getNodeParameter('institution_id', 0);
    const maxDays = this.getNodeParameter('max_historical_days', 0);
    const validDays = this.getNodeParameter('access_valid_for_days', 0);
    const scopes = this.getNodeParameter('scopes', 0);
    // 👇 tipa el body como IDataObject
    const body = {
        institution_id: institutionId,
        max_historical_days: maxDays,
        access_valid_for_days: validDays,
        access_scope: scopes,
    };
    // 👇 tipa la respuesta como IDataObject
    const res = (await helpers_1.apiRequest.call(this, 'POST', '/api/v2/agreements/enduser/', {}, body));
    // cualquiera de las dos formas es válida:
    return this.helpers.returnJsonArray([res]); // ✅
    // return [{ json: res }];                                   // ✅
}
