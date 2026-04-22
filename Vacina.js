const mongoose = require('mongoose');

const VacinaSchema = new mongoose.Schema({
  nomeCrianca: { type: String, required: true },
  nomeVacina: { type: String, required: true },
  dataAplicacao: { type: Date, default: Date.now },
  dose: { type: String, required: true },
  proximaDose: { type: Date }
});

module.exports = mongoose.model('Vacina', VacinaSchema);