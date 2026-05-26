const axios = require('axios');

const BASE_URL = 'http://localhost:5000';

// ─────────────────────────────────────────────
// Tarea 10: Obtener todos los libros
// Usando función de devolución de llamada asíncrona (async callback)
// ─────────────────────────────────────────────
const getAllBooks = async (callback) => {
  try {
    const response = await axios.get(`${BASE_URL}/`);
    callback(null, response.data);
  } catch (error) {
    callback(error, null);
  }
};

getAllBooks((err, data) => {
  if (err) {
    console.error('Tarea 10 - Error al obtener libros:', err.message);
  } else {
    console.log('Tarea 10 - Todos los libros:');
    console.log(JSON.stringify(data, null, 2));
  }
});

// ─────────────────────────────────────────────
// Tarea 11: Buscar por ISBN
// Usando Promises
// ─────────────────────────────────────────────
const getBookByISBN = (isbn) => {
  return new Promise((resolve, reject) => {
    axios
      .get(`${BASE_URL}/isbn/${isbn}`)
      .then((response) => resolve(response.data))
      .catch((error) => reject(error));
  });
};

getBookByISBN(1)
  .then((data) => {
    console.log('\nTarea 11 - Libro por ISBN 1:');
    console.log(JSON.stringify(data, null, 2));
  })
  .catch((err) => {
    console.error('Tarea 11 - Error:', err.message);
  });

// ─────────────────────────────────────────────
// Tarea 12: Búsqueda por Autor
// Usando async/await con Axios
// ─────────────────────────────────────────────
const getBooksByAuthor = async (author) => {
  try {
    const response = await axios.get(`${BASE_URL}/author/${encodeURIComponent(author)}`);
    console.log(`\nTarea 12 - Libros del autor '${author}':`);
    console.log(JSON.stringify(response.data, null, 2));
  } catch (error) {
    console.error('Tarea 12 - Error:', error.message);
  }
};

getBooksByAuthor('Chinua Achebe');

// ─────────────────────────────────────────────
// Tarea 13: Búsqueda por Título
// Usando async/await con Axios
// ─────────────────────────────────────────────
const getBooksByTitle = async (title) => {
  try {
    const response = await axios.get(`${BASE_URL}/title/${encodeURIComponent(title)}`);
    console.log(`\nTarea 13 - Libros con título '${title}':`);
    console.log(JSON.stringify(response.data, null, 2));
  } catch (error) {
    console.error('Tarea 13 - Error:', error.message);
  }
};

getBooksByTitle('Things Fall Apart');