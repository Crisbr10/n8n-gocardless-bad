import type { IExecuteFunctions, INodeProperties, IDataObject } from 'n8n-workflow';
import { apiRequest } from '../../methods/helpers';

export const agreementsReconfirmGetDescription: INodeProperties[] = [
  { displayName: 'Agreement ID', name: 'id', type: 'string', default: '', required: true },
];

export async function agreementsReconfirmGet(this: IExecuteFunctions) {
  const id = this.getNodeParameter('id', 0) as string;
  const res = (await apiRequest.call(
    this,
    'GET',
    `/api/v2/agreements/enduser/${id}/reconfirm/`,
  )) as IDataObject;
  return this.helpers.returnJsonArray([res]);
}
