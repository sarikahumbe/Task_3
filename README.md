# Task 3: Books REST API

A Node.js and Express API for managing books in memory. Each book has an `id`, `title`, and `author`. Data resets when the server stops.

## Run the server

Install Node.js if needed. Open a terminal in this folder and run:

```bash
npm install
npm start
```

The API runs at `http://localhost:3000`. Stop it with `Ctrl+C`.

## Endpoints

| Method | Path | Purpose |
| --- | --- | --- |
| GET | `/books` | List all books |
| GET | `/books/:id` | Get one book by ID |
| POST | `/books` | Add a book |
| PUT | `/books/:id` | Update a book |
| DELETE | `/books/:id` | Delete a book |

For POST and PUT, choose **Body → raw → JSON** in Postman and send a body such as:

```json
{
  "title": "The Little Prince",
  "author": "Antoine de Saint-Exupéry"
}
```

For example, use `http://localhost:3000/books/1` to get, update, or delete the book whose ID is `1`.
