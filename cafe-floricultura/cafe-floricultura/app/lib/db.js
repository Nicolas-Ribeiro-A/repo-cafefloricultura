import Database from "better-sqlite3";
import fs from "node:fs";
import path from "node:path";
 
// Caminho do arquivo do banco, lido do .env (com um valor padrão)
const caminho = process.env.DATABASE_PATH || "data/cafe-floricultura.db";
 
// Garante que a pasta "data" exista antes de criar o arquivo
fs.mkdirSync(path.dirname(caminho), { recursive: true });
 
const db = new Database(caminho);
 
// O SQLite só respeita as chaves estrangeiras com esta opção ligada
db.pragma("foreign_keys = ON");
 
// Cria as tabelas (se ainda não existirem) a partir do script DDL
const schema = fs.readFileSync(path.join(process.cwd(), "db", "schema.sql"), "utf-8");
db.exec(schema);
 
export default db;

