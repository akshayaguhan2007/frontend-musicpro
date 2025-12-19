import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

function Favorite() {
  const navigate = useNavigate();
  const [favoriteTracks, setFavoriteTracks] = useState([]);
  const [currentPlaying, setCurrentPlaying] = useState(null);

  useEffect(() => {
  const loadFavorites = () => {
    const tracks = JSON.parse(localStorage.getItem('musicpro-tracks') || '[]');
    const favoriteIds = JSON.parse(localStorage.getItem('musicpro-favorites') || '[]');
    const favorites = tracks.filter(track => favoriteIds.includes(track._id));
    setFavoriteTracks(favorites);
  };

    loadFavorites();
    // Listen for storage changes
    window.addEventListener('storage', loadFavorites);
    return () => window.removeEventListener('storage', loadFavorites);
  }, []);

  const handlePlayPause = (track) => {
    if (currentPlaying?.id === track.id) {
      setCurrentPlaying(null);
    } else {
      setCurrentPlaying(track);
    }
  };

  const removeFavorite = (trackId) => {
    const favoriteIds = JSON.parse(localStorage.getItem('musicpro-favorites') || '[]');
    const updatedFavorites = favoriteIds.filter(id => id !== trackId);
    localStorage.setItem('musicpro-favorites', JSON.stringify(updatedFavorites));
    setFavoriteTracks(prev => prev.filter(track => track.id !== trackId));
  };
  
  return (
    <div className="page-container">
      <div className='dh'> 
        <h1 className="page-title">Your Favorite Songs</h1>
      </div>
      <div className="trackbtn-container">
        <div className="trackbtn">
          <div className="page-content3">
            <div className="page-nav" onClick={() => navigate('/')}>
              <img 
                src="/dashboard.png"
                alt="Dashboard"
                className="nav-img"
              />
            </div>
            <div className="page-nav" onClick={() => navigate('/tracks')}>
              <img 
                src="/music-track.png"
                alt="Track"
                className="nav-img"
              />
            </div>
            <div className="page-nav" onClick={() => navigate('/playlist')}>
              <img 
                src="/playlist.png"
                alt="Playlist"
                className="nav-img"
              />
            </div>
            <div className="page-nav" onClick={() => navigate('/favorite')}>
              <img 
                src="/favorite.png"
                alt="Favorite"
                className="nav-img"
              />
            </div>
          </div>
        </div>
        <div className='dh'> 
          <h1 className="page-title">Favorites</h1>
          <input className="page-content-inp1" type="text" placeholder=" Search favorites"></input>
        </div>
      </div>
      
      <ol className="page-content list-view transparent">
        {favoriteTracks.length === 0 ? (
          <div className="empty-state">
            <h3>No favorite songs yet</h3>
            <p>Songs you like will appear here</p>
          </div>
        ) : (
          favoriteTracks.map(track => (
            <li key={track.id} className="page-content1">
              <div className="track-item-container">
                <div className="track-info">
                  <button 
                    className="play-btn" 
                    onClick={() => handlePlayPause(track)}
                  >
                    {currentPlaying?.id === track.id ? '⏸️' : '▶️'}
                  </button>
                  <div className="track-text">
                    <span className="track-title">{track.title}</span>
                    <span className="track-details">{track.artist} • {track.duration}</span>
                  </div>
                  {currentPlaying?.id === track.id && track.audioUrl && (
                    <audio 
                      controls 
                      autoPlay 
                      onEnded={() => setCurrentPlaying(null)}
                      className="audio-player"
                    >
                      <source src={track.audioUrl} type="audio/mpeg" />
                    </audio>
                  )}
                </div>
                <div className="track-actions-container">
                  <button className="favorite-btn" onClick={() => removeFavorite(track._id)}>
                    <img src="/favorite.png" alt="Remove from Favorites" className="favorite-icon favorited" />
                  </button>
                </div>
              </div>
            </li>
          ))
        )}
      </ol>
    </div>
  );
}
export default Favorite;
