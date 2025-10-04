# Budget System Backend

Sistema de Orçamentos Flexível - Backend API desenvolvido com NestJS.

## 🚀 Tecnologias

- **NestJS** - Framework Node.js
- **TypeScript** - Linguagem de programação
- **PostgreSQL** - Banco de dados
- **TypeORM** - ORM para banco de dados
- **JWT** - Autenticação
- **Docker** - Containerização
- **Swagger** - Documentação da API

## 📋 Pré-requisitos

- Node.js 18+
- Docker e Docker Compose
- npm ou yarn

## 🛠️ Instalação

1. **Clone o repositório:**
```bash
git clone <repository-url>
cd backend
```

2. **Instale as dependências:**
```bash
npm install
```

3. **Configure as variáveis de ambiente:**
```bash
cp .env.example .env
# Edite o arquivo .env com suas configurações
```

4. **Inicie o banco de dados:**
```bash
docker-compose up -d postgres
```

5. **Execute as migrações:**
```bash
npm run migration:run
```

## 🎯 Executando a aplicação

```bash
# Desenvolvimento
npm run start:dev

# Produção
npm run start:prod
```

## 📚 Documentação da API

A documentação da API está disponível em:
- Desenvolvimento: http://localhost:3001/api/docs
- Swagger JSON: http://localhost:3001/api/docs-json

## 🔍 Health Check

Endpoint de verificação da saúde da aplicação:
- GET http://localhost:3001/api/health

## 🧪 Testes

```bash
# Testes unitários
npm run test

# Testes e2e
npm run test:e2e

# Coverage
npm run test:cov
```

## 📁 Estrutura do Projeto

```
src/
├── common/           # Utilities compartilhados
│   ├── decorators/   # Decorators personalizados
│   ├── filters/      # Filtros de exceção
│   ├── guards/       # Guards de autenticação
│   ├── interceptors/ # Interceptors
│   └── pipes/        # Pipes de validação
├── config/           # Configurações
├── database/         # Migrações e seeds
├── modules/          # Módulos da aplicação
│   ├── auth/         # Autenticação
│   ├── companies/    # Empresas
│   ├── templates/    # Templates de orçamento
│   └── budgets/      # Orçamentos
└── shared/           # Serviços compartilhados
```

## 🚢 Deploy

1. **Build da aplicação:**
```bash
npm run build
```

2. **Docker:**
```bash
docker-compose up -d
```

## 📝 Scripts Disponíveis

- `npm run start:dev` - Inicia em modo desenvolvimento
- `npm run build` - Build da aplicação
- `npm run migration:generate` - Gera nova migração
- `npm run migration:run` - Executa migrações
- `npm run test` - Executa testes
- `npm run lint` - Executa linting

## 🤝 Contribuição

1. Fork o projeto
2. Crie uma branch (`git checkout -b feature/nova-feature`)
3. Commit suas mudanças (`git commit -am 'Add nova feature'`)
4. Push para a branch (`git push origin feature/nova-feature`)
5. Abra um Pull Request

## 📄 Licença

Este projeto está sob a licença MIT.