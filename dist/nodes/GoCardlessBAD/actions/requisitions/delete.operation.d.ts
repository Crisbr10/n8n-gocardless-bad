/**
 * Requisitions → Delete
 * DELETE /api/v2/requisitions/{id}/
 *
 * Elimina una requisición. Útil para limpieza cuando un consentimiento
 * no se va a completar o para retirarlo (siempre que la API lo permita).
 */
import type { IExecuteFunctions, INodeProperties } from 'n8n-workflow';
export declare const requisitionsDeleteDescription: INodeProperties[];
export declare function requisitionsDelete(this: IExecuteFunctions): Promise<import("n8n-workflow").INodeExecutionData[]>;
