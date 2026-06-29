const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { usuarios } = require('../data/store');

const router = express.Router();
const JWT_SECRET = process.env.JWT_SECRET || 'minha_chave_secreta_jwt_2024';

// POST /register - cria usuário no sistema
router.post('/register', async (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({ message: 'Username e password são obrigatórios!' });
  }

  const jaExiste = usuarios.find(u => u.username === username);
  if (jaExiste) {
    return res.status(409).json({ message: 'Usuário já existe!' });
  }

  const senhaHash = await bcrypt.hash(password, 10);
  usuarios.push({ username, password: senhaHash });

  return res.status(201).json({ message: 'Usuário criado com sucesso!' });
});

router.post('/login', async (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({ message: 'Username e password são obrigatórios!' });
  }

  const usuario = usuarios.find(u => u.username === username);
  if (!usuario) {
    return res.status(401).json({ message: 'Usuário não encontrado!' });
  }

  const senhaValida = await bcrypt.compare(password, usuario.password);
  if (!senhaValida) {
    return res.status(401).json({ message: 'Senha incorreta!' });
  }

  const token = jwt.sign({ username }, JWT_SECRET, { expiresIn: '1h' });
  return res.status(200).json({ token });
});

module.exports = router;
