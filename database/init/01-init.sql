-- 01-init.sql
-- Script de inicialização do banco de dados

-- Criar extensões necessárias
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pg_trgm";

-- Configurações do banco
SET timezone = 'America/Sao_Paulo';

-- Criar tipos enum
CREATE TYPE budget_status_enum AS ENUM ('draft', 'sent', 'approved', 'rejected', 'cancelled');
CREATE TYPE field_type_enum AS ENUM ('text', 'number', 'select', 'date', 'boolean', 'calculated', 'textarea');

-- Função para atualizar updated_at automaticamente
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Mensagem de sucesso
\echo 'Database initialization completed successfully!'