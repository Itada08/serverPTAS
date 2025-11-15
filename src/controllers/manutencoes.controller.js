const Manutencao = require('../models/Manutencao');
const Cliente = require('../models/Cliente');

exports.createManutencao = async (req, res, next) => {
  try {
    const { cliente } = req.body;
    // valida cliente
    const c = await Cliente.findById(cliente);
    if (!c) return res.status(400).json({ message: 'Cliente inválido' });

    const m = await Manutencao.create(req.body);
    res.status(201).json(m);
  } catch (err) { next(err); }
};

exports.getManutencoes = async (req, res, next) => {
  try {
    const manutencoes = await Manutencao.find()
      .populate('cliente', 'nome telefone email')
      .populate('funcionario', 'nome cargo');
    res.json(manutencoes);
  } catch (err) { next(err); }
};

exports.getManutencao = async (req, res, next) => {
  try {
    const m = await Manutencao.findById(req.params.id)
      .populate('cliente', 'nome telefone email')
      .populate('funcionario', 'nome cargo');
    if (!m) return res.status(404).json({ message: 'Manutenção não encontrada' });
    res.json(m);
  } catch (err) { next(err); }
};

exports.updateManutencao = async (req, res, next) => {
  try {
    const updates = req.body;
    // se atualizar cliente, validar
    if (updates.cliente) {
      const c = await Cliente.findById(updates.cliente);
      if (!c) return res.status(400).json({ message: 'Cliente inválido' });
    }
    const m = await Manutencao.findByIdAndUpdate(req.params.id, updates, { new: true })
      .populate('cliente', 'nome telefone email')
      .populate('funcionario', 'nome cargo');
    if (!m) return res.status(404).json({ message: 'Manutenção não encontrada' });
    res.json(m);
  } catch (err) { next(err); }
};

exports.deleteManutencao = async (req, res, next) => {
  try {
    const m = await Manutencao.findByIdAndDelete(req.params.id);
    if (!m) return res.status(404).json({ message: 'Manutenção não encontrada' });
    res.json({ message: 'Manutenção removida' });
  } catch (err) { next(err); }
};
