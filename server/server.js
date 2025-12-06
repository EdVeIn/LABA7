const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
const PORT = 3001;

app.use(cors());
app.use(bodyParser.json());

// Простая "база данных" в памяти
let users = [
  { id: 1, login: 'admin', password: 'admin', name: 'Администратор', email: 'admin@example.com', about: 'Я главный администратор этого сервиса', },
];
let feedbacks = [
  { id: 1, userId: 1, name: 'Админ', message: 'Первый отзыв', rating: 5 },
];

let nextUserId = 2;
let nextFeedbackId = 2;

// Аутентификация

// POST /auth/register
app.post('/auth/register', (req, res) => {
  const { login, password, name, email, about } = req.body;
  if (!login || !password) {
    return res.status(400).json({ error: 'login и password обязательны' });
  }
  const existing = users.find((u) => u.login === login);
  if (existing) {
    return res.status(400).json({ error: 'Пользователь с таким логином уже существует' });
  }
  const newUser = {
    id: nextUserId++,
    login,
    password,
    name: name || login,
    email: email || '',
    about: about || '',
  };
  users.push(newUser);
  // токен условный
  res.json({ user: { id: newUser.id, login: newUser.login, name: newUser.name, email: newUser.email, about: newUser.about }, token: 'fake-token-' + newUser.id });
});

// POST /auth/login
app.post('/auth/login', (req, res) => {
  const { login, password } = req.body;
  const user = users.find((u) => u.login === login && u.password === password);
  if (!user) {
    return res.status(401).json({ error: 'Неверный логин или пароль' });
  }
  res.json({
    user: { id: user.id, login: user.login, name: user.name, email: user.email, about: user.about || '' },
    token: 'fake-token-' + user.id,
  });
});

//  Профиль

// GET /users/:id
app.get('/users/:id', (req, res) => {
  const id = Number(req.params.id);
  const user = users.find((u) => u.id === id);
  if (!user) return res.status(404).json({ error: 'Пользователь не найден' });
  res.json({ id: user.id, login: user.login, name: user.name, email: user.email, about: user.about || '' });
});

// PUT /users/:id
app.put('/users/:id', (req, res) => {
  const id = Number(req.params.id);
  const { name, email, about } = req.body;
  const user = users.find((u) => u.id === id);
  if (!user) return res.status(404).json({ error: 'Пользователь не найден' });
  user.name = name ?? user.name;
  user.email = email ?? user.email;
  user.about = about ?? user.about;
  res.json({ id: user.id, login: user.login, name: user.name, email: user.email, about: user.about || '' });
});

// Отзывы

// GET /feedback
app.get('/feedback', (req, res) => {
  res.json(feedbacks);
});

// POST /feedback
app.post('/feedback', (req, res) => {
  const { userId, name, message, rating } = req.body;
  if (!name || !message) return res.status(400).json({ error: 'name и message обязательны' });
  const fb = {
    id: nextFeedbackId++,
    userId: userId ?? null,
    name,
    message,
    rating: rating ?? 5,
  };
  feedbacks.push(fb);
  res.status(201).json(fb);
});

// DELETE /feedback/:id
app.delete('/feedback/:id', (req, res) => {
  const id = Number(req.params.id);
  const index = feedbacks.findIndex((f) => f.id === id);
  if (index === -1) return res.status(404).json({ error: 'Отзыв не найден' });
  const deleted = feedbacks.splice(index, 1)[0];
  res.json(deleted);
});

// (опционально) PUT /feedback/:id для редактирования
app.put('/feedback/:id', (req, res) => {
  const id = Number(req.params.id);
  const { message, rating } = req.body;
  const fb = feedbacks.find((f) => f.id === id);
  if (!fb) return res.status(404).json({ error: 'Отзыв не найден' });
  fb.message = message ?? fb.message;
  fb.rating = rating ?? fb.rating;
  res.json(fb);
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});