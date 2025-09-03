"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.requisitionsListDescription = void 0;
exports.requisitionsList = requisitionsList;
const helpers_1 = require("../../methods/helpers");
exports.requisitionsListDescription = [];
async function requisitionsList() {
    const res = (await helpers_1.apiRequest.call(this, 'GET', '/api/v2/requisitions/'));
    return this.helpers.returnJsonArray(res);
}
