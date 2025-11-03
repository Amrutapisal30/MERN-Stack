const express = require('express');
const app = express(); // This is your main app
const router = express.Router(); // This is your router instance

// Router-level middleware
router.use((req, res, next) => {
  console.log("Middleware called");
  console.log("Time:", Date.now());
  next();
});

// Define routes on the router
router.get('/home', (req, res) => {
  res.send("This is home page");
});

router.get('/about', (req, res) => {
  res.send("This is about page");
});

router.get('/contact', (req, res) => {
  res.send("This is contact page");
});

// Mount the router on the app
app.use('/', router);

// Start the server using the app instance
app.listen(5003, () => {
  console.log("Server listening on port 5003...");
});
