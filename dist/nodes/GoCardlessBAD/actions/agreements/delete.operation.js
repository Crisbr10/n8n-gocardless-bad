"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.agreementsDeleteDescription = void 0;
exports.agreementsDelete = agreementsDelete;
const helpers_1 = require("../../methods/helpers");
exports.agreementsDeleteDescription = [
    { displayName: 'Agreement ID', name: 'id', type: 'string', default: '', required: true },
];
async function agreementsDelete() {
    const id = this.getNodeParameter('id', 0);
    const res = (await helpers_1.apiRequest.call(this, 'DELETE', `/api/v2/agreements/enduser/${id}/`));
    return this.helpers.returnJsonArray([res]);
}
