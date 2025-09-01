"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.listDescription = void 0;
exports.institutionsList = institutionsList;
const helpers_1 = require("../../methods/helpers");
exports.listDescription = [
    { displayName: 'Country', name: 'country', type: 'string', default: 'ES', required: true },
];
async function institutionsList() {
    const country = this.getNodeParameter('country', 0).toLowerCase();
    const res = await helpers_1.apiRequest.call(this, 'GET', '/api/v2/institutions/', { country });
    return this.helpers.returnJsonArray(res);
}
