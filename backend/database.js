
const { DatabaseSync } = require('node:sqlite');
const path = require('path');

// Cria ou abre o banco de dados
const db = new DatabaseSync(
  path.join(__dirname, 'meurole.db')
);

// Cria a tabela de lugares
db.exec(`
  CREATE TABLE IF NOT EXISTS lugares (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nome TEXT NOT NULL,
    descricao TEXT,
    categoria TEXT NOT NULL,
    foto TEXT,
    latitude REAL,
    longitude REAL,
    temperatura REAL,
    data TEXT NOT NULL
  );
`);

console.log('Banco de dados conectado e tabela pronta!');

module.exports = db;
