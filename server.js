const express = require('express');
const path = require('path');

const PORT = process.env.PORT || 3001;

// 1) App + middleware
const app = express();
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// 2) Routes
const booksRoute = require('./routes/books.routes');
app.use('/api/books', booksRoute);

// 3) Basic error handler (controllers call next(err))
app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(500).json({ statusCode: 500, message: 'Internal server error' });
});

// 4) Start
app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});
