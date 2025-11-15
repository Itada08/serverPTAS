const mongoose = require('mongoose');

const ClienteSchema = new mongoose.Schema({
  nome: { type: String, required: true },
  email: { type: String, required: false, unique: false },
  telefone: { type: String },
  cpf: { type: String },
  endereco: { type: String }
}, { timestamps: true });

module.exports = mongoose.model('Cliente', ClienteSchema);
