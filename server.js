import express from 'express';
import multer from 'multer';
import path from 'path';
import { fileURLToPath } from 'url';
import { query } from './lib/db.js';
import bcrypt from 'bcryptjs';
import cors from 'cors';
import axios from 'axios';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3001;

app.use(cors({ credentials: true }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve static files from public
app.use('/schoolImages', express.static(path.join(__dirname, 'public/schoolImages')));

// Multer for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'public/schoolImages/');
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + '-' + file.originalname);
  }
});
const upload = multer({ storage });

// Middleware to check if user is logged in
const requireAuth = (req, res, next) => {
  const cookies = req.headers.cookie;
  if (!cookies) return res.status(401).json({ error: 'Unauthorized' });
  const userId = cookies.split('; ').find(row => row.startsWith('userId='));
  if (!userId) return res.status(401).json({ error: 'Unauthorized' });
  req.userId = userId.split('=')[1];
  next();
};

// Routes
app.post('/api/register', async (req, res) => {
  const { username, email, password } = req.body;
  try {
    const hashedPassword = await bcrypt.hash(password, 10);
    await query('INSERT INTO users (username, email, password) VALUES (?, ?, ?)', [username, email, hashedPassword]);
    res.json({ message: 'User registered successfully' });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

app.post('/api/login', async (req, res) => {
  const { username, password } = req.body;
  try {
    const users = await query('SELECT * FROM users WHERE username = ?', [username]);
    if (users.length === 0) return res.status(400).json({ error: 'Invalid credentials' });
    const user = users[0];
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ error: 'Invalid credentials' });
    res.json({ userId: user.id, username: user.username });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/logout', (req, res) => {
  res.json({ message: 'Logged out' });
});

app.post('/api/addSchool', requireAuth, upload.single('image'), async (req, res) => {
  const { name, address, city, state, contact, email_id } = req.body;
  const image = req.file ? req.file.filename : null;
  try {
    await query('INSERT INTO schools (name, address, city, state, contact, image, email_id) VALUES (?, ?, ?, ?, ?, ?, ?)', [name, address, city, state, contact, image, email_id]);
    res.json({ message: 'School added successfully' });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

app.get('/api/getSchools', requireAuth, async (req, res) => {
  try {
    const schools = await query('SELECT * FROM schools');
    // Map image filenames to full URL paths
    const host = req.headers.host;
    const protocol = req.protocol;
    const schoolsWithImageUrl = schools.map(school => ({
      ...school,
      image: school.image ? `${protocol}://${host}/schoolImages/${school.image}` : null,
    }));
    res.json(schoolsWithImageUrl);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/purchase-orders', async (req, res) => {
  try {
    const response = await axios.get('https://jsonplaceholder.typicode.com/posts');
    res.json(response.data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
