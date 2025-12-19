const Track = require('../models/Track');

exports.getMyTracks = async (req, res) => {
  try {
    const tracks = await Track.find({ uploadedBy: req.user.id }).populate('uploadedBy', 'username');
    res.json(tracks);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getAllTracks = async (req, res) => {
  try {
    // Return only public tracks
    const tracks = await Track.find({ isPublic: true }).populate('uploadedBy', 'username');
    res.json(tracks);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getTrackById = async (req, res) => {
  try {
    const track = await Track.findById(req.params.id).populate('uploadedBy', 'username');
    if (!track) {
      return res.status(404).json({ message: 'Track not found' });
    }
    res.json(track);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.createTrack = async (req, res) => {
  try {
    // Validate required fields
    const title = req.body.title;
    const artist = req.body.artist;
    const durationRaw = req.body.duration;
    const fileUrl = req.body.fileUrl || req.body.audioUrl || (req.file ? `/uploads/audio/${req.file.filename}` : null);

    if (!title || !artist || !durationRaw) {
      return res.status(400).json({ message: 'Missing required fields: title, artist, duration' });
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
      fileUrl,
      coverArt: req.body.coverArt,
      uploadedBy: req.user.id,
      isPublic: req.body.isPublic !== undefined ? req.body.isPublic : true,
      tags: req.body.tags || []
    };

    const track = await Track.create(trackData);
    res.status(201).json(track);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.updateTrack = async (req, res) => {
  try {
    const track = await Track.findById(req.params.id);
    if (!track) return res.status(404).json({ message: 'Track not found' });
    if (track.uploadedBy.toString() !== req.user.id) return res.status(403).json({ message: 'Forbidden' });

    Object.assign(track, req.body);
    await track.save();
    res.json(track);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.deleteTrack = async (req, res) => {
  try {
    const track = await Track.findById(req.params.id);
    if (!track) return res.status(404).json({ message: 'Track not found' });
    if (track.uploadedBy.toString() !== req.user.id) return res.status(403).json({ message: 'Forbidden' });

    await track.remove();
    res.json({ message: 'Track deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};