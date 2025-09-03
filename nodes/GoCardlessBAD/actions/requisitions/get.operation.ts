/**
 * Requisitions → Get
 * GET /api/v2/requisitions/{id}/
 *
 * Devuelve el detalle de una requisición concreta (estado, cuentas vinculadas, etc.).
 */
import type { IExecuteFunctions, INodeProperties, IDataObject } from 'n8n-workflow';
import { apiRequest } from '../../methods/helpers';

export const requisitionsGetDescription: INodeProperties[] = [
  {
    displayName: 'Requisition ID',
    name: 'id',
    type: 'string',
    default: '',
    required: true,
    description: 'ID de la requisición a consultar',
  },
];

export async function requisitionsGet(this: IExecuteFunctions) {
  const id = this.getNodeParameter('id', 0) as string;

  const res = (await apiRequest.call(
    this,
    'GET',
    `/api/v2/requisitions/${id}/`,
  )) as IDataObject;

  return this.helpers.returnJsonArray([res]);
}
