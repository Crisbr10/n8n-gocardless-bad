/**
 * Requisitions → Create
 * POST /api/v2/requisitions/
 *
 * Crea una requisición (petición de consentimiento del usuario).
 * Campos mínimos: institution_id, redirect
 * Campos opcionales comunes: reference, agreement, user_language, account_selection, redirect_immediate
 *
 * Nota: el backend de BAD puede admitir más propiedades; añadimos las más frecuentes
 * como "Additional Fields" para mantener el nodo simple y extensible.
 */
import type { IExecuteFunctions, INodeProperties, IDataObject } from 'n8n-workflow';
import { apiRequest } from '../../methods/helpers';

export const requisitionsCreateDescription: INodeProperties[] = [
  {
    displayName: 'Institution ID',
    name: 'institution_id',
    type: 'string',
    default: '',
    required: true,
    description: 'ID de la institución/banco (por ejemplo, devuelto por Institutions → List)',
  },
  {
    displayName: 'Redirect URL',
    name: 'redirect',
    type: 'string',
    default: '',
    required: true,
    description:
      'URL a la que el usuario vuelve después de completar el consentimiento en el banco',
  },
  {
    displayName: 'Additional Fields',
    name: 'additionalFields',
    type: 'collection',
    placeholder: 'Add Field',
    default: {},
    options: [
      {
        displayName: 'Reference',
        name: 'reference',
        type: 'string',
        default: '',
        description: 'Cadena identificadora propia para rastrear la requisición',
      },
      {
        displayName: 'Agreement ID',
        name: 'agreement',
        type: 'string',
        default: '',
        description: 'ID de un End-User Agreement existente (si ya lo creaste)',
      },
      {
        displayName: 'User Language',
        name: 'user_language',
        type: 'string',
        default: '',
        description: 'Idioma de la UI bancaria (ej: en, es, de)',
      },
      {
        displayName: 'Account Selection',
        name: 'account_selection',
        type: 'boolean',
        default: false,
        description: 'Permite al usuario elegir cuentas específicas en el banco',
      },
      {
        displayName: 'Redirect Immediate',
        name: 'redirect_immediate',
        type: 'boolean',
        default: false,
        description:
          'Redirige inmediatamente a la URL de retorno tras completar el flujo (si el banco lo soporta)',
      },
    ],
  },
];

export async function requisitionsCreate(this: IExecuteFunctions) {
  const institutionId = this.getNodeParameter('institution_id', 0) as string;
  const redirect = this.getNodeParameter('redirect', 0) as string;
  const additional = this.getNodeParameter('additionalFields', 0, {}) as IDataObject;

  // Construimos el body con los obligatorios…
  const body: IDataObject = {
    institution_id: institutionId,
    redirect,
  };

  // …y añadimos opcionales solo si vinieron
  for (const key of [
    'reference',
    'agreement',
    'user_language',
    'account_selection',
    'redirect_immediate',
  ]) {
    if (additional[key] !== undefined && additional[key] !== '') {
      body[key] = additional[key];
    }
  }

  const res = (await apiRequest.call(
    this,
    'POST',
    '/api/v2/requisitions/',
    {},
    body,
  )) as IDataObject;

  return this.helpers.returnJsonArray([res]);
}
