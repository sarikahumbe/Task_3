const express = require('express');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// In-memory sample data; it resets whenever the server restarts.
let books = [
  { id: 1, title: 'The Hobbit', author: 'J. R. R. Tolkien' },
  { id: 2, title: 'Pride and Prejudice', author: 'Jane Austen' },
];
let nextId = 3;

function validateBook(body) {
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return 'Request body must be a JSON object.';
  }
  if (typeof body.title !== 'string' || !body.title.trim()) {
    return 'A non-empty title is required.';
  }
  if (typeof body.author !== 'string' || !body.author.trim()) {
    return 'A non-empty author is required.';
  }
  return null;
}

app.get('/', (req, res) => {
  res.json({ message: 'Books REST API', endpoint: '/books' });
});

// GET /books — return every book.
app.get('/books', (req, res) => {
  res.json(books);
});

// GET /books/:id — return one book.
app.get('/books/:id', (req, res) => {
  const book = books.find((item) => item.id === Number(req.params.id));
  if (!book) return res.status(404).json({ error: 'Book not found.' });
  res.json(book);
});

// POST /books — add a book with title and author in the JSON body.
app.post('/books', (req, res) => {
  const error = validateBook(req.body);
  if (error) return res.status(400).json({ error });

  const book = {
    id: nextId++,
    title: req.body.title.trim(),
    author: req.body.author.trim(),
  };
  books.push(book);
  res.status(201).json(book);
});

// PUT /books/:id — update a book's title and author.
app.put('/books/:id', (req, res) => {
  const book = books.find((item) => item.id === Number(req.params.id));
  if (!book) return res.status(404).json({ error: 'Book not found.' });

  const error = validateBook(req.body);
  if (error) return res.status(400).json({ error });

  book.title = req.body.title.trim();
  book.author = req.body.author.trim();
  res.json(book);
});

// DELETE /books/:id — remove a book.
app.delete('/books/:id', (req, res) => {
  const bookIndex = books.findIndex((item) => item.id === Number(req.params.id));
  if (bookIndex === -1) return res.status(404).json({ error: 'Book not found.' });

  books.splice(bookIndex, 1);
  res.status(204).send();
});

// Respond with a helpful message when request JSON is malformed.
app.use((err, req, res, next) => {
  if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
    return res.status(400).json({ error: 'Request body contains invalid JSON.' });
  }
  next(err);
});

app.use((req, res) => {
  res.status(404).json({ error: 'Route not found.' });
});

app.listen(PORT, () => {
  console.log(`Books API is running at http://localhost:${PORT}`);
});
