/**
 * Requisitions → Delete
 * DELETE /api/v2/requisitions/{id}/
 *
 * Elimina una requisición. Útil para limpieza cuando un consentimiento
 * no se va a completar o para retirarlo (siempre que la API lo permita).
 */
import type { IExecuteFunctions, INodeProperties, IDataObject } from 'n8n-workflow';
import { apiRequest } from '../../methods/helpers';

export const requisitionsDeleteDescription: INodeProperties[] = [
  {
    displayName: 'Requisition ID',
    name: 'id',
    type: 'string',
    default: '',
    required: true,
  },
];

export async function requisitionsDelete(this: IExecuteFunctions) {
  const id = this.getNodeParameter('id', 0) as string;

  const res = (await apiRequest.call(
    this,
    'DELETE',
    `/api/v2/requisitions/${id}/`,
  )) as IDataObject;

  return this.helpers.returnJsonArray([res]);
}
