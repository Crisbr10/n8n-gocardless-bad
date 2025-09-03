"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.requisitionsCreateDescription = void 0;
exports.requisitionsCreate = requisitionsCreate;
const helpers_1 = require("../../methods/helpers");
exports.requisitionsCreateDescription = [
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
        description: 'URL a la que el usuario vuelve después de completar el consentimiento en el banco',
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
                description: 'Redirige inmediatamente a la URL de retorno tras completar el flujo (si el banco lo soporta)',
            },
        ],
    },
];
async function requisitionsCreate() {
    const institutionId = this.getNodeParameter('institution_id', 0);
    const redirect = this.getNodeParameter('redirect', 0);
    const additional = this.getNodeParameter('additionalFields', 0, {});
    // Construimos el body con los obligatorios…
    const body = {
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
    const res = (await helpers_1.apiRequest.call(this, 'POST', '/api/v2/requisitions/', {}, body));
    return this.helpers.returnJsonArray([res]);
}
