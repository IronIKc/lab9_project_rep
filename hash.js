// hash.js
const bcrypt = require('bcrypt');
const password = 'admin123'; // ← ваш пароль
const saltRounds = 10;
console.log('Хеш пароля:');
console.log(bcrypt.hashSync(password, saltRounds));