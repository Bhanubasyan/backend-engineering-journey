const express = require('express');
const mongoose = require('mongoose');
const app = express();
app.use(express.json({ limit: '16kb' }));
const Student = mongoose.model('Student', new mongoose.Schema({
  name: { type: String, required: true, trim: true, maxlength: 100 },
  age: { type: Number, required: true, min: 0, max: 150, validate: Number.isInteger }
}));
app.post('/students', async (req, res) => {
  const { name, age } = req.body || {};
  if (typeof name !== 'string' || !name.trim() || name.trim().length > 100 || !Number.isInteger(age) || age < 0 || age > 150) return res.status(400).json({ message: 'Valid name and age required' });
  res.status(201).json(await Student.create({ name, age }));
});
app.get('/students', async (req, res) => res.json(await Student.find().limit(100)));
app.use((err, req, res, next) => {
  if (err.type === 'entity.parse.failed' || err.name === 'ValidationError') return res.status(400).json({ message: 'Invalid input' });
  if (err.type === 'entity.too.large') return res.status(413).json({ message: 'Request too large' });
  res.status(500).json({ message: 'Internal server error' });
});
async function start() {
  if (!process.env.MONGO_URL) throw new Error('Set MONGO_URL in your local .env');
  const port = Number(process.env.PORT || 3000);
  if (!Number.isInteger(port) || port < 1 || port > 65535) throw new Error('Invalid PORT');
  await mongoose.connect(process.env.MONGO_URL);
  app.listen(port, '127.0.0.1', () => console.log('Database example: http://127.0.0.1:' + port));
}
if (require.main === module) start().catch(() => { console.error('Database startup failed. Check configuration.'); process.exitCode = 1; });
