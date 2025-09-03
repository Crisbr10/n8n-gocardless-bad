import type { IExecuteFunctions, INodeProperties } from 'n8n-workflow';
import { apiRequest } from '../../methods/helpers';

export const accountsTransactionsDescription: INodeProperties[] = [
  {
    displayName: 'Account ID',
    name: 'id',
    type: 'string',
    default: '',
    required: true,
  },
  // Mantenerlo simple; se pueden añadir filtros en el futuro
];

export async function accountsTransactions(this: IExecuteFunctions) {
  const id = this.getNodeParameter('id', 0) as string;
  const res = (await apiRequest.call(this, 'GET', `/api/v2/accounts/${id}/transactions/`)) as any;
  return this.helpers.returnJsonArray(Array.isArray(res) ? res : [res]);
}

