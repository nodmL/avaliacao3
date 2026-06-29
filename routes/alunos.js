const express = require('express');
const { alunos } = require('../data/store');
const autenticar = require('../middleware/auth');

const router = express.Router();

router.use(autenticar);

router.get('/', (req, res) => {
  return res.status(200).json(alunos);
});

router.get('/medias', (req, res) => {
  const resultado = alunos.map(a => ({
    nome: a.nome,
    media: ((a.nota1 + a.nota2) / 2).toFixed(2)
  }));
  return res.status(200).json(resultado);
});

router.get('/aprovados', (req, res) => {
  const resultado = alunos.map(a => {
    const media = (a.nota1 + a.nota2) / 2;
    return {
      nome: a.nome,
      status: media >= 6 ? 'aprovado' : 'reprovado'
    };
  });
  return res.status(200).json(resultado);
});

router.get('/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const aluno = alunos.find(a => a.id === id);

  if (!aluno) {
    return res.status(404).json({ message: 'Aluno não encontrado!' });
  }

  return res.status(200).json(aluno);
});

router.post('/', (req, res) => {
  const { id, nome, ra, nota1, nota2 } = req.body;

  if (!id || !nome || !ra || nota1 === undefined || nota2 === undefined) {
    return res.status(400).json({ message: 'Campos obrigatórios: id, nome, ra, nota1, nota2' });
  }

  const jaExiste = alunos.find(a => a.id === id);
  if (jaExiste) {
    return res.status(409).json({ message: 'Aluno com esse ID já existe!' });
  }

  const novoAluno = { id, nome, ra, nota1, nota2 };
  alunos.push(novoAluno);

  return res.status(201).json(novoAluno);
});

router.put('/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const index = alunos.findIndex(a => a.id === id);

  if (index === -1) {
    return res.status(404).json({ message: 'Aluno não encontrado!' });
  }

  const { nome, ra, nota1, nota2 } = req.body;
  alunos[index] = { ...alunos[index], nome, ra, nota1, nota2 };

  return res.status(200).json(alunos[index]);
});


router.delete('/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const index = alunos.findIndex(a => a.id === id);

  if (index === -1) {
    return res.status(404).json({ message: 'Aluno não encontrado!' });
  }

  alunos.splice(index, 1);
  return res.status(200).json({ message: 'Aluno deletado com sucesso!' });
});

module.exports = router;
