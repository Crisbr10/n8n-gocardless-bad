"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GoCardlessBAD = void 0;
// ---------- Institutions ----------
const list_operation_1 = require("./actions/institutions/list.operation");
// ---------- Agreements ----------
const create_operation_1 = require("./actions/agreements/create.operation");
const list_operation_2 = require("./actions/agreements/list.operation");
const get_operation_1 = require("./actions/agreements/get.operation");
const delete_operation_1 = require("./actions/agreements/delete.operation");
const accept_operation_1 = require("./actions/agreements/accept.operation");
const reconfirm_get_operation_1 = require("./actions/agreements/reconfirm.get.operation");
const reconfirm_post_operation_1 = require("./actions/agreements/reconfirm.post.operation");
// ---------- Requisitions ----------
const list_operation_3 = require("./actions/requisitions/list.operation");
const create_operation_2 = require("./actions/requisitions/create.operation");
const get_operation_2 = require("./actions/requisitions/get.operation");
const delete_operation_2 = require("./actions/requisitions/delete.operation");
/**
 * GoCardless BAD – n8n Node
 * Agrupa la funcionalidad de la Bank Account Data API en recursos/operaciones.
 * - Autenticación: gestionada en helpers.ts (token automático).
 * - Organización: Resources → Operations (patrón oficial n8n).
 */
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
                // ---------- Resource selector ----------
                {
                    displayName: 'Resource',
                    name: 'resource',
                    type: 'options',
                    options: [
                        { name: 'Institutions', value: 'institutions' },
                        { name: 'Agreements', value: 'agreements' },
                        { name: 'Requisitions', value: 'requisitions' },
                    ],
                    default: 'institutions',
                },
                // ========== Institutions ==========
                {
                    displayName: 'Operation',
                    name: 'operation',
                    type: 'options',
                    displayOptions: { show: { resource: ['institutions'] } },
                    options: [
                        { name: 'List', value: 'list', description: 'List institutions by country' },
                    ],
                    default: 'list',
                },
                ...list_operation_1.listDescription.map((p) => ({
                    ...p,
                    displayOptions: { show: { resource: ['institutions'], operation: ['list'] } },
                })),
                // ========== Agreements ==========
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
                // Parámetros por operación (agreements)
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
                // ========== Requisitions ==========
                {
                    displayName: 'Operation',
                    name: 'operation',
                    type: 'options',
                    displayOptions: { show: { resource: ['requisitions'] } },
                    options: [
                        { name: 'List', value: 'list' },
                        { name: 'Create', value: 'create' },
                        { name: 'Get', value: 'get' },
                        { name: 'Delete', value: 'delete' },
                    ],
                    default: 'create',
                },
                // Parámetros por operación (requisitions)
                ...list_operation_3.requisitionsListDescription.map((p) => ({
                    ...p,
                    displayOptions: { show: { resource: ['requisitions'], operation: ['list'] } },
                })),
                ...create_operation_2.requisitionsCreateDescription.map((p) => ({
                    ...p,
                    displayOptions: { show: { resource: ['requisitions'], operation: ['create'] } },
                })),
                ...get_operation_2.requisitionsGetDescription.map((p) => ({
                    ...p,
                    displayOptions: { show: { resource: ['requisitions'], operation: ['get'] } },
                })),
                ...delete_operation_2.requisitionsDeleteDescription.map((p) => ({
                    ...p,
                    displayOptions: { show: { resource: ['requisitions'], operation: ['delete'] } },
                })),
            ],
        };
    }
    async execute() {
        const resource = this.getNodeParameter('resource', 0);
        const operation = this.getNodeParameter('operation', 0);
        // Normaliza la salida para que siempre sea INodeExecutionData[][]
        const wrap = (data) => {
            if (Array.isArray(data) && data.length && typeof data[0] === 'object' && 'json' in data[0]) {
                return data;
            }
            return (data !== null && data !== void 0 ? data : []).map((d) => ({ json: d }));
        };
        // ---------- Institutions ----------
        if (resource === 'institutions') {
            if (operation === 'list') {
                const res = await list_operation_1.institutionsList.call(this);
                return [wrap(res)];
            }
        }
        // ---------- Agreements ----------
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
        // ---------- Requisitions ----------
        if (resource === 'requisitions') {
            if (operation === 'list') {
                const res = await list_operation_3.requisitionsList.call(this);
                return [wrap(res)];
            }
            if (operation === 'create') {
                const res = await create_operation_2.requisitionsCreate.call(this);
                return [wrap(res)];
            }
            if (operation === 'get') {
                const res = await get_operation_2.requisitionsGet.call(this);
                return [wrap(res)];
            }
            if (operation === 'delete') {
                const res = await delete_operation_2.requisitionsDelete.call(this);
                return [wrap(res)];
            }
        }
        // Fallback (no debería ejecutarse si las combinaciones están cubiertas)
        return [[]];
    }
}
exports.GoCardlessBAD = GoCardlessBAD;
