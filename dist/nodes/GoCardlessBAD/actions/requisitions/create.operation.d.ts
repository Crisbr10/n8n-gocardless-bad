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
import type { IExecuteFunctions, INodeProperties } from 'n8n-workflow';
export declare const requisitionsCreateDescription: INodeProperties[];
export declare function requisitionsCreate(this: IExecuteFunctions): Promise<import("n8n-workflow").INodeExecutionData[]>;
