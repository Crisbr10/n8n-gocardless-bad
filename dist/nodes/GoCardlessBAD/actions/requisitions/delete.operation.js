"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.requisitionsDeleteDescription = void 0;
exports.requisitionsDelete = requisitionsDelete;
const helpers_1 = require("../../methods/helpers");
exports.requisitionsDeleteDescription = [
    {
        displayName: 'Requisition ID',
        name: 'id',
        type: 'string',
        default: '',
        required: true,
    },
];
async function requisitionsDelete() {
    const id = this.getNodeParameter('id', 0);
    const res = (await helpers_1.apiRequest.call(this, 'DELETE', `/api/v2/requisitions/${id}/`));
    return this.helpers.returnJsonArray([res]);
}
