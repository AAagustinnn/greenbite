const express = require('express');
const axios = require('axios'); // Para hablar con otros microservicios
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// Ruta que consulta al microservicio de usuarios
app.get('/api/users-status', async (req, res) => {
    try {
        // El BFF llama al MS de Usuarios
        const response = await axios.get('http://localhost:3001/api/usuarios/health');
        res.json({
            message: "BFF conectado con éxito",
            microservice_data: response.data
        });
    } catch (error) {
        res.status(500).json({ error: "No se pudo contactar al microservicio" });
    }
});

const PORT = 4000;
app.listen(PORT, () => {
    console.log(`🌐 BFF corriendo en http://localhost:${PORT}`);
});
// Ruta para consultar Pedidos
app.get('/api/pedidos-status', async (req, res) => {
    try {
        const response = await axios.get('http://localhost:3002/api/pedidos/health');
        res.json({
            message: "BFF conectado a Pedidos con éxito",
            microservice_data: response.data
        });
    } catch (error) {
        res.status(500).json({ error: "No se pudo contactar al MS Pedidos" });
    }
});