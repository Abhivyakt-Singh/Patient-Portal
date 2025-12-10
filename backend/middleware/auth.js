// Simple token-based auth middleware for development
module.exports = function (req, res, next) {
  const header = req.headers['authorization'];
  const tokenFromHeader = header && header.split(' ')[1];
  const token = tokenFromHeader || req.headers['x-api-key'];
  const expected = process.env.SIMPLE_API_TOKEN || 'devtoken';
  if (token === expected) return next();
  return res.status(401).json({ error: 'Unauthorized' });
};
