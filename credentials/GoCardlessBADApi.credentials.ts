import type { ICredentialType, INodeProperties } from 'n8n-workflow';

export class GoCardlessBADApi implements ICredentialType {
  name = 'goCardlessBADApi';
  displayName = 'GoCardless Bank Account Data API';

  properties: INodeProperties[] = [
    {
      displayName: 'Secret ID',
      name: 'secretId',
      type: 'string',
      default: '',
      required: true,
    },
    {
      displayName: 'Secret Key',
      name: 'secretKey',
      type: 'string',
      typeOptions: { password: true },
      default: '',
      required: true,
    },
  ];
}
