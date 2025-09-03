/**
 * Requisitions → List
 * GET /api/v2/requisitions/
 *
 * Devuelve un array de requisiciones existentes.
 * No requiere parámetros.
 */
import type { IExecuteFunctions, INodeProperties, IDataObject } from 'n8n-workflow';
import { apiRequest } from '../../methods/helpers';

export const requisitionsListDescription: INodeProperties[] = [];

export async function requisitionsList(this: IExecuteFunctions) {
  const res = (await apiRequest.call(
    this,
    'GET',
    '/api/v2/requisitions/',
  )) as IDataObject[];

  return this.helpers.returnJsonArray(res);
}
