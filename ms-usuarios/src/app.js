const express = require('express');
const cors = require('cors');
const db = require('./database/db'); // Importamos tu Singleton

const app = express();
app.use(cors());
app.use(express.json());

// Endpoint de prueba (Healthcheck)
app.get('/api/usuarios/health', (req, res) => {
    res.json({ 
        status: 'Microservicio Usuarios OK',
        dbStatus: db.status() 
    });
});

const PORT = 3001;
app.listen(PORT, () => {
    console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
    console.log(`✅ Estado DB: ${db.status()}`);
});