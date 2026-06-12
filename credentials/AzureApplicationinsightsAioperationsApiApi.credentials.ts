import type {
        IAuthenticateGeneric,
        Icon,
        ICredentialType,
        INodeProperties,
} from 'n8n-workflow';

export class AzureApplicationinsightsAioperationsApiApi implements ICredentialType {
        name = 'N8nDevAzureApplicationinsightsAioperationsApiApi';

        displayName = 'Azure Applicationinsights Aioperations API';

        icon: Icon = { light: 'file:../nodes/AzureApplicationinsightsAioperationsApi/azure-applicationinsights-aioperations-api.png', dark: 'file:../nodes/AzureApplicationinsightsAioperationsApi/azure-applicationinsights-aioperations-api.dark.png' };

        documentationUrl = '';

        properties: INodeProperties[] = [
          {
                        displayName: 'Base URL',
                        name: 'url',
                        type: 'string',
                        default: '',
                        required: true,
                        placeholder: 'https://api.example.com',
                        description: 'The base URL of your Azure Applicationinsights Aioperations API server',
                },
                {
                        displayName: 'API Key',
                        name: 'apiKey',
                        type: 'string',
                        typeOptions: { password: true },
                        default: '',
                        required: false,
                },
        
        ];

  authenticate: IAuthenticateGeneric = {
                type: 'generic',
                properties: {
                        headers: {
                                Authorization: '=Bearer {{$credentials.apiKey}}',
                        },
                },
        };


}
