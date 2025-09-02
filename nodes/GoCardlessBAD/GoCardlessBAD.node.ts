import type {
  IExecuteFunctions,
  INodeExecutionData,
  INodeProperties,
  INodeType,
  INodeTypeDescription,
} from 'n8n-workflow';
import { institutionsList, listDescription } from './actions/institutions/list.operation';

export class GoCardlessBAD implements INodeType {
  description: INodeTypeDescription = {
    displayName: 'GoCardless BAD',
    name: 'goCardlessBAD',
    group: ['transform'],
    version: 1,
    description: 'Bank Account Data API by GoCardless',
    defaults: { name: 'GoCardless BAD', color: '#e4f500ff'},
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
      ...listDescription.map((p) => ({
        ...p,
        displayOptions: { show: { resource: ['institutions'], operation: ['list'] } },
      })),
    ],
  };

  async execute(this: IExecuteFunctions): Promise<INodeExecutionData[][]> {
    const returnData: INodeExecutionData[] = [];
    const resource = this.getNodeParameter('resource', 0) as string;
    const operation = this.getNodeParameter('operation', 0) as string;

    let result: any[] = [];

    if (resource === 'institutions' && operation === 'list') {
      result = await institutionsList.call(this);
    }

    for (const r of result) returnData.push({ json: r });
    return [returnData];
  }
}
