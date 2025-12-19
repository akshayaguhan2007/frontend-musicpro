const express = require('express');
const upload = require('../config/multer');
const auth = require('../middleware/auth');

const router = express.Router();
const Track = require('../models/Track');

const { validateTrackFields, runValidation } = require('../middleware/validators');

router.post('/audio', auth, upload.single('audio'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'No audio file uploaded' });
    }

    const audioUrl = `/uploads/audio/${req.file.filename}`;

    // If client provided metadata (title/artist/duration), validate and create Track in DB
    if (req.body.title || req.body.artist || req.body.duration) {
      const title = req.body.title;
      const artist = req.body.artist;
      const durationRaw = req.body.duration;
      // run express-validator checks by delegating to the same validation chain
      // NOTE: We can't call the middleware directly here, so perform the same checks
      if (!title || !artist || !durationRaw) {
        return res.status(400).json({ message: 'Missing required metadata: title, artist, duration' });
      }

      const duration = Number(durationRaw);
      if (Number.isNaN(duration) || duration <= 0) {
        return res.status(400).json({ message: 'Invalid duration; must be a positive number (seconds)' });
      }

      const trackData = {
        title,
        artist,
        album: req.body.album,
        genre: req.body.genre,
        duration,
        fileUrl: audioUrl,
        coverArt: req.body.coverArt,
        uploadedBy: req.user.id,
        isPublic: req.body.isPublic !== undefined ? req.body.isPublic : true,
        tags: req.body.tags || []
      };

      const track = await Track.create(trackData);
      return res.status(201).json({ message: 'Uploaded and saved', track });
    }

    res.json({
      message: 'Audio file uploaded successfully',
      audioUrl: audioUrl,
      filename: req.file.filename
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;