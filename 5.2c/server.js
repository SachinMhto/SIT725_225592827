const express = require('express');
const mongoose = require('mongoose');
const path = require('node:path');
const booksRoutes = require('./routes/books.routes');

const app = express();
const PORT = process.env.PORT || 3000;
const MONGODB_URI = 'mongodb://localhost:27017/sit725Books52c';

app.use(express.static(path.join(__dirname, 'public')));
app.use('/api/books', booksRoutes);

app.use((error, req, res, next) => {
  console.error(error);
  res.status(500).json({ message: 'Could not read the catalogue.' });
});

async function connectDatabase() {
  await mongoose.connect(MONGODB_URI, { family: 4, serverSelectionTimeoutMS: 5000 });
}

async function startServer() {
  await connectDatabase();
  app.listen(PORT, () => console.log(`Books catalogue running at http://localhost:${PORT}`));
}

if (require.main === module) {
  startServer().catch((error) => {
    console.error('Could not start the catalogue:', error.message);
    process.exitCode = 1;
  });
}

module.exports = { connectDatabase };
