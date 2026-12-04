-- Script de criação das tabelas (SQLite)
-- "IF NOT EXISTS" permite rodar o script várias vezes sem erro.
 
-- Funcionários que usam o sistema (perfil = tipo de acesso)
CREATE TABLE IF NOT EXISTS usuarios (
  id         INTEGER PRIMARY KEY AUTOINCREMENT,
  nome       TEXT NOT NULL,
  email      TEXT NOT NULL UNIQUE,
  senha_hash TEXT NOT NULL,
  tipo       TEXT NOT NULL CHECK (tipo IN ('gerente', 'atendente'))
);
 
CREATE TABLE IF NOT EXISTS sessoes (
  token      TEXT PRIMARY KEY,
  usuario_id INTEGER NOT NULL REFERENCES usuarios(id) ON DELETE CASCADE,
  expira_em  TEXT NOT NULL
);
 
CREATE TABLE IF NOT EXISTS produtos (
  id        INTEGER PRIMARY KEY AUTOINCREMENT,
  nome      TEXT NOT NULL UNIQUE,
  categoria TEXT NOT NULL CHECK (categoria IN ('Café', 'Flores', 'Presentes')),
  preco     REAL NOT NULL CHECK (preco >= 0),
  estoque   INTEGER NOT NULL DEFAULT 0 CHECK (estoque >= 0)
);
 
-- Toda entrada e saída de estoque fica registrada
CREATE TABLE IF NOT EXISTS movimentacoes (
  id         INTEGER PRIMARY KEY AUTOINCREMENT,
  produto_id INTEGER NOT NULL REFERENCES produtos(id),
  tipo       TEXT NOT NULL CHECK (tipo IN ('entrada', 'saida')),
  quantidade INTEGER NOT NULL CHECK (quantidade > 0),
  motivo     TEXT NOT NULL,
  usuario_id INTEGER REFERENCES usuarios(id) ON DELETE SET NULL,
  data       TEXT NOT NULL DEFAULT (datetime('now', 'localtime'))
);
 
CREATE TABLE IF NOT EXISTS pedidos (
  id           INTEGER PRIMARY KEY AUTOINCREMENT,
  cliente_nome TEXT NOT NULL,
  observacao   TEXT,
  status       TEXT NOT NULL DEFAULT 'Aberto' CHECK (status IN ('Aberto', 'Entregue', 'Cancelado')),
  total        REAL NOT NULL,
  usuario_id   INTEGER REFERENCES usuarios(id) ON DELETE SET NULL,
  criado_em    TEXT NOT NULL DEFAULT (datetime('now', 'localtime'))
);
 
CREATE TABLE IF NOT EXISTS itens_pedido (
  pedido_id      INTEGER NOT NULL REFERENCES pedidos(id) ON DELETE CASCADE,
  produto_id     INTEGER NOT NULL REFERENCES produtos(id),
  quantidade     INTEGER NOT NULL CHECK (quantidade > 0),
  preco_unitario REAL NOT NULL,
  PRIMARY KEY (pedido_id, produto_id)
);
 
-- Auditoria: quem fez o quê e quando (o nome é copiado para não se perder se o usuário for excluído)
CREATE TABLE IF NOT EXISTS auditoria (
  id           INTEGER PRIMARY KEY AUTOINCREMENT,
  usuario_nome TEXT NOT NULL,
  acao         TEXT NOT NULL,
  detalhes     TEXT NOT NULL,
  data         TEXT NOT NULL DEFAULT (datetime('now', 'localtime'))
);