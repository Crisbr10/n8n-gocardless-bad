import type { IExecuteFunctions, INodeExecutionData, INodeType, INodeTypeDescription } from 'n8n-workflow';
/**
 * GoCardless BAD – n8n Node
 * Agrupa la funcionalidad de la Bank Account Data API en recursos/operaciones.
 * - Autenticación: gestionada en helpers.ts (token automático).
 * - Organización: Resources → Operations (patrón oficial n8n).
 */
export declare class GoCardlessBAD implements INodeType {
    description: INodeTypeDescription;
    execute(this: IExecuteFunctions): Promise<INodeExecutionData[][]>;
}
