import swaggerJsdoc from 'swagger-jsdoc';

const options: swaggerJsdoc.Options = {
    definition: {
        openapi: '3.0.0',
        info: {
            title: 'Content Moderation API',
            version: '1.0.0',
            description: 'API for content moderation and user management',
            contact: {
                name: 'API Support',
                email: 'support@example.com'
            }
        },
        servers: [
            {
                url: 'http://localhost:3000',
                description: 'Development server'
            }
        ],
        tags: [
            {
                name: 'Posts',
                description: 'Post-related operations'
            },
            {
                name: 'Users',
                description: 'User-related operations'
            },
            {
                name: 'Statistics',
                description: 'Moderation statistics'
            }
        ]
    },
    apis: ['./src/api/v1/routes/*.ts', './src/api/v1/controllers/*.ts']
};

export const swaggerSpec = swaggerJsdoc(options);