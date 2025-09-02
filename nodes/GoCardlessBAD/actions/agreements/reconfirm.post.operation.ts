import type { IExecuteFunctions, INodeProperties, IDataObject } from 'n8n-workflow';
import { apiRequest } from '../../methods/helpers';

export const agreementsReconfirmPostDescription: INodeProperties[] = [
  { displayName: 'Agreement ID', name: 'id', type: 'string', default: '', required: true },
];

export async function agreementsReconfirmPost(this: IExecuteFunctions) {
  const id = this.getNodeParameter('id', 0) as string;
  const res = (await apiRequest.call(
    this,
    'POST',
    `/api/v2/agreements/enduser/${id}/reconfirm/`,
  )) as IDataObject;
  return this.helpers.returnJsonArray([res]);
}
