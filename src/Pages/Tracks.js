import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';

function Tracks() {
  const navigate = useNavigate();
  const [tracks, setTracks] = useState(() => {
    const saved = localStorage.getItem('musicpro-tracks');
    return saved ? JSON.parse(saved) : [];
  });
  const [editingId, setEditingId] = useState(null);
  const [editTitle, setEditTitle] = useState('');
  const [showMenu, setShowMenu] = useState(null);
  const [favorites, setFavorites] = useState(() => {
    const saved = localStorage.getItem('musicpro-favorites');
    return saved ? new Set(JSON.parse(saved)) : new Set();
  });
  const [showAddTrack, setShowAddTrack] = useState(false);
  const [newTrack, setNewTrack] = useState({ title: '', artist: '', duration: '' });
  const [audioFile, setAudioFile] = useState(null);
  const [currentPlaying, setCurrentPlaying] = useState(null);
  const audioRefs = useRef({});

  // Save to localStorage whenever tracks or favorites change
  useEffect(() => {
    localStorage.setItem('musicpro-tracks', JSON.stringify(tracks));
  }, [tracks]);

  useEffect(() => {
    localStorage.setItem('musicpro-favorites', JSON.stringify([...favorites]));
  }, [favorites]);

  useEffect(() => {
    const fetchTracks = async () => {
      try {
        const response = await fetch('http://localhost:5000/api/tracks', {
          headers: {
            'Authorization': `Bearer ${localStorage.getItem('token')}`
          }
        });
        if (response.ok) {
          const backendTracks = await response.json();
          // Set backend tracks with correct audio URLs
          const updatedTracks = backendTracks.map(backendTrack => ({
            ...backendTrack,
            audioUrl: backendTrack.audioUrl ? `http://localhost:5001${backendTrack.audioUrl}` : null
          }));
          setTracks(updatedTracks);
        }
      } catch (error) {
        console.error('Error fetching tracks:', error);
      }
    };

    fetchTracks();
  }, []);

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



  const handleSave = async (id) => {
    try {
      const response = await fetch(`http://localhost:5001/api/tracks/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
        body: JSON.stringify({ title: editTitle })
      });

      if (response.ok) {
        const updatedTracks = tracks.map(track =>
          track._id === id ? { ...track, title: editTitle } : track
        );
        setTracks(updatedTracks);

        // Also update localStorage
        localStorage.setItem('musicpro-tracks', JSON.stringify(updatedTracks));
      }
    } catch (error) {
      console.error('Error updating track:', error);
    }

    setEditingId(null);
    setEditTitle('');
  };

  const handleDelete = async (id) => {
    try {
      const response = await fetch(`http://localhost:5000/api/tracks/${id}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        }
      });

      if (response.ok) {
        const updatedTracks = tracks.filter(track => track._id !== id);
        setTracks(updatedTracks);

        // Also update localStorage
        localStorage.setItem('musicpro-tracks', JSON.stringify(updatedTracks));
      }
    } catch (error) {
      console.error('Error deleting track:', error);
    }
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

  const handleAddTrack = () => {
    setShowAddTrack(true);
  };

  const handleSaveNewTrack = async () => {
    if (newTrack.title && newTrack.artist && audioFile) {
      try {
        // First upload the audio file
        const formData = new FormData();
        formData.append('audio', audioFile);

        const uploadResponse = await fetch('http://localhost:5001/api/upload/audio', {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${localStorage.getItem('token')}`
          },
          body: formData
        });

        if (!uploadResponse.ok) {
          throw new Error('Failed to upload audio file');
        }

        const uploadData = await uploadResponse.json();

        // Then create the track with the uploaded audio URL
        const track = {
          ...newTrack,
          audioUrl: uploadData.audioUrl,
          dateAdded: new Date().toLocaleDateString()
        };

        const response = await fetch('http://localhost:5001/api/tracks', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${localStorage.getItem('token')}`
          },
          body: JSON.stringify(track)
        });

        if (response.ok) {
          const savedTrack = await response.json();
          const updatedTracks = [...tracks, { ...savedTrack, audioUrl: `http://localhost:5001${savedTrack.audioUrl}` }];
          setTracks(updatedTracks);
          localStorage.setItem('musicpro-tracks', JSON.stringify(updatedTracks));
        } else {
          throw new Error('Failed to save track');
        }
      } catch (error) {
        console.error('Error saving track:', error);
        alert('Error saving track: ' + error.message);
      }

      setNewTrack({ title: '', artist: '', duration: '' });
      setAudioFile(null);
      setShowAddTrack(false);
    }
  };

  const handleCancelNewTrack = () => {
    setNewTrack({ title: '', artist: '', duration: '' });
    setAudioFile(null);
    setShowAddTrack(false);
  };

  const handlePlayPause = (track) => {
    const audioElement = audioRefs.current[track._id];
    if (audioElement) {
      if (currentPlaying?._id === track._id) {
        audioElement.pause();
        setCurrentPlaying(null);
      } else {
        // Pause any currently playing audio
        Object.values(audioRefs.current).forEach(audio => {
          if (audio && !audio.paused) {
            audio.pause();
          }
        });
        audioElement.play().catch(error => {
          console.error('Error playing audio:', error);
        });
        setCurrentPlaying(track);
      }
    }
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
      <button className="button1" onClick={handleAddTrack} style={{marginTop: '10px', marginBottom: '10px'}}>+ Track</button>
      
      </div>
      
      {showAddTrack && (
        <div className="popup-overlay">
          <div className="popup-content">
            <h2>Add New Track</h2>
            <input
              type="text"
              placeholder="Track Title"
              value={newTrack.title}
              onChange={(e) => setNewTrack({...newTrack, title: e.target.value})}
            />
            <input
              type="text"
              placeholder="Artist"
              value={newTrack.artist}
              onChange={(e) => setNewTrack({...newTrack, artist: e.target.value})}
            />
            <input
              type="text"
              placeholder="Duration (e.g., 3:45)"
              value={newTrack.duration}
              onChange={(e) => setNewTrack({...newTrack, duration: e.target.value})}
            />
            <div className="file-input">
              <label>Audio File:</label>
              <input
                type="file"
                accept="audio/*"
                onChange={(e) => setAudioFile(e.target.files[0])}
              />
            </div>
            <div className="popup-buttons">
              <button className="btn btn-save" onClick={handleSaveNewTrack}>Add Track</button>
              <button className="cancel-btn" onClick={handleCancelNewTrack}>Cancel</button>
            </div>
          </div>
        </div>
      )}
      
      <ol className="page-content list-view transparent">
        {tracks.map(track => (
          <li key={track._id} className="page-content1">
            {editingId === track._id ? (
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
                  <button
                    className="play-btn"
                    onClick={() => handlePlayPause(track)}
                  >
                    {currentPlaying?._id === track._id ? '⏸️' : '▶️'}
                  </button>
                  <div className="track-text">
                    <span className="track-title">{track.title}</span>
                    <span className="track-details">{track.artist} • {track.duration}</span>
                  </div>
                  {track.audioUrl && (
                    <audio
                      controls
                      className="audio-player"
                      ref={(el) => audioRefs.current[track._id] = el}
                    >
                      <source src={track.audioUrl} type="audio/mpeg" />
                    </audio>
                  )}
                </div>
                <div className="track-actions-container">
                  <button className="favorite-btn" onClick={() => toggleFavorite(track._id)}>
                    <img
                      src="/favorite.png"
                      alt="Add to Favorites"
                      className={`favorite-icon ${favorites.has(track._id) ? 'favorited' : ''}`}
                    />
                  </button>
                  <button className="delete-btn" onClick={() => handleDelete(track._id)}>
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