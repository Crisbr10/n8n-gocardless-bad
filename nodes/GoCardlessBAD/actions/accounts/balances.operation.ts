import type { IExecuteFunctions, INodeProperties } from 'n8n-workflow';
import { apiRequest } from '../../methods/helpers';

export const accountsBalancesDescription: INodeProperties[] = [
  {
    displayName: 'Account ID',
    name: 'id',
    type: 'string',
    default: '',
    required: true,
  },
];

export async function accountsBalances(this: IExecuteFunctions) {
  const id = this.getNodeParameter('id', 0) as string;
  const res = (await apiRequest.call(this, 'GET', `/api/v2/accounts/${id}/balances/`)) as any;
  return this.helpers.returnJsonArray(Array.isArray(res) ? res : [res]);
}
