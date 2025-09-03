/**
 * Requisitions → Get
 * GET /api/v2/requisitions/{id}/
 *
 * Devuelve el detalle de una requisición concreta (estado, cuentas vinculadas, etc.).
 */
import type { IExecuteFunctions, INodeProperties } from 'n8n-workflow';
export declare const requisitionsGetDescription: INodeProperties[];
export declare function requisitionsGet(this: IExecuteFunctions): Promise<import("n8n-workflow").INodeExecutionData[]>;
