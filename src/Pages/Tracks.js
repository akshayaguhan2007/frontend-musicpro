import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import musicData from '../data/musicData.json';

function Tracks() {
  const navigate = useNavigate();
  const [tracks, setTracks] = useState(musicData.tracks);
  const [editingId, setEditingId] = useState(null);
  const [editTitle, setEditTitle] = useState('');
  const [showMenu, setShowMenu] = useState(null);
  const [favorites, setFavorites] = useState(new Set());

  useEffect(() => {
    const handleClickOutside = () => {
      setShowMenu(null);
    };
    
    if (showMenu) {
      document.addEventListener('click', handleClickOutside);
    }
    
    return () => {
      document.removeEventListener('click', handleClickOutside);
    };
  }, [showMenu]);

  const handleEdit = (track) => {
    setEditingId(track.id);
    setEditTitle(track.title);
    setShowMenu(null);
  };

  const handleSave = (id) => {
    setTracks(tracks.map(track => 
      track.id === id ? { ...track, title: editTitle } : track
    ));
    setEditingId(null);
    setEditTitle('');
  };

  const handleDelete = (id) => {
    setTracks(tracks.filter(track => track.id !== id));
    setShowMenu(null);
  };

  const handleCancel = () => {
    setEditingId(null);
    setEditTitle('');
  };

  const toggleFavorite = (trackId) => {
    setFavorites(prev => {
      const newFavorites = new Set(prev);
      if (newFavorites.has(trackId)) {
        newFavorites.delete(trackId);
      } else {
        newFavorites.add(trackId);
      }
      return newFavorites;
    });
  };
  return (
    <div className="page-container">
      <div className='dh'> 
      <h1 className="page-title">Enjoy Your Songs..</h1>
      </div>
    <div className="trackbtn-container">
     <div className="trackbtn">
        <div className="page-content3">
          <div className="page-nav" onClick={() => navigate('/')}><img 
          src="/dashboard.png"
          alt="Dashboard"
          className="nav-img"
        /></div>
      <div className="page-nav" onClick={() => navigate('/tracks')}><img 
          src="/music-track.png"
          alt="Track"
          className="nav-img"
        /></div>
      <div className="page-nav" onClick={() => navigate('/playlist')}><img 
          src="/playlist.png"
          alt="Playlist"
          className="nav-img"
        /></div>
      <div className="page-nav" onClick={() => navigate('/favorite')}><img 
          src="/favorite.png"
          alt="Favorite"
          className="nav-img"
        /></div>
       </div>
     </div>
      <div className='dh'> 
        
      <h1 className="page-title">Tracks</h1>
       <input className="page-content-inp1" type="text" placeholder=" Search"></input>
      </div>
      <button className="button1">+ Track</button>
      
      </div>
      <ol className="page-content list-view transparent">
        {tracks.map(track => (
          <li key={track.id} className="page-content1">
            {editingId === track.id ? (
              <div className="track-edit-container">
                <div className="track-info-edit">
                  <input 
                    type="text" 
                    value={editTitle} 
                    onChange={(e) => setEditTitle(e.target.value)}
                    className="track-edit-input"
                  />
                  <span className="track-details"> - {track.artist} - {track.duration}</span>
                </div>
                <div className="track-actions">
                  <button onClick={() => handleSave(track.id)} className="btn btn-save">✓ Save</button>
                  <button onClick={handleCancel} className="btn btn-cancel">✕ Cancel</button>
                </div>
              </div>
            ) : (
              <div className="track-item-container">
                <div className="track-info">
                  <span className="track-title">{track.title}</span>
                  <span className="track-details">{track.artist} • {track.duration}</span>
                </div>
                <div className="track-actions-container">
                  <button className="favorite-btn" onClick={() => toggleFavorite(track.id)}>
                    <img 
                      src="/favorite.png" 
                      alt="Add to Favorites" 
                      className={`favorite-icon ${favorites.has(track.id) ? 'favorited' : ''}`} 
                    />
                  </button>
                  <button className="delete-btn" onClick={() => handleDelete(track.id)}>
                    <img src="/Delete.png" alt="Delete" className="delete-icon" />
                  </button>
                </div>
              </div>
            )}
          </li>
        ))}
      </ol>
    </div>
  );
}
export default Tracks;
