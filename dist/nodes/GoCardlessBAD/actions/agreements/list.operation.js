"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.agreementsListDescription = void 0;
exports.agreementsList = agreementsList;
const helpers_1 = require("../../methods/helpers");
exports.agreementsListDescription = [];
async function agreementsList() {
    const res = (await helpers_1.apiRequest.call(this, 'GET', '/api/v2/agreements/enduser/'));
    return this.helpers.returnJsonArray(res);
}
