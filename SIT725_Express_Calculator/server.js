const express = require('express');
const path = require('path');
const app = express();
const port = process.env.PORT || 3000;

app.use(express.static(path.join(__dirname, 'public')));

function addNumbers(first, second) {
  return first + second;
}

app.get('/api/hello', (req, res) => {
  res.json({ message: 'Hello from Express!' });
});

// Example: http://localhost:3000/add?num1=5&num2=3
app.get('/add', (req, res) => {
  const { num1, num2 } = req.query;
  if (typeof num1 !== 'string' || typeof num2 !== 'string' ||
      num1.trim() === '' || num2.trim() === '') {
    return res.status(400).json({ error: 'Provide num1 and num2 as numbers.' });
  }
  const first = Number(num1);
  const second = Number(num2);
  const result = addNumbers(first, second);
  if (!Number.isFinite(first) || !Number.isFinite(second) || !Number.isFinite(result)) {
    return res.status(400).json({ error: 'Enter finite numbers whose sum is finite.' });
  }
  res.json({ num1: first, num2: second, result });
});

app.listen(port, () => {
  console.log(`Calculator running at http://localhost:${port}`);
});
