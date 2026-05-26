const express = require('express');
const public_users = express.Router();
const jwt = require('jsonwebtoken');
let books = require('../booksdb.js');
let isValid = require('./auth_users.js').isValid;
let users = require('./auth_users.js').users;

const doesExist = (username) => {
  return users.some((user) => user.username === username);
};

// Tarea 1: Obtener la lista de todos los libros disponibles
public_users.get('/', function (req, res) {
  return res.status(200).json(books);
});

// Tarea 2: Obtener los detalles del libro por ISBN
public_users.get('/isbn/:isbn', function (req, res) {
  const isbn = req.params.isbn;
  const book = books[isbn];
  if (book) {
    return res.status(200).json(book);
  } else {
    return res.status(404).json({ message: 'No se encontró un libro con ese ISBN.' });
  }
});

// Tarea 3: Obtener todos los libros por Autor
public_users.get('/author/:author', function (req, res) {
  const author = req.params.author;
  const result = [];

  Object.keys(books).forEach((isbn) => {
    if (books[isbn].author === author) {
      result.push({ isbn, ...books[isbn] });
    }
  });

  if (result.length > 0) {
    return res.status(200).json(result);
  } else {
    return res.status(404).json({ message: 'No se encontraron libros de ese autor.' });
  }
});

// Tarea 4: Obtener todos los libros por Título
public_users.get('/title/:title', function (req, res) {
  const title = req.params.title;
  const result = [];

  Object.keys(books).forEach((isbn) => {
    if (books[isbn].title === title) {
      result.push({ isbn, ...books[isbn] });
    }
  });

  if (result.length > 0) {
    return res.status(200).json(result);
  } else {
    return res.status(404).json({ message: 'No se encontraron libros con ese título.' });
  }
});

// Tarea 5: Obtener la reseña del libro por ISBN
public_users.get('/review/:isbn', function (req, res) {
  const isbn = req.params.isbn;
  const book = books[isbn];
  if (book) {
    return res.status(200).json(book.reviews);
  } else {
    return res.status(404).json({ message: 'No se encontró un libro con ese ISBN.' });
  }
});

// Tarea 6: Registrar un nuevo usuario
public_users.post('/register', (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({ message: 'Se requiere nombre de usuario y contraseña.' });
  }

  if (doesExist(username)) {
    return res.status(409).json({ message: 'El usuario ya existe. Elige otro nombre de usuario.' });
  }

  users.push({ username, password });
  return res.status(201).json({ message: `Usuario '${username}' registrado correctamente.` });
});

// Tarea 7: Iniciar sesión como usuario registrado
public_users.post('/login', (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({ message: 'Se requiere nombre de usuario y contraseña.' });
  }

  const user = users.find((u) => u.username === username && u.password === password);

  if (!user) {
    return res.status(401).json({ message: 'Credenciales inválidas.' });
  }

  const token = jwt.sign({ data: username }, 'access', { expiresIn: '1h' });
  req.session.authorization = { accessToken: token, username };

  return res.status(200).json({ message: `Usuario '${username}' ha iniciado sesión correctamente.`, token });
});

module.exports.general = public_users;