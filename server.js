// Import express
const express = require('express');
const app = express();

// Middleware to parse JSON
app.use(express.json());

// Basic GET route
app.get('/', (req, res) => {
  res.send('Welcome to my simple Node.js API!');
});

// Example GET route
app.get('/hello', (req, res) => {
  res.json({ message: 'Hello, World!' });
});

// Example POST route
app.post('/greet', (req, res) => {
  const { name } = req.body;
  res.json({ message: `Hello, ${name}!` });
});

// Start the server
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`✅ Server is running on http://localhost:${PORT}`);
});
