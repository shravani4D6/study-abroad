import express from 'express';
import cors from 'cors';
import fs from 'fs';
import path from 'path';

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

const DATA_FILE = path.resolve(process.cwd(), 'server', 'feedbacks.json');

app.post('/api/feedback', (req, res) => {
  const payload = req.body || {};
  const entry = { ...payload };
  let arr = [];
  try {
    if (fs.existsSync(DATA_FILE)) {
      const raw = fs.readFileSync(DATA_FILE, 'utf8');
      arr = JSON.parse(raw || '[]');
    }
  } catch (err) {
    console.error('read error', err);
  }

  arr.push(entry);
  try {
    fs.writeFileSync(DATA_FILE, JSON.stringify(arr, null, 2), 'utf8');
  } catch (err) {
    console.error('write error', err);
    return res.status(500).json({ ok: false });
  }

  res.json({ ok: true });
});

app.get('/api/feedback', (req, res) => {
  try {
    if (fs.existsSync(DATA_FILE)) {
      const raw = fs.readFileSync(DATA_FILE, 'utf8');
      return res.json(JSON.parse(raw || '[]'));
    }
    return res.json([]);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ ok: false });
  }
});

app.listen(PORT, () => {
  console.log(`Feedback server running on http://localhost:${PORT}`);
});
