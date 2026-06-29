const express = require('express');
const authRoutes = require('./routes/auth');
const alunosRoutes = require('./routes/alunos');

const app = express();
app.use(express.json());

app.use('/', authRoutes);
app.use('/alunos', alunosRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});
