const express = require('express');
const app = express();
const userRoutes = require('./routes/userRoutes');

app.use(express.json()); // Global middleware to parse JSON

// Routing-level middleware attached to /users route group
app.use('/users', userRoutes);

app.listen(3000, () => {
  console.log('Server is running on http://localhost:3000');
});


//  Test It Using Postman or curl
// ✅ Correct Token:
// URL: http://localhost:3000/users/profile

// Method: GET
// Header:
// Authorization: secret12
// "You have accessed the protected profile route"
// logger is applied to all /users routes (routing-level).

// auth is applied only to /users/profile.

// validateUser is applied only to /users/register.