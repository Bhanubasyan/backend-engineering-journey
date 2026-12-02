const express = require('express');
function createApp() {
  const app = express();
  app.use(express.json({ limit: '16kb' }));
  let users = [{ id: 1, name: 'Alice' }, { id: 2, name: 'Bob' }];
  let nextId = 3;
  const nameOf = body => typeof body?.name === 'string' ? body.name.trim() : '';
  app.get('/users', (req, res) => res.json(users));
  app.get('/users/:id', (req, res) => {
    const user = users.find(u => u.id === Number(req.params.id));
    return user ? res.json(user) : res.status(404).json({ message: 'User not found' });
  });
  app.post('/users', (req, res) => {
    const name = nameOf(req.body);
    if (!name || name.length > 100) return res.status(400).json({ message: 'Name must contain 1–100 characters' });
    const user = { id: nextId++, name };
    users.push(user);
    res.status(201).json(user);
  });
  app.patch('/users/:id', (req, res) => {
    const user = users.find(u => u.id === Number(req.params.id));
    if (!user) return res.status(404).json({ message: 'User not found' });
    const name = nameOf(req.body);
    if (!name || name.length > 100) return res.status(400).json({ message: 'Name must contain 1–100 characters' });
    user.name = name;
    res.json(user);
  });
  app.delete('/users/:id', (req, res) => {
    const id = Number(req.params.id);
    if (!users.some(u => u.id === id)) return res.status(404).json({ message: 'User not found' });
    users = users.filter(u => u.id !== id);
    res.status(204).end();
  });
  app.use((err, req, res, next) => {
    if (err.type === 'entity.parse.failed') return res.status(400).json({ message: 'Invalid JSON' });
    if (err.type === 'entity.too.large') return res.status(413).json({ message: 'Request too large' });
    res.status(500).json({ message: 'Internal server error' });
  });
  return app;
}
if (require.main === module) createApp().listen(3000, '127.0.0.1');
module.exports = { createApp };
