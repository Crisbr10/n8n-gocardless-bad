"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.agreementsReconfirmGetDescription = void 0;
exports.agreementsReconfirmGet = agreementsReconfirmGet;
const helpers_1 = require("../../methods/helpers");
exports.agreementsReconfirmGetDescription = [
    { displayName: 'Agreement ID', name: 'id', type: 'string', default: '', required: true },
];
async function agreementsReconfirmGet() {
    const id = this.getNodeParameter('id', 0);
    const res = (await helpers_1.apiRequest.call(this, 'GET', `/api/v2/agreements/enduser/${id}/reconfirm/`));
    return this.helpers.returnJsonArray([res]);
}
