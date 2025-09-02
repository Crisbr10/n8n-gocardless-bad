"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GoCardlessBAD = void 0;
const list_operation_1 = require("./actions/institutions/list.operation");
class GoCardlessBAD {
    constructor() {
        this.description = {
            displayName: 'GoCardless BAD',
            name: 'goCardlessBAD',
            group: ['transform'],
            version: 1,
            description: 'Bank Account Data API by GoCardless',
            defaults: { name: 'GoCardless BAD', color: '#e4f500ff' },
            icon: 'file:icons/GoCardLess.png',
            inputs: ['main'],
            outputs: ['main'],
            credentials: [{ name: 'goCardlessBADApi', required: true }],
            properties: [
                {
                    displayName: 'Resource',
                    name: 'resource',
                    type: 'options',
                    options: [{ name: 'Institutions', value: 'institutions' }],
                    default: 'institutions',
                },
                {
                    displayName: 'Operation',
                    name: 'operation',
                    type: 'options',
                    displayOptions: { show: { resource: ['institutions'] } },
                    options: [{ name: 'List', value: 'list', description: 'List institutions by country' }],
                    default: 'list',
                },
                ...list_operation_1.listDescription.map((p) => ({
                    ...p,
                    displayOptions: { show: { resource: ['institutions'], operation: ['list'] } },
                })),
            ],
        };
    }
    async execute() {
        const returnData = [];
        const resource = this.getNodeParameter('resource', 0);
        const operation = this.getNodeParameter('operation', 0);
        let result = [];
        if (resource === 'institutions' && operation === 'list') {
            result = await list_operation_1.institutionsList.call(this);
        }
        for (const r of result)
            returnData.push({ json: r });
        return [returnData];
    }
}
exports.GoCardlessBAD = GoCardlessBAD;
