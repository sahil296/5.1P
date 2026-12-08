// Import the service
const booksService = require('../services/books.service');

// Controller uses the service to get data
exports.getAllBooks = (_req, res, next) => {
  try {
    const items = booksService.getAllBooks();
    res.status(200).json({
      statusCode: 200,
      data: items,
      message: 'Books retrieved using service'
    });
  } catch (err) {
    next(err);
  }
};

exports.getBookById = (req, res, next) => {
  try {
    const { id } = req.params;
    const book = booksService.getBookById(id);
    if (!book) {
      return res.status(404).json({
        statusCode: 404,
        message: `Book with id '${id}' not found`
      });
    }
    res.status(200).json({
      statusCode: 200,
      data: book,
      message: 'Book retrieved using service'
    });
  } catch (err) {
    next(err);
  }
};
