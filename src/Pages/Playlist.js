import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

function Playlist() {
  const navigate = useNavigate();
  const [playlists, setPlaylists] = useState(() => {
    const saved = localStorage.getItem('musicpro-playlists');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('musicpro-playlists', JSON.stringify(playlists));
  }, [playlists]);
  const [showCreatePlaylist, setShowCreatePlaylist] = useState(false);
  const [newPlaylist, setNewPlaylist] = useState({ name: '', description: '' });

  return (
    <div className="page-container">
      <div className='dh'> 
        <h1 className="page-title">Your Playlists</h1>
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
          <h1 className="page-title">Playlists</h1>
          <input className="page-content-inp1" type="text" placeholder=" Search playlists"></input>
        </div>
        <button className="button1" onClick={() => setShowCreatePlaylist(true)}>+ Create Playlist</button>
      </div>
      
      {showCreatePlaylist && (
        <div className="popup-overlay">
          <div className="popup-content">
            <h2>Create New Playlist</h2>
            <input
              type="text"
              placeholder="Playlist Name"
              value={newPlaylist.name}
              onChange={(e) => setNewPlaylist({...newPlaylist, name: e.target.value})}
            />
            <input
              type="text"
              placeholder="Description (optional)"
              value={newPlaylist.description}
              onChange={(e) => setNewPlaylist({...newPlaylist, description: e.target.value})}
            />
            <div className="popup-buttons">
              <button 
                className="btn btn-save" 
                onClick={() => {
                  if (newPlaylist.name) {
                    const playlist = {
                      id: Date.now(),
                      name: newPlaylist.name,
                      description: newPlaylist.description,
                      trackCount: 0,
                      trackIds: []
                    };
                    setPlaylists([...playlists, playlist]);
                    setNewPlaylist({ name: '', description: '' });
                    setShowCreatePlaylist(false);
                  }
                }}
              >
                Create Playlist
              </button>
              <button 
                className="cancel-btn" 
                onClick={() => {
                  setNewPlaylist({ name: '', description: '' });
                  setShowCreatePlaylist(false);
                }}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
      
      <div className="playlist-grid">
        {playlists.map(playlist => (
          <div key={playlist.id} className="playlist-card" onClick={() => navigate(`/playlist/${playlist.id}`)}>
            <div className="playlist-cover">
              <img src="/playlist.png" alt="Playlist" className="playlist-image" />
              <div className="play-button">
                <span>▶</span>
              </div>
            </div>
            <div className="playlist-info">
              <h3 className="playlist-name">{playlist.name}</h3>
              <p className="playlist-tracks">{playlist.trackCount || 0} songs</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
export default Playlist;