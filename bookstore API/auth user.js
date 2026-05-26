const express = require('express');
const authenticated = express.Router();
const jwt = require('jsonwebtoken');
let books = require('../booksdb.js');

let users = [];

const isValid = (username) => {
  return users.some((user) => user.username === username);
};

const authenticatedUser = (username, password) => {
  return users.some((user) => user.username === username && user.password === password);
};

// Middleware: verificar JWT antes de las rutas protegidas
authenticated.use((req, res, next) => {
  if (req.session.authorization) {
    const token = req.session.authorization.accessToken;
    jwt.verify(token, 'access', (err, user) => {
      if (!err) {
        req.user = user;
        next();
      } else {
        return res.status(403).json({ message: 'El usuario no está autenticado.' });
      }
    });
  } else {
    return res.status(403).json({ message: 'El usuario no ha iniciado sesión.' });
  }
});

// Tarea 8: Añadir o modificar la reseña de un libro
authenticated.put('/auth/review/:isbn', (req, res) => {
  const isbn = req.params.isbn;
  const review = req.query.review;
  const username = req.session.authorization.username;

  if (!books[isbn]) {
    return res.status(404).json({ message: 'No se encontró un libro con ese ISBN.' });
  }

  if (!review) {
    return res.status(400).json({ message: 'Se requiere el parámetro "review" en la query.' });
  }

  books[isbn].reviews[username] = review;
  return res.status(200).json({
    message: `Reseña del usuario '${username}' para el libro ISBN ${isbn} añadida/modificada correctamente.`,
    reviews: books[isbn].reviews,
  });
});

// Tarea 9: Eliminar la reseña de un libro añadida por ese usuario
authenticated.delete('/auth/review/:isbn', (req, res) => {
  const isbn = req.params.isbn;
  const username = req.session.authorization.username;

  if (!books[isbn]) {
    return res.status(404).json({ message: 'No se encontró un libro con ese ISBN.' });
  }

  if (!books[isbn].reviews[username]) {
    return res.status(404).json({ message: `No existe una reseña del usuario '${username}' para este libro.` });
  }

  delete books[isbn].reviews[username];
  return res.status(200).json({
    message: `Reseña del usuario '${username}' eliminada correctamente.`,
    reviews: books[isbn].reviews,
  });
});

module.exports.authenticated = authenticated;
module.exports.isValid = isValid;
module.exports.users = users;