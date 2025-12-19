const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');

const app = express();
app.use(cors());
app.use(express.json());

// Test endpoint
app.get('/api/test', (req, res) => {
  res.json({ message: 'Server is running!' });
});

// MongoDB connection
const MONGODB_URI = "mongodb://localhost:27017/musicpro_db";

mongoose.connect(MONGODB_URI)
  .then(() => console.log("Successfully connected to MongoDB Compass"))
  .catch((err) => console.error("Connection error:", err));

// Track Schema
const trackSchema = new mongoose.Schema({
  title: String,
  artist: String,
  duration: String,
  audioUrl: String,
  dateAdded: String
});

const Track = mongoose.model('Track', trackSchema);

// User Schema
const userSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  name: String,
  createdAt: { type: Date, default: Date.now }
});

const User = mongoose.model('User', userSchema);

// Playlist Schema
const playlistSchema = new mongoose.Schema({
  name: String,
  description: String,
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  trackIds: [String],
  trackCount: Number
});

const Playlist = mongoose.model('Playlist', playlistSchema);

// API Routes
app.get('/api/tracks', async (req, res) => {
  try {
    const tracks = await Track.find();
    res.json(tracks);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/tracks', async (req, res) => {
  try {
    const track = new Track(req.body);
    await track.save();
    res.json(track);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.put('/api/tracks/:id', async (req, res) => {
  try {
    const track = await Track.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(track);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.delete('/api/tracks/:id', async (req, res) => {
  try {
    await Track.findByIdAndDelete(req.params.id);
    res.json({ message: 'Track deleted' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Auth Routes
app.post('/api/register', async (req, res) => {
  try {
    const { email, password, name } = req.body;
    console.log('Register attempt:', { email, name });
    
    if (!email || !password || !name) {
      return res.status(400).json({ error: 'All fields required' });
    }
    
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ error: 'User already exists' });
    }
    
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = new User({ email, password: hashedPassword, name });
    await user.save();
    const token = jwt.sign({ userId: user._id }, 'secret');
    res.json({ token, user: { id: user._id, email, name } });
  } catch (error) {
    console.error('Register error:', error);
    res.status(400).json({ error: error.message });
  }
});

app.post('/api/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user || !await bcrypt.compare(password, user.password)) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }
    const token = jwt.sign({ userId: user._id }, 'secret');
    res.json({ token, user: { id: user._id, email: user.email, name: user.name } });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});