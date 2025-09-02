import type { IExecuteFunctions, INodeProperties, IDataObject } from 'n8n-workflow';
import { apiRequest } from '../../methods/helpers';

export const agreementsListDescription: INodeProperties[] = [];

export async function agreementsList(this: IExecuteFunctions) {
  const res = (await apiRequest.call(
    this,
    'GET',
    '/api/v2/agreements/enduser/',
  )) as IDataObject[];
  return this.helpers.returnJsonArray(res);
}
