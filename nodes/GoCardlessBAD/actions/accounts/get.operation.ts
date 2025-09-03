import type { IExecuteFunctions, INodeProperties, IDataObject } from 'n8n-workflow';
import { apiRequest } from '../../methods/helpers';

export const accountsGetDescription: INodeProperties[] = [
  {
    displayName: 'Account ID',
    name: 'id',
    type: 'string',
    default: '',
    required: true,
  },
];

export async function accountsGet(this: IExecuteFunctions) {
  const id = this.getNodeParameter('id', 0) as string;
  const res = (await apiRequest.call(this, 'GET', `/api/v2/accounts/${id}/`)) as IDataObject;
  return this.helpers.returnJsonArray([res]);
}

