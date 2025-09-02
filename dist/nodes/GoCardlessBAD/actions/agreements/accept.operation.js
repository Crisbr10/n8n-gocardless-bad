"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.agreementsAcceptDescription = void 0;
exports.agreementsAccept = agreementsAccept;
const helpers_1 = require("../../methods/helpers");
exports.agreementsAcceptDescription = [
    { displayName: 'Agreement ID', name: 'id', type: 'string', default: '', required: true },
];
async function agreementsAccept() {
    const id = this.getNodeParameter('id', 0);
    const res = (await helpers_1.apiRequest.call(this, 'PUT', `/api/v2/agreements/enduser/${id}/accept/`));
    return this.helpers.returnJsonArray([res]);
}
