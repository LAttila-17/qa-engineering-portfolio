const express = require('express');
const cors = require('cors');
const { v4: uuidv4 } = require('uuid');
const path = require('path');

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

const PORT = 3001;

// In-memory DB
const users = [
  { id: 1, name: 'Test User', username: 'testlll', email: 'testlll@example.com', password: '123' }
];

let posts = [
  { id: '1', userId: 1, title: 'First Post', content: 'Hello World', createdAt: new Date() }
];

let tokens = new Map();

// --- LOGIN ---
app.post('/login', (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({ error: 'Username and password required' });
  }

  const user = users.find(
    u => u.username === username && u.password === password
  );

  if (!user) {
    return res.status(401).json({ error: 'Invalid credentials' });
  }

  const token = `token-${uuidv4()}`;
  tokens.set(token, { userId: user.id, createdAt: new Date() });

  res.json({ token });
});

// --- AUTH ---
const authenticate = (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Unauthorized' });
  }

  const token = authHeader.split(' ')[1];

  if (!tokens.has(token)) {
    return res.status(401).json({ error: 'Invalid token' });
  }

  next();
};

// --- HEALTH CHECK (the page itself is served at /) ---
app.get('/health', (req, res) => {
  res.status(200).send('OK');
});

// --- USERS ---
app.get('/users', authenticate, (req, res) => {
  // Never send passwords back
  res.json(users.map(({ password, ...user }) => user));
});

// --- POSTS ---
app.get('/posts', authenticate, (req, res) => {
  res.json(posts);
});

app.post('/posts', authenticate, (req, res) => {
  const { title, content } = req.body;

  if (!title || !content) {
    return res.status(400).json({ error: 'Title and content are required' });
  }

  const newPost = {
    id: uuidv4(),
    userId: 1,
    title,
    content,
    createdAt: new Date()
  };

  posts.push(newPost);

  res.status(201).json(newPost);
});

app.put('/posts/:id', authenticate, (req, res) => {
  const id = req.params.id;

  const post = posts.find(p => p.id === id);

  if (!post) {
    return res.status(404).json({ error: 'Post not found' });
  }

  const { title, content } = req.body;

  if (title !== undefined) post.title = title;
  if (content !== undefined) post.content = content;

  res.json(post);
});

app.delete('/posts/:id', authenticate, (req, res) => {
  const id = req.params.id;
  const index = posts.findIndex(p => p.id === id);

  if (index === -1) {
    return res.status(404).json({ error: 'Post not found' });
  }

  posts.splice(index, 1);

  res.status(204).send();
});

// --- RESET (test helper: seed data back, all tokens cleared) ---
app.post('/reset', (req, res) => {
  posts = [
    { id: '1', userId: 1, title: 'First Post', content: 'Hello World', createdAt: new Date() }
  ];

  tokens.clear();

  res.status(200).json({ message: 'Reset done' });
});
app.listen(PORT, '0.0.0.0', () => {
  console.log(`✅ API running: http://localhost:${PORT}`);
});