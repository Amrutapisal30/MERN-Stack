
const express = require('express');
const bodyParser = require('body-parser');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));
app.set('view engine', 'ejs');

// Load books data
const booksPath = path.join(__dirname, 'books.json');
let books = JSON.parse(fs.readFileSync(booksPath, 'utf8'));

// Routes
// Home page - Display list of books
app.get('/', (req, res) => {
  res.render('index', { books });
});

// Book details page
app.get('/books/:id', (req, res) => {
  const bookId = parseInt(req.params.id);
  const book = books.find(book => book.id === bookId);
  if (!book) {
    return res.status(404).send('Book not found.');
  }
  res.render('book-details', { book });
});

// Shopping cart
let shoppingCart = [];

app.get('/cart', (req, res) => {
  res.render('cart', { cart: shoppingCart });
});

app.post('/cart/add', (req, res) => {
  const bookId = parseInt(req.body.bookId);
  const quantity = parseInt(req.body.quantity);

  const book = books.find(book => book.id === bookId);
  if (!book) {
    return res.status(404).send('Book not found.');
  }

  if (quantity > book.quantity) {
    return res.status(400).send('Not enough stock.');
  }

  const cartItem = shoppingCart.find(item => item.bookId === bookId);
  if (cartItem) {
    cartItem.quantity += quantity;
  } else {
    shoppingCart.push({
      bookId,
      title: book.title,
      price: book.price,
      quantity
    });
  }

  res.redirect('/cart');
});

app.post('/cart/remove', (req, res) => {
  const bookId = parseInt(req.body.bookId);
  shoppingCart = shoppingCart.filter(item => item.bookId !== bookId);
  res.redirect('/cart');
});

// Checkout
app.get('/checkout', (req, res) => {
  // Implement checkout logic here (e.g., clearing the cart)
  shoppingCart = [];
  res.render('checkout');
});

// Handle 404
app.use((req, res) => {
  res.status(404).send('Page not found.');
});

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
