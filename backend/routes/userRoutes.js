const express = require('express');
const {
  getUserProfile,
  addToFavorites,
  removeFromFavorites
} = require('../controllers/userController');
const auth = require('../middleware/auth');

const router = express.Router();

router.get('/profile', auth, getUserProfile);
router.post('/favorites', auth, addToFavorites);
router.delete('/favorites/:trackId', auth, removeFromFavorites);

module.exports = router;