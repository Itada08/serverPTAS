const Funcionario = require('../models/Funcionario');

exports.createFuncionario = async (req, res, next) => {
  try {
    const f = await Funcionario.create(req.body);
    res.status(201).json(f);
  } catch (err) { next(err); }
};

exports.getFuncionarios = async (req, res, next) => {
  try {
    const funcs = await Funcionario.find();
    res.json(funcs);
  } catch (err) { next(err); }
};

exports.getFuncionario = async (req, res, next) => {
  try {
    const f = await Funcionario.findById(req.params.id);
    if (!f) return res.status(404).json({ message: 'Funcionário não encontrado' });
    res.json(f);
  } catch (err) { next(err); }
};

exports.updateFuncionario = async (req, res, next) => {
  try {
    const f = await Funcionario.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!f) return res.status(404).json({ message: 'Funcionário não encontrado' });
    res.json(f);
  } catch (err) { next(err); }
};

exports.deleteFuncionario = async (req, res, next) => {
  try {
    const f = await Funcionario.findByIdAndDelete(req.params.id);
    if (!f) return res.status(404).json({ message: 'Funcionário não encontrado' });
    res.json({ message: 'Funcionário removido' });
  } catch (err) { next(err); }
};
