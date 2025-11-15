const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/manutencoes.controller');

router.post('/', ctrl.createManutencao);
router.get('/', ctrl.getManutencoes);
router.get('/:id', ctrl.getManutencao);
router.put('/:id', ctrl.updateManutencao);
router.delete('/:id', ctrl.deleteManutencao);

module.exports = router;
