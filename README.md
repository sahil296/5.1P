# SIT725 Task 5.1P – Books Catalog (MVC)

A minimal read-only Books catalog built with Node.js + Express using the Week 5 MVC layout
(Route → Controller → Service), with a vanilla HTML/CSS/JS client.

## Structure

```
server.js
public/index.html
routes/books.routes.js
controllers/books.controller.js
controllers/index.js
services/books.service.js
```

## Run

```bash
npm install
npm start
```

Then open http://localhost:3000

## API

| Method | Endpoint           | Controller   |
|--------|--------------------|--------------|
| GET    | /api/books         | getAllBooks  |
| GET    | /api/books/:id     | getBookById  |

Example: http://localhost:3000/api/books/b2 — an unknown id (e.g. `/api/books/b99`) returns 404.
