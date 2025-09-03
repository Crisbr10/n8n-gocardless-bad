import type { IExecuteFunctions, INodeProperties, IDataObject } from 'n8n-workflow';
import { apiRequest } from '../../methods/helpers';

export const accountsDetailsDescription: INodeProperties[] = [
  {
    displayName: 'Account ID',
    name: 'id',
    type: 'string',
    default: '',
    required: true,
  },
];

export async function accountsDetails(this: IExecuteFunctions) {
  const id = this.getNodeParameter('id', 0) as string;
  const res = (await apiRequest.call(this, 'GET', `/api/v2/accounts/${id}/details/`)) as IDataObject;
  return this.helpers.returnJsonArray([res]);
}

