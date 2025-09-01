import type { IExecuteFunctions, INodeProperties } from 'n8n-workflow';
import { apiRequest } from '../../methods/helpers';

export const listDescription: INodeProperties[] = [
  { displayName: 'Country', name: 'country', type: 'string', default: 'ES', required: true },
];

export async function institutionsList(this: IExecuteFunctions) {
  const country = (this.getNodeParameter('country', 0) as string).toLowerCase();
  const res = await apiRequest.call(this, 'GET', '/api/v2/institutions/', { country });
  return this.helpers.returnJsonArray(res as any[]);
}
