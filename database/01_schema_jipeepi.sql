-- Criação do Banco de Dados
CREATE DATABASE SITEJIPEEPI;
GO

USE SITEJIPEEPI;
GO

-- Atualização da Tabela de Participantes
DROP TABLE IF EXISTS Participantes; -- Cuidado: Isso apaga dados antigos!

CREATE TABLE Participantes (
    Id INT IDENTITY(1,1) PRIMARY KEY,
    NomeCompleto NVARCHAR(150) NOT NULL,
    Email NVARCHAR(100) NOT NULL,
    CPF VARCHAR(14) NOT NULL UNIQUE,
    Instituicao NVARCHAR(150) NOT NULL,
    FormacaoAcademica NVARCHAR(50) NOT NULL,
    
    -- Dados de Endereço
    EnderecoCompleto NVARCHAR(255) NOT NULL,
    Bairro NVARCHAR(100) NOT NULL,
    Cidade NVARCHAR(100) NOT NULL,
    UF CHAR(2) NOT NULL,
    CEP VARCHAR(9) NOT NULL,
    
    Celular VARCHAR(15) NOT NULL,
    
    -- Dados Extras
    Deficiencia NVARCHAR(255), -- Pode ser nulo
    CaminhoComprovantePDF NVARCHAR(255) NOT NULL, -- Caminho do arquivo no servidor
    
    DataInscricao DATETIME DEFAULT GETDATE()
);
GO

-- Tabela para armazenar mensagens da página de Contato
CREATE TABLE MensagensContato (
    Id INT IDENTITY(1,1) PRIMARY KEY,
    Nome NVARCHAR(100) NOT NULL,
    Email NVARCHAR(100) NOT NULL,
    Assunto NVARCHAR(100),
    Mensagem NVARCHAR(MAX) NOT NULL,
    DataEnvio DATETIME DEFAULT GETDATE(),
    StatusLeitura BIT DEFAULT 0 -- 0 = Não lido, 1 = Lido
);
GO

-- Tabela de Palestrantes
CREATE TABLE Palestrantes (
    Id INT IDENTITY(1,1) PRIMARY KEY,
    Nome NVARCHAR(150) NOT NULL,
    Instituicao NVARCHAR(100),
    Cargo NVARCHAR(100),
    Bio NVARCHAR(MAX), -- Texto longo para biografia
    FotoURL NVARCHAR(255), -- Caminho da imagem (ex: assets/img/speakers/foto.jpg)
    LinkLattes NVARCHAR(255),
    OrdemExibicao INT DEFAULT 0 -- Para controlar quem aparece primeiro
);
GO