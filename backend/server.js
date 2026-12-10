
const express = require('express');
const cors = require('cors');
const db = require('./database');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

// Testar se o servidor está funcionando
app.get('/', (req, res) => {
  res.json({ mensagem: 'API Meu Rolê funcionando!' });
});

// Cadastrar um lugar
app.post('/lugares', (req, res) => {
  const {
    nome,
    descricao,
    categoria,
    foto,
    latitude,
    longitude,
    temperatura,
  } = req.body;

  if (!nome || !categoria) {
    return res.status(400).json({
      erro: 'Nome e categoria são obrigatórios.',
    });
  }

  const data = new Date().toISOString();

  const resultado = db.prepare(`
    INSERT INTO lugares
    (nome, descricao, categoria, foto, latitude, longitude, temperatura, data)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `).run(
    nome,
    descricao || '',
    categoria,
    foto || null,
    latitude ?? null,
    longitude ?? null,
    temperatura ?? null,
    data
  );

  const lugar = db.prepare(
    'SELECT * FROM lugares WHERE id = ?'
  ).get(Number(resultado.lastInsertRowid));

  res.status(201).json(lugar);
});

// Listar todos os lugares ou filtrar por categoria
app.get('/lugares', (req, res) => {
  const { categoria } = req.query;

  let lugares;

  if (categoria) {
    lugares = db.prepare(
      'SELECT * FROM lugares WHERE categoria = ? ORDER BY id DESC'
    ).all(categoria);
  } else {
    lugares = db.prepare(
      'SELECT * FROM lugares ORDER BY id DESC'
    ).all();
  }

  res.json(lugares);
});

// Buscar um lugar pelo ID
app.get('/lugares/:id', (req, res) => {
  const lugar = db.prepare(
    'SELECT * FROM lugares WHERE id = ?'
  ).get(Number(req.params.id));

  if (!lugar) {
    return res.status(404).json({ erro: 'Lugar não encontrado.' });
  }

  res.json(lugar);
});

// Atualizar um lugar
app.put('/lugares/:id', (req, res) => {
  const id = Number(req.params.id);

  const existente = db.prepare(
    'SELECT * FROM lugares WHERE id = ?'
  ).get(id);

  if (!existente) {
    return res.status(404).json({ erro: 'Lugar não encontrado.' });
  }

  const {
    nome,
    descricao,
    categoria,
    foto,
    latitude,
    longitude,
    temperatura,
  } = req.body;

  db.prepare(`
    UPDATE lugares
    SET nome = ?, descricao = ?, categoria = ?, foto = ?,
        latitude = ?, longitude = ?, temperatura = ?
    WHERE id = ?
  `).run(
    nome ?? existente.nome,
    descricao ?? existente.descricao,
    categoria ?? existente.categoria,
    foto ?? existente.foto,
    latitude ?? existente.latitude,
    longitude ?? existente.longitude,
    temperatura ?? existente.temperatura,
    id
  );

  const atualizado = db.prepare(
    'SELECT * FROM lugares WHERE id = ?'
  ).get(id);

  res.json(atualizado);
});

// Excluir um lugar
app.delete('/lugares/:id', (req, res) => {
  const id = Number(req.params.id);

  const existente = db.prepare(
    'SELECT * FROM lugares WHERE id = ?'
  ).get(id);

  if (!existente) {
    return res.status(404).json({
      erro: 'Lugar não encontrado.',
    });
  }

  db.prepare(
    'DELETE FROM lugares WHERE id = ?'
  ).run(id);

  res.json({
    mensagem: 'Lugar excluído com sucesso!',
  });
});

// Iniciar o servidor
app.listen(PORT, '0.0.0.0', () => {
  console.log(`API Meu Rolê rodando na porta ${PORT}`);
});
