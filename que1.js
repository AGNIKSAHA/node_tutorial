const express = require('express');
const app = express();

// Use JSON parsing middleware
app.use(express.json());

app.post('/json', (req, res) => {
  console.log('Received JSON data:', req.body);
  res.send({ message: 'JSON data received', data: req.body });
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
