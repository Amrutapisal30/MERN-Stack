// Dummy authentication middleware
const auth = (req, res, next) => {
  const token = req.headers.authorization;
  if (token === 'secret123') {
    next(); // Proceed to route handler
  } else {
    res.status(401).json({ error: 'Unauthorized' });
  }
};

module.exports = auth;