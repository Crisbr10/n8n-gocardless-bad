"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GoCardlessBAD = void 0;
// Institutions
const list_operation_1 = require("./actions/institutions/list.operation");
// Agreements
const create_operation_1 = require("./actions/agreements/create.operation");
const list_operation_2 = require("./actions/agreements/list.operation");
const get_operation_1 = require("./actions/agreements/get.operation");
const delete_operation_1 = require("./actions/agreements/delete.operation");
const accept_operation_1 = require("./actions/agreements/accept.operation");
const reconfirm_get_operation_1 = require("./actions/agreements/reconfirm.get.operation");
const reconfirm_post_operation_1 = require("./actions/agreements/reconfirm.post.operation");
class GoCardlessBAD {
    constructor() {
        this.description = {
            displayName: 'GoCardless BAD',
            name: 'goCardlessBAD',
            group: ['transform'],
            version: 1,
            description: 'Bank Account Data API by GoCardless',
            defaults: { name: 'GoCardless BAD', color: '#0d9488' },
            icon: 'file:icons/GoCardLess.png',
            inputs: ['main'],
            outputs: ['main'],
            credentials: [{ name: 'goCardlessBADApi', required: true }],
            properties: [
                // -------- Resource selector --------
                {
                    displayName: 'Resource',
                    name: 'resource',
                    type: 'options',
                    options: [
                        { name: 'Institutions', value: 'institutions' },
                        { name: 'Agreements', value: 'agreements' },
                    ],
                    default: 'institutions',
                },
                // ===== Institutions =====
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
                // ===== Agreements =====
                {
                    displayName: 'Operation',
                    name: 'operation',
                    type: 'options',
                    displayOptions: { show: { resource: ['agreements'] } },
                    options: [
                        { name: 'List', value: 'list' },
                        { name: 'Create', value: 'create' },
                        { name: 'Get', value: 'get' },
                        { name: 'Delete', value: 'delete' },
                        { name: 'Accept', value: 'accept' },
                        { name: 'Reconfirm (Get)', value: 'reconfirmGet' },
                        { name: 'Reconfirm (Post)', value: 'reconfirmPost' },
                    ],
                    default: 'list',
                },
                // Params for each Agreements operation
                ...list_operation_2.agreementsListDescription.map((p) => ({
                    ...p,
                    displayOptions: { show: { resource: ['agreements'], operation: ['list'] } },
                })),
                ...create_operation_1.agreementsCreateDescription.map((p) => ({
                    ...p,
                    displayOptions: { show: { resource: ['agreements'], operation: ['create'] } },
                })),
                ...get_operation_1.agreementsGetDescription.map((p) => ({
                    ...p,
                    displayOptions: { show: { resource: ['agreements'], operation: ['get'] } },
                })),
                ...delete_operation_1.agreementsDeleteDescription.map((p) => ({
                    ...p,
                    displayOptions: { show: { resource: ['agreements'], operation: ['delete'] } },
                })),
                ...accept_operation_1.agreementsAcceptDescription.map((p) => ({
                    ...p,
                    displayOptions: { show: { resource: ['agreements'], operation: ['accept'] } },
                })),
                ...reconfirm_get_operation_1.agreementsReconfirmGetDescription.map((p) => ({
                    ...p,
                    displayOptions: { show: { resource: ['agreements'], operation: ['reconfirmGet'] } },
                })),
                ...reconfirm_post_operation_1.agreementsReconfirmPostDescription.map((p) => ({
                    ...p,
                    displayOptions: { show: { resource: ['agreements'], operation: ['reconfirmPost'] } },
                })),
            ],
        };
    }
    async execute() {
        const resource = this.getNodeParameter('resource', 0);
        const operation = this.getNodeParameter('operation', 0);
        // Helper para aceptar tanto arrays de objetos planos como INodeExecutionData[]
        const wrap = (data) => {
            if (data.length && typeof data[0] === 'object' && 'json' in data[0]) {
                return data;
            }
            return data.map((d) => ({ json: d }));
        };
        // Institutions
        if (resource === 'institutions') {
            if (operation === 'list') {
                const res = await list_operation_1.institutionsList.call(this);
                return [wrap(res)];
            }
        }
        // Agreements
        if (resource === 'agreements') {
            if (operation === 'list') {
                const res = await list_operation_2.agreementsList.call(this);
                return [wrap(res)];
            }
            if (operation === 'create') {
                const res = await create_operation_1.agreementsCreate.call(this);
                return [wrap(res)];
            }
            if (operation === 'get') {
                const res = await get_operation_1.agreementsGet.call(this);
                return [wrap(res)];
            }
            if (operation === 'delete') {
                const res = await delete_operation_1.agreementsDelete.call(this);
                return [wrap(res)];
            }
            if (operation === 'accept') {
                const res = await accept_operation_1.agreementsAccept.call(this);
                return [wrap(res)];
            }
            if (operation === 'reconfirmGet') {
                const res = await reconfirm_get_operation_1.agreementsReconfirmGet.call(this);
                return [wrap(res)];
            }
            if (operation === 'reconfirmPost') {
                const res = await reconfirm_post_operation_1.agreementsReconfirmPost.call(this);
                return [wrap(res)];
            }
        }
        // Si no hubo match (no debería ocurrir)
        return [[]];
    }
}
exports.GoCardlessBAD = GoCardlessBAD;
