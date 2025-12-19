const express = require('express');
const {
  getAllTracks,
  getTrackById,
  createTrack,
  updateTrack,
  deleteTrack,
  getMyTracks
} = require('../controllers/trackController');
const auth = require('../middleware/auth');
const upload = require('../config/multer');
const { validateTrackFields, runValidation } = require('../middleware/validators');

const router = express.Router();

router.get('/', getAllTracks);
router.get('/mine', auth, getMyTracks);
router.get('/:id', getTrackById);
router.post('/', auth, upload.single('audio'), validateTrackFields, runValidation, createTrack);
router.put('/:id', auth, updateTrack);
router.delete('/:id', auth, deleteTrack);

module.exports = router;