require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./src/config/db');
const clientesRoutes = require('./src/routes/clientes.routes');
const funcionariosRoutes = require('./src/routes/funcionarios.routes');
const manutencoesRoutes = require('./src/routes/manutencoes.routes');
const errorHandler = require('./src/middlewares/errorHandler');

const app = express();
app.use(cors());
app.use(express.json());

connectDB();

app.use('/api/clientes', clientesRoutes);
app.use('/api/funcionarios', funcionariosRoutes);
app.use('/api/manutencoes', manutencoesRoutes);

// middleware de erro
app.use(errorHandler);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
