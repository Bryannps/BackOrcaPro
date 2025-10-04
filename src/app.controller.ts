import { Controller, Get } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';

@ApiTags('API Info')
@Controller()
export class AppController {
  @Get()
  @ApiOperation({ summary: 'API Information and available endpoints' })
  @ApiResponse({ 
    status: 200, 
    description: 'API information with available endpoints',
    schema: {
      example: {
        name: 'Budget System API',
        version: '1.0.0',
        description: 'API para Sistema de Orçamentos Flexível',
        status: 'running',
        endpoints: {
          health: 'GET /api/health',
          docs: 'GET /api/docs',
          api_info: 'GET /api'
        },
        timestamp: '2024-01-01T12:00:00.000Z'
      }
    }
  })
  getApiInfo() {
    return {
      name: 'Budget System API',
      version: '1.0.0',
      description: 'API para Sistema de Orçamentos Flexível',
      status: 'running',
      endpoints: {
        health: 'GET /api/health - Health check da aplicação',
        docs: 'GET /api/docs - Documentação Swagger da API',
        api_info: 'GET /api - Informações da API (esta rota)',
      },
      environment: process.env.NODE_ENV || 'development',
      timestamp: new Date().toISOString(),
    };
  }
}