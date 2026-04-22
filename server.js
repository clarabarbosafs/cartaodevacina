const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const Vacina = require('./models/Vacina');

const app = express();

// --- CONFIGURAÇÕES ---
app.use(express.json());
app.use(cors());
// IMPORTANTE: Esta linha faz o seu site (index.html) aparecer no navegador
app.use(express.static('public'));

// --- CONEXÃO COM O MONGODB ---
// Usando o link longo para evitar bloqueios de rede/Wi-Fi
const mongoURI = 'mongodb://clarabfs:Clarabfs@cluster0-shard-00-00.c4l5s1i.mongodb.net:27017,cluster0-shard-00-01.c4l5s1i.mongodb.net:27017,cluster0-shard-00-02.c4l5s1i.mongodb.net:27017/cartao-vacina?ssl=true&replicaSet=atlas-m98z6m-shard-0&authSource=admin&retryWrites=true&w=majority';

mongoose.connect(mongoURI)
  .then(() => console.log("✅ Conectado ao MongoDB com sucesso!"))
  .catch(err => {
    console.error("❌ Erro ao conectar no banco:");
    console.error(err.message);
  });

// --- ROTAS DA API ---

// Buscar todas as vacinas salvas
app.get('/vacinas', async (req, res) => {
  try {
    const vacinas = await Vacina.find();
    res.json(vacinas);
  } catch (error) {
    res.status(500).json({ mensagem: "Erro ao buscar dados", erro: error.message });
  }
});

// Salvar uma nova vacina
app.post('/vacinas', async (req, res) => {
  try {
    const novaVacina = new Vacina(req.body);
    await novaVacina.save();
    res.status(201).json(novaVacina);
  } catch (error) {
    res.status(400).json({ mensagem: "Erro ao salvar", erro: error.message });
  }
});

// Porta do servidor
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`🚀 Servidor rodando em http://localhost:${PORT}`);
});