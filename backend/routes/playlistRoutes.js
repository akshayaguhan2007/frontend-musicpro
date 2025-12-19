const express = require('express');
const {
  getAllPlaylists,
  createPlaylist,
  addTrackToPlaylist,
  deletePlaylist
} = require('../controllers/playlistController');
const auth = require('../middleware/auth');

const router = express.Router();

router.get('/', auth, getAllPlaylists);
router.post('/', auth, createPlaylist);
router.put('/:id/tracks', auth, addTrackToPlaylist);
router.delete('/:id', auth, deletePlaylist);

module.exports = router;