import type {
  IExecuteFunctions,
  INodeExecutionData,
  INodeProperties,
  INodeType,
  INodeTypeDescription,
} from 'n8n-workflow';

// ---------- Institutions ----------
import {
  institutionsList,
  listDescription,
} from './actions/institutions/list.operation';

// ---------- Agreements ----------
import {
  agreementsCreate,
  agreementsCreateDescription,
} from './actions/agreements/create.operation';
import {
  agreementsList,
  agreementsListDescription,
} from './actions/agreements/list.operation';
import {
  agreementsGet,
  agreementsGetDescription,
} from './actions/agreements/get.operation';
import {
  agreementsDelete,
  agreementsDeleteDescription,
} from './actions/agreements/delete.operation';
import {
  agreementsAccept,
  agreementsAcceptDescription,
} from './actions/agreements/accept.operation';
import {
  agreementsReconfirmGet,
  agreementsReconfirmGetDescription,
} from './actions/agreements/reconfirm.get.operation';
import {
  agreementsReconfirmPost,
  agreementsReconfirmPostDescription,
} from './actions/agreements/reconfirm.post.operation';

// ---------- Requisitions ----------
import {
  requisitionsList,
  requisitionsListDescription,
} from './actions/requisitions/list.operation';
import {
  requisitionsCreate,
  requisitionsCreateDescription,
} from './actions/requisitions/create.operation';
import {
  requisitionsGet,
  requisitionsGetDescription,
} from './actions/requisitions/get.operation';
import {
  requisitionsDelete,
  requisitionsDeleteDescription,
} from './actions/requisitions/delete.operation';

// ---------- Accounts ----------
import {
  accountsGet,
  accountsGetDescription,
} from './actions/accounts/get.operation';
import {
  accountsBalances,
  accountsBalancesDescription,
} from './actions/accounts/balances.operation';
import {
  accountsDetails,
  accountsDetailsDescription,
} from './actions/accounts/details.operation';
import {
  accountsTransactions,
  accountsTransactionsDescription,
} from './actions/accounts/transactions.operation';

/**
 * GoCardless BAD – n8n Node
 * Agrupa la funcionalidad de la Bank Account Data API en recursos/operaciones.
 * - Autenticación: gestionada en helpers.ts (token automático).
 * - Organización: Resources → Operations (patrón oficial n8n).
 */
export class GoCardlessBAD implements INodeType {
  description: INodeTypeDescription = {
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
          { name: 'Accounts', value: 'accounts' },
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
      ...listDescription.map((p) => ({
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
      ...agreementsListDescription.map((p) => ({
        ...p,
        displayOptions: { show: { resource: ['agreements'], operation: ['list'] } },
      })),
      ...agreementsCreateDescription.map((p) => ({
        ...p,
        displayOptions: { show: { resource: ['agreements'], operation: ['create'] } },
      })),
      ...agreementsGetDescription.map((p) => ({
        ...p,
        displayOptions: { show: { resource: ['agreements'], operation: ['get'] } },
      })),
      ...agreementsDeleteDescription.map((p) => ({
        ...p,
        displayOptions: { show: { resource: ['agreements'], operation: ['delete'] } },
      })),
      ...agreementsAcceptDescription.map((p) => ({
        ...p,
        displayOptions: { show: { resource: ['agreements'], operation: ['accept'] } },
      })),
      ...agreementsReconfirmGetDescription.map((p) => ({
        ...p,
        displayOptions: { show: { resource: ['agreements'], operation: ['reconfirmGet'] } },
      })),
      ...agreementsReconfirmPostDescription.map((p) => ({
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
      ...requisitionsListDescription.map((p) => ({
        ...p,
        displayOptions: { show: { resource: ['requisitions'], operation: ['list'] } },
      })),
      ...requisitionsCreateDescription.map((p) => ({
        ...p,
        displayOptions: { show: { resource: ['requisitions'], operation: ['create'] } },
      })),
      ...requisitionsGetDescription.map((p) => ({
        ...p,
        displayOptions: { show: { resource: ['requisitions'], operation: ['get'] } },
      })),
      ...requisitionsDeleteDescription.map((p) => ({
        ...p,
        displayOptions: { show: { resource: ['requisitions'], operation: ['delete'] } },
      })),

      // ========== Accounts ==========
      {
        displayName: 'Operation',
        name: 'operation',
        type: 'options',
        displayOptions: { show: { resource: ['accounts'] } },
        options: [
          { name: 'Get', value: 'get' },
          { name: 'Balances', value: 'balances' },
          { name: 'Details', value: 'details' },
          { name: 'Transactions', value: 'transactions' },
        ],
        default: 'get',
      },
      ...accountsGetDescription.map((p) => ({
        ...p,
        displayOptions: { show: { resource: ['accounts'], operation: ['get'] } },
      })),
      ...accountsBalancesDescription.map((p) => ({
        ...p,
        displayOptions: { show: { resource: ['accounts'], operation: ['balances'] } },
      })),
      ...accountsDetailsDescription.map((p) => ({
        ...p,
        displayOptions: { show: { resource: ['accounts'], operation: ['details'] } },
      })),
      ...accountsTransactionsDescription.map((p) => ({
        ...p,
        displayOptions: { show: { resource: ['accounts'], operation: ['transactions'] } },
      })),
    ],
  };

  async execute(this: IExecuteFunctions): Promise<INodeExecutionData[][]> {
    const resource = this.getNodeParameter('resource', 0) as string;
    const operation = this.getNodeParameter('operation', 0) as string;

    // Normaliza la salida para que siempre sea INodeExecutionData[][]
    const wrap = (data: any[]): INodeExecutionData[] => {
      if (Array.isArray(data) && data.length && typeof data[0] === 'object' && 'json' in data[0]) {
        return data as unknown as INodeExecutionData[];
      }
      return (data ?? []).map((d) => ({ json: d }));
    };

    // ---------- Institutions ----------
    if (resource === 'institutions') {
      if (operation === 'list') {
        const res = await institutionsList.call(this);
        return [wrap(res as any[])];
      }
    }

    // ---------- Agreements ----------
    if (resource === 'agreements') {
      if (operation === 'list') {
        const res = await agreementsList.call(this);
        return [wrap(res as any[])];
      }
      if (operation === 'create') {
        const res = await agreementsCreate.call(this);
        return [wrap(res as any[])];
      }
      if (operation === 'get') {
        const res = await agreementsGet.call(this);
        return [wrap(res as any[])];
      }
      if (operation === 'delete') {
        const res = await agreementsDelete.call(this);
        return [wrap(res as any[])];
      }
      if (operation === 'accept') {
        const res = await agreementsAccept.call(this);
        return [wrap(res as any[])];
      }
      if (operation === 'reconfirmGet') {
        const res = await agreementsReconfirmGet.call(this);
        return [wrap(res as any[])];
      }
      if (operation === 'reconfirmPost') {
        const res = await agreementsReconfirmPost.call(this);
        return [wrap(res as any[])];
      }
    }

    // ---------- Requisitions ----------
    if (resource === 'requisitions') {
      if (operation === 'list') {
        const res = await requisitionsList.call(this);
        return [wrap(res as any[])];
      }
      if (operation === 'create') {
        const res = await requisitionsCreate.call(this);
        return [wrap(res as any[])];
      }
      if (operation === 'get') {
        const res = await requisitionsGet.call(this);
        return [wrap(res as any[])];
      }
      if (operation === 'delete') {
        const res = await requisitionsDelete.call(this);
        return [wrap(res as any[])];
      }
    }

    // ---------- Accounts ----------
    if (resource === 'accounts') {
      if (operation === 'get') {
        const res = await accountsGet.call(this);
        return [wrap(res as any[])];
      }
      if (operation === 'balances') {
        const res = await accountsBalances.call(this);
        return [wrap(res as any[])];
      }
      if (operation === 'details') {
        const res = await accountsDetails.call(this);
        return [wrap(res as any[])];
      }
      if (operation === 'transactions') {
        const res = await accountsTransactions.call(this);
        return [wrap(res as any[])];
      }
    }

    // Fallback (no debería ejecutarse si las combinaciones están cubiertas)
    return [[]];
  }
}
