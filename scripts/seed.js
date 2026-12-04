// Popula o banco com dados de exemplo.
// Uso: npm run db:seed
const Database = require("better-sqlite3");
const bcrypt = require("bcryptjs");
const fs = require("node:fs");
const path = require("node:path");
 
const caminho = process.env.DATABASE_PATH || "data/cafe-floricultura.db";
fs.mkdirSync(path.dirname(caminho), { recursive: true });
 
const db = new Database(caminho);
db.pragma("foreign_keys = ON");
db.exec(fs.readFileSync(path.join(__dirname, "..", "db", "schema.sql"), "utf-8"));
 
// Apaga os dados antigos (na ordem certa por causa das chaves estrangeiras)
db.exec(`
  DELETE FROM auditoria; DELETE FROM itens_pedido; DELETE FROM pedidos;
  DELETE FROM movimentacoes; DELETE FROM produtos; DELETE FROM sessoes; DELETE FROM usuarios;
  DELETE FROM sqlite_sequence;
`);
 
const inserirUsuario = db.prepare("INSERT INTO usuarios (nome, email, senha_hash, tipo) VALUES (?, ?, ?, ?)");
inserirUsuario.run("Júlia (gerente)", "julia@cafeflor.com", bcrypt.hashSync("julia123", 10), "gerente");
inserirUsuario.run("Nicolas (atendente)", "nicolas@cafeflor.com", bcrypt.hashSync("nicolas123", 10), "atendente");
 
const inserirProduto = db.prepare("INSERT INTO produtos (nome, categoria, preco, estoque) VALUES (?, ?, ?, ?)");
inserirProduto.run("Café coado", "Café", 7, 40);
inserirProduto.run("Bolo de cenoura (fatia)", "Café", 9.5, 12);
inserirProduto.run("Buquê de rosas", "Flores", 89.9, 4);
inserirProduto.run("Vaso de orquídea", "Flores", 120, 2);
inserirProduto.run("Cartão de presente", "Presentes", 12, 30);
 
// Estoque inicial registrado como entrada
const entrada = db.prepare(
  "INSERT INTO movimentacoes (produto_id, tipo, quantidade, motivo, usuario_id) VALUES (?, 'entrada', ?, 'Estoque inicial', 1)"
);
[[1, 40], [2, 12], [3, 5], [4, 2], [5, 30]].forEach(([produto, qtd]) => entrada.run(produto, qtd));
 
// Um pedido aberto: 1 buquê (o estoque de buquês já está descontado: 5 - 1 = 4)
db.prepare("INSERT INTO pedidos (cliente_nome, observacao, total, usuario_id) VALUES (?, ?, ?, 2)").run(
  "Isadora", "Entregar às 15h", 89.9
);
db.prepare("INSERT INTO itens_pedido (pedido_id, produto_id, quantidade, preco_unitario) VALUES (1, 3, 1, 89.9)").run();
db.prepare(
  "INSERT INTO movimentacoes (produto_id, tipo, quantidade, motivo, usuario_id) VALUES (3, 'saida', 1, 'Pedido #1', 2)"
).run();
db.prepare("INSERT INTO auditoria (usuario_nome, acao, detalhes) VALUES (?, ?, ?)").run(
  "Nicolas (atendente)", "Pedido registrado", "Pedido #1 para Isadora: R$ 89,90"
);
 
console.log("Banco populado com dados de exemplo em", caminho);
