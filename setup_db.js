const { Client } = require('pg'); 

const client = new Client({ connectionString: 'postgresql://postgres:postgres@localhost:5432/DBdev' });

const sql = `
  DROP TYPE IF EXISTS "Genero" CASCADE;
  CREATE TYPE "Genero" AS ENUM ('ACAO', 'COMEDIA', 'DRAMA', 'TERROR', 'FICCAO', 'ROMANCE', 'ANIMACAO', 'DOCUMENTARIO');
  
  CREATE TABLE IF NOT EXISTS "Cinema" (
    id SERIAL PRIMARY KEY, 
    nome TEXT NOT NULL, 
    endereco TEXT NOT NULL
  );
  
  CREATE TABLE IF NOT EXISTS "Sala" (
    id SERIAL PRIMARY KEY, 
    numero INTEGER NOT NULL, 
    capacidade INTEGER NOT NULL, 
    poltronas JSONB NOT NULL, 
    "cinemaId" INTEGER NOT NULL REFERENCES "Cinema"(id)
  );
  
  CREATE TABLE IF NOT EXISTS "Filme" (
    id SERIAL PRIMARY KEY, 
    titulo TEXT NOT NULL, 
    sinopse TEXT NOT NULL, 
    classificacao TEXT NOT NULL, 
    duracao TIMESTAMP NOT NULL, 
    elenco TEXT NOT NULL, 
    genero "Genero" NOT NULL, 
    "dataInicioExibicao" TIMESTAMP NOT NULL, 
    "dataFinalExibicao" TIMESTAMP NOT NULL, 
    "cinemaId" INTEGER NOT NULL REFERENCES "Cinema"(id)
  );
  
  CREATE TABLE IF NOT EXISTS "Sessao" (
    id SERIAL PRIMARY KEY, 
    "horarioExibicao" TIMESTAMP NOT NULL, 
    "filmeId" INTEGER NOT NULL REFERENCES "Filme"(id), 
    "salaId" INTEGER NOT NULL REFERENCES "Sala"(id), 
    "cinemaId" INTEGER NOT NULL REFERENCES "Cinema"(id)
  );
  
  CREATE TABLE IF NOT EXISTS "Pedido" (
    id SERIAL PRIMARY KEY, 
    "qtInteira" INTEGER NOT NULL, 
    "qtMeia" INTEGER NOT NULL, 
    "valorTotal" DOUBLE PRECISION NOT NULL
  );
  
  CREATE TABLE IF NOT EXISTS "Ingresso" (
    id SERIAL PRIMARY KEY, 
    "valorInteira" DOUBLE PRECISION NOT NULL, 
    "valorMeia" DOUBLE PRECISION NOT NULL, 
    "sessaoId" INTEGER NOT NULL REFERENCES "Sessao"(id), 
    "pedidoId" INTEGER REFERENCES "Pedido"(id)
  );
  
  CREATE TABLE IF NOT EXISTS "LancheCombo" (
    id SERIAL PRIMARY KEY, 
    nome TEXT NOT NULL, 
    descricao TEXT NOT NULL, 
    "valorUnitario" DOUBLE PRECISION NOT NULL, 
    "qtUnidade" INTEGER NOT NULL, 
    subtotal DOUBLE PRECISION NOT NULL, 
    "pedidoId" INTEGER REFERENCES "Pedido"(id)
  );
`;

client.connect()
  .then(() => client.query(sql))
  .then(() => {
    console.log('TABELAS CRIADAS COM SUCESSO!');
    client.end();
  })
  .catch(err => {
    console.error('ERRO AO CRIAR TABELAS:', err.message);
    client.end();
    process.exit(1);
  });
