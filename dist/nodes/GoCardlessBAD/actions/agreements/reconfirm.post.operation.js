"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.agreementsReconfirmPostDescription = void 0;
exports.agreementsReconfirmPost = agreementsReconfirmPost;
const helpers_1 = require("../../methods/helpers");
exports.agreementsReconfirmPostDescription = [
    { displayName: 'Agreement ID', name: 'id', type: 'string', default: '', required: true },
];
async function agreementsReconfirmPost() {
    const id = this.getNodeParameter('id', 0);
    const res = (await helpers_1.apiRequest.call(this, 'POST', `/api/v2/agreements/enduser/${id}/reconfirm/`));
    return this.helpers.returnJsonArray([res]);
}
