"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.requisitionsGetDescription = void 0;
exports.requisitionsGet = requisitionsGet;
const helpers_1 = require("../../methods/helpers");
exports.requisitionsGetDescription = [
    {
        displayName: 'Requisition ID',
        name: 'id',
        type: 'string',
        default: '',
        required: true,
        description: 'ID de la requisición a consultar',
    },
];
async function requisitionsGet() {
    const id = this.getNodeParameter('id', 0);
    const res = (await helpers_1.apiRequest.call(this, 'GET', `/api/v2/requisitions/${id}/`));
    return this.helpers.returnJsonArray([res]);
}
