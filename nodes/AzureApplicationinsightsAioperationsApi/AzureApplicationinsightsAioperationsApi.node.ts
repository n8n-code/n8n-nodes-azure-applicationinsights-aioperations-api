import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';


export class AzureApplicationinsightsAioperationsApi implements INodeType {
        description: INodeTypeDescription = {
                displayName: 'Azure Applicationinsights Aioperations API',
                name: 'N8nDevAzureApplicationinsightsAioperationsApi',
                icon: { light: 'file:./azure-applicationinsights-aioperations-api.png', dark: 'file:./azure-applicationinsights-aioperations-api.dark.png' },
                group: ['input'],
                version: 1,
                subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
                description: 'Azure App Insights client for web test alerting',
                defaults: { name: 'Azure Applicationinsights Aioperations API' },
                usableAsTool: true,
                inputs: [NodeConnectionTypes.Main],
                outputs: [NodeConnectionTypes.Main],
                credentials: [
                        {
                                name: 'N8nDevAzureApplicationinsightsAioperationsApiApi',
                                required: true,
                        },
                ],
                requestDefaults: {
                        baseURL: '={{\$credentials.url}}',
                        headers: {
                                Accept: 'application/json',
                                'Content-Type': 'application/json',
                        },
                },
                properties: [
		{
			"displayName": "Resource",
			"name": "resource",
			"type": "options",
			"noDataExpression": true,
			"options": [],
			"default": ""
		},
		
                ],
        };
}
