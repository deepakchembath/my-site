require('dotenv').config();
const express = require('express');
const path = require('path');

const app = express();

app.use(express.json());
app.use(express.static(__dirname));

// API routes — each file in api/ exports an async (req, res) handler
app.post('/api/chat', require('./api/chat'));
app.post('/api/generate-proposal', require('./api/generate-proposal'));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`\n  Deepak Advisory — dev server\n  http://localhost:${PORT}\n`);
});
