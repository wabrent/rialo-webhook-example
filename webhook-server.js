// webhook-server.js
// Simple Rialo webhook example

const express = require('express');
const app = express();
const PORT = 3000;

// Чтобы можно было читать JSON из тела запроса
app.use(express.json());

// Маршрут для приёма вебхуков
app.post('/webhook', (req, res) => {
    console.log('📩 Webhook received:', req.body);
    res.status(200).send('Webhook received successfully!');
});

// Запуск сервера
app.listen(PORT, () => {
    console.log(`🚀 Webhook server is running on http://localhost:${PORT}`);
});
