// index.js
const express = require('express');
const app = express();

app.use(express.json());

// Route de test
app.get('/test', (req, res) => {
  res.json({ status: 'Backend OK' });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server running on http://0.0.0.0:${PORT}`);
});

