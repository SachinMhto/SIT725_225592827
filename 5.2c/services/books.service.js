const Book = require('../models/book.model');

function serializeBook(book) {
  return { ...book, price: book.price.toString() };
}

async function getAllBooks() {
  const books = await Book.find().sort({ id: 1 }).select('-_id').lean();
  return books.map(serializeBook);
}

async function getBookById(id) {
  const book = await Book.findOne({ id }).select('-_id').lean();
  return book ? serializeBook(book) : null;
}

module.exports = { getAllBooks, getBookById };
