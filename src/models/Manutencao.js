const mongoose = require('mongoose');

const ManutencaoSchema = new mongoose.Schema({
  cliente: { type: mongoose.Schema.Types.ObjectId, ref: 'Cliente', required: true },
  funcionario: { type: mongoose.Schema.Types.ObjectId, ref: 'Funcionario', required: false },
  descricao: { type: String, required: true },
  status: { type: String, enum: ['diagnostico','orcamento','em_reparo','concluida','entregue','cancelada'], default: 'diagnostico' },
  dataEntrada: { type: Date, default: Date.now },
  dataSaida: { type: Date },
  custo: { type: Number, default: 0 },
  pecas: [{ nome: String, valor: Number, quantidade: { type: Number, default: 1 } }],
  observacoes: { type: String }
}, { timestamps: true });

module.exports = mongoose.model('Manutencao', ManutencaoSchema);
