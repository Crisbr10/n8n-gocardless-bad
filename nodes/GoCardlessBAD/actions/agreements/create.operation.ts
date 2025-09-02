import type { IExecuteFunctions, INodeProperties, IDataObject } from 'n8n-workflow';
import { apiRequest } from '../../methods/helpers';

export const agreementsCreateDescription: INodeProperties[] = [
  {
    displayName: 'Institution ID',
    name: 'institution_id',
    type: 'string',
    default: '',
    required: true,
  },
  {
    displayName: 'Max Historical Days',
    name: 'max_historical_days',
    type: 'number',
    default: 90,
  },
  {
    displayName: 'Access Valid For Days',
    name: 'access_valid_for_days',
    type: 'number',
    default: 90,
  },
  {
    displayName: 'Scopes',
    name: 'scopes',
    type: 'multiOptions',
    options: [
      { name: 'Details', value: 'details' },
      { name: 'Balances', value: 'balances' },
      { name: 'Transactions', value: 'transactions' },
    ],
    default: ['details', 'balances', 'transactions'],
  },
];

export async function agreementsCreate(this: IExecuteFunctions) {
  const institutionId = this.getNodeParameter('institution_id', 0) as string;
  const maxDays = this.getNodeParameter('max_historical_days', 0) as number;
  const validDays = this.getNodeParameter('access_valid_for_days', 0) as number;
  const scopes = this.getNodeParameter('scopes', 0) as string[];

  // 👇 tipa el body como IDataObject
  const body: IDataObject = {
    institution_id: institutionId,
    max_historical_days: maxDays,
    access_valid_for_days: validDays,
    access_scope: scopes,
  };

  // 👇 tipa la respuesta como IDataObject
  const res = (await apiRequest.call(
    this,
    'POST',
    '/api/v2/agreements/enduser/',
    {},
    body,
  )) as IDataObject;

  // cualquiera de las dos formas es válida:
  return this.helpers.returnJsonArray([res]);                  // ✅
  // return [{ json: res }];                                   // ✅
}