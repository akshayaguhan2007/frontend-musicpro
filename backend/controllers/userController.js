const User = require('../middleware/models/User');

exports.getUserProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user.id)
      .populate('favorites')
      .populate('playlists')
      .select('-password');
    res.json(user);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.addToFavorites = async (req, res) => {
  try {
    const { trackId } = req.body;
    const user = await User.findById(req.user.id);
    
    if (!user.favorites.includes(trackId)) {
      user.favorites.push(trackId);
      await user.save();
    }
    
    res.json({ message: 'Track added to favorites' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.removeFromFavorites = async (req, res) => {
  try {
    const { trackId } = req.params;
    const user = await User.findById(req.user.id);
    
    user.favorites = user.favorites.filter(id => id.toString() !== trackId);
    await user.save();
    
    res.json({ message: 'Track removed from favorites' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};