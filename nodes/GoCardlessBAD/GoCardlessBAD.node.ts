import type {
  IExecuteFunctions,
  INodeExecutionData,
  INodeProperties,
  INodeType,
  INodeTypeDescription,
} from 'n8n-workflow';

// Institutions
import { institutionsList, listDescription } from './actions/institutions/list.operation';

// Agreements
import { agreementsCreate, agreementsCreateDescription } from './actions/agreements/create.operation';
import { agreementsList, agreementsListDescription } from './actions/agreements/list.operation';
import { agreementsGet, agreementsGetDescription } from './actions/agreements/get.operation';
import { agreementsDelete, agreementsDeleteDescription } from './actions/agreements/delete.operation';
import { agreementsAccept, agreementsAcceptDescription } from './actions/agreements/accept.operation';
import { agreementsReconfirmGet, agreementsReconfirmGetDescription } from './actions/agreements/reconfirm.get.operation';
import { agreementsReconfirmPost, agreementsReconfirmPostDescription } from './actions/agreements/reconfirm.post.operation';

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
      ...listDescription.map((p) => ({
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
    ],
  };

  async execute(this: IExecuteFunctions): Promise<INodeExecutionData[][]> {
    const resource = this.getNodeParameter('resource', 0) as string;
    const operation = this.getNodeParameter('operation', 0) as string;

    // Helper para aceptar tanto arrays de objetos planos como INodeExecutionData[]
    const wrap = (data: any[]): INodeExecutionData[] => {
      if (data.length && typeof data[0] === 'object' && 'json' in data[0]) {
        return data as unknown as INodeExecutionData[];
      }
      return data.map((d) => ({ json: d }));
    };

    // Institutions
    if (resource === 'institutions') {
      if (operation === 'list') {
        const res = await institutionsList.call(this);
        return [wrap(res as any[])];
      }
    }

    // Agreements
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

    // Si no hubo match (no debería ocurrir)
    return [[]];
  }
}
