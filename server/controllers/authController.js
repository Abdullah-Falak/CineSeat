const bcrypt = require('bcryptjs');
const store = require('../data/store');
const { signToken } = require('../middleware/auth');

const ROLES = ['user', 'member', 'student'];

function validEmail(email) {
  return typeof email === 'string' && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

exports.register = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;
    if (!name || name.trim().length < 2) {
      return res.status(400).json({ status: 'fail', message: 'Please enter your name' });
    }
    if (!validEmail(email)) {
      return res.status(400).json({ status: 'fail', message: 'Please provide a valid email' });
    }
    if (!password || password.length < 6) {
      return res.status(400).json({ status: 'fail', message: 'Password must be at least 6 characters' });
    }

    const data = store.get();
    const existing = data.users.find((user) => user.email === email.toLowerCase());
    if (existing) {
      return res.status(400).json({ status: 'fail', message: 'An account with that email already exists' });
    }

    const safeRole = ROLES.includes(role) ? role : 'user';
    const user = {
      id: store.uid('usr'),
      name: name.trim(),
      email: email.toLowerCase(),
      password: await bcrypt.hash(password, 10),
      role: safeRole,
      isStudentVerified: safeRole === 'student',
    };
    data.users.push(user);
    store.save();

    return res.status(201).json({
      status: 'success',
      token: signToken(user.id),
      data: { user: store.publicUser(user) },
    });
  } catch (err) {
    return res.status(400).json({ status: 'fail', message: err.message });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ status: 'fail', message: 'Provide email and password' });
    }

    const user = store.get().users.find((item) => item.email === String(email).toLowerCase());
    const matches = user ? await bcrypt.compare(password, user.password) : false;
    if (!user || !matches) {
      return res.status(401).json({ status: 'fail', message: 'Incorrect email or password' });
    }

    return res.status(200).json({
      status: 'success',
      token: signToken(user.id),
      data: { user: store.publicUser(user) },
    });
  } catch (err) {
    return res.status(400).json({ status: 'fail', message: err.message });
  }
};

exports.me = (req, res) => {
  res.status(200).json({ status: 'success', data: { user: store.publicUser(req.user) } });
};
