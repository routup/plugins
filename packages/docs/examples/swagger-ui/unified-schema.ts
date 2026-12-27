import { App } from 'routup';
import { swaggerUI } from '@routup/swagger-ui';

const document = {
    openapi: '3.1.0',
    info: { title: 'Todo API', version: '1.0.0' },
    paths: {
        '/todos': {
            get: {
                responses: {
                    200: {
                        description: 'The todos',
                        content: { 'application/json': { schema: { type: 'array', items: { $ref: '#/components/schemas/Todo' } } } },
                    },
                },
            },
        },
    },
    components: {
        schemas: {
            Todo: {
                type: 'object',
                required: ['id', 'title'],
                properties: {
                    id: { type: 'integer', minimum: 1 },
                    title: { type: 'string', maxLength: 120 },
                    dueAt: { type: ['string', 'null'], format: 'date-time' },
                },
            },
        },
    },
};

export const app = new App();

app.use('/docs', swaggerUI(document, { unifiedJSONSchemaEnabled: true }));
