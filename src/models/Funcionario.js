const mongoose = require('mongoose');

const FuncionarioSchema = new mongoose.Schema({
  nome: { type: String, required: true },
  cargo: { type: String },
  setor: { type: String },
  salario: { type: Number }
}, { timestamps: true });

module.exports = mongoose.model('Funcionario', FuncionarioSchema);
