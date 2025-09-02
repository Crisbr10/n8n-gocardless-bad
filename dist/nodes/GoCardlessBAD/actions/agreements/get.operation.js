"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.agreementsGetDescription = void 0;
exports.agreementsGet = agreementsGet;
const helpers_1 = require("../../methods/helpers");
exports.agreementsGetDescription = [
    {
        displayName: 'Agreement ID',
        name: 'id',
        type: 'string',
        default: '',
        required: true,
    },
];
async function agreementsGet() {
    const id = this.getNodeParameter('id', 0);
    const res = (await helpers_1.apiRequest.call(this, 'GET', `/api/v2/agreements/enduser/${id}/`));
    return this.helpers.returnJsonArray([res]);
}
