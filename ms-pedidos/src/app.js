const express = require('express');
const cors = require('cors');
const db = require('./database/db');

const app = express();
app.use(cors());
app.use(express.json());

app.get('/api/pedidos/health', (req, res) => {
    res.json({ 
        status: 'Microservicio Pedidos OK',
        dbStatus: db.status() 
    });
});

const PORT = 3002; // Importante: puerto distinto a usuarios
app.listen(PORT, () => {
    console.log(`🍕 MS Pedidos corriendo en http://localhost:${PORT}`);
});