const fs = require('fs');
const path = require('path');
const bcrypt = require('bcryptjs');
const { SEED_VERSION, buildSeed } = require('./catalog');

const DB_PATH = path.join(__dirname, 'db.json');
let data = null;

function fresh() {
  const seed = buildSeed();
  seed.users.forEach((user) => {
    user.password = bcrypt.hashSync(user.password, 10);
  });
  return seed;
}

function persist() {
  fs.writeFileSync(DB_PATH, JSON.stringify(data));
}

function load() {
  if (data) return data;
  if (!fs.existsSync(DB_PATH)) {
    data = fresh();
    persist();
    return data;
  }

  data = JSON.parse(fs.readFileSync(DB_PATH, 'utf8'));
  if (data.version !== SEED_VERSION) {
    data = fresh();
    persist();
  }
  return data;
}

function reset() {
  data = fresh();
  persist();
  return data;
}

function get() {
  return load();
}

function save() {
  if (!data) load();
  persist();
}

function uid(prefix) {
  return `${prefix}_${Date.now().toString(36)}${Math.random().toString(36).slice(2, 7)}`;
}

function publicUser(user) {
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
    isStudentVerified: Boolean(user.isStudentVerified),
  };
}

module.exports = { load, reset, get, save, uid, publicUser, DB_PATH };
