const jwt = require('jsonwebtoken');

const JWT_SECRET = process.env.JWT_SECRET || 'minha_chave_secreta_jwt_2024';

function autenticar(req, res, next) {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1]; // Bearer TOKEN

  if (!token) {
    return res.status(401).json({ message: 'Token não fornecido!' });
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.usuario = decoded;
    next();
  } catch (err) {
    return res.status(403).json({ message: 'Token inválido!' });
  }
}

module.exports = autenticar;
