const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/funcionarios.controller');

router.post('/', ctrl.createFuncionario);
router.get('/', ctrl.getFuncionarios);
router.get('/:id', ctrl.getFuncionario);
router.put('/:id', ctrl.updateFuncionario);
router.delete('/:id', ctrl.deleteFuncionario);

module.exports = router;
