const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/clientes.controller');

router.post('/', ctrl.createCliente);
router.get('/', ctrl.getClientes);
router.get('/:id', ctrl.getCliente);
router.put('/:id', ctrl.updateCliente);
router.delete('/:id', ctrl.deleteCliente);

module.exports = router;
