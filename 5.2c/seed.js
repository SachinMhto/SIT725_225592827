const mongoose = require('mongoose');
const { connectDatabase } = require('./server');
const Book = require('./models/book.model');
const books = require('./data/books.json');

async function seed() {
  await connectDatabase();
  try {
    await Book.init();
    for (const book of books) {
      await Book.updateOne({ id: book.id }, { $set: book }, {
        upsert: true,
        runValidators: true
      });
    }
    console.log(`Seeded ${books.length} books in ${mongoose.connection.name}.`);
  } finally {
    await mongoose.disconnect();
  }
}

seed().catch((error) => {
  console.error('Could not seed books:', error.message);
  process.exitCode = 1;
});
