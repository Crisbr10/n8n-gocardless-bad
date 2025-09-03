/**
 * Requisitions → List
 * GET /api/v2/requisitions/
 *
 * Devuelve un array de requisiciones existentes.
 * No requiere parámetros.
 */
import type { IExecuteFunctions, INodeProperties } from 'n8n-workflow';
export declare const requisitionsListDescription: INodeProperties[];
export declare function requisitionsList(this: IExecuteFunctions): Promise<import("n8n-workflow").INodeExecutionData[]>;
