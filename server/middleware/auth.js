const jwt = require('jsonwebtoken');
const store = require('../data/store');

function secret() {
  return process.env.JWT_SECRET || 'cineseat-dev-secret';
}

function signToken(id) {
  return jwt.sign({ id }, secret(), { expiresIn: '30d' });
}

function protect(req, res, next) {
  const header = req.headers.authorization || '';
  const token = header.startsWith('Bearer ') ? header.slice(7) : null;
  if (!token) {
    return res.status(401).json({ status: 'fail', message: 'Please log in to continue' });
  }

  try {
    const decoded = jwt.verify(token, secret());
    const user = store.get().users.find((item) => item.id === decoded.id);
    if (!user) {
      return res.status(401).json({ status: 'fail', message: 'Please log in to continue' });
    }
    req.user = user;
    return next();
  } catch (err) {
    return res.status(401).json({ status: 'fail', message: 'Your session has expired. Please log in again' });
  }
}

function adminOnly(req, res, next) {
  if (req.user?.role !== 'admin') {
    return res.status(403).json({ status: 'fail', message: 'Admin access is required' });
  }
  return next();
}

module.exports = { signToken, protect, adminOnly };
