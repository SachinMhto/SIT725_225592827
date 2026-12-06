const booksService = require('../services/books.service');

async function getAllBooks(req, res, next) {
  try {
    res.json(await booksService.getAllBooks());
  } catch (error) {
    next(error);
  }
}

async function getBookById(req, res, next) {
  try {
    const book = await booksService.getBookById(req.params.id);
    if (!book) {
      return res.status(404).json({ message: 'Book not found' });
    }
    return res.json(book);
  } catch (error) {
    next(error);
  }
}

module.exports = { getAllBooks, getBookById };
