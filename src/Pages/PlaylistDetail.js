import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

function PlaylistDetail() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [playlist, setPlaylist] = useState(null);
  const [playlistTracks, setPlaylistTracks] = useState([]);
  const [allTracks, setAllTracks] = useState([]);
  const [showAddTracks, setShowAddTracks] = useState(false);
  const [currentPlaying, setCurrentPlaying] = useState(null);

  useEffect(() => {
    // Load playlist and tracks
    const playlists = JSON.parse(localStorage.getItem('musicpro-playlists') || '[]');
    const tracks = JSON.parse(localStorage.getItem('musicpro-tracks') || '[]');
    
    const currentPlaylist = playlists.find(p => p.id === parseInt(id));
    setPlaylist(currentPlaylist);
    setAllTracks(tracks);
    
    if (currentPlaylist && currentPlaylist.trackIds) {
      const tracksInPlaylist = tracks.filter(track => currentPlaylist.trackIds.includes(track.id));
      setPlaylistTracks(tracksInPlaylist);
    }
  }, [id]);

  const handlePlayPause = (track) => {
    if (currentPlaying?.id === track.id) {
      setCurrentPlaying(null);
    } else {
      setCurrentPlaying(track);
    }
  };

  const addTrackToPlaylist = (trackId) => {
    const playlists = JSON.parse(localStorage.getItem('musicpro-playlists') || '[]');
    const updatedPlaylists = playlists.map(p => {
      if (p.id === parseInt(id)) {
        const trackIds = p.trackIds || [];
        if (!trackIds.includes(trackId)) {
          return {
            ...p,
            trackIds: [...trackIds, trackId],
            trackCount: trackIds.length + 1
          };
        }
      }
      return p;
    });
    
    localStorage.setItem('musicpro-playlists', JSON.stringify(updatedPlaylists));
    
    // Update local state
    const track = allTracks.find(t => t.id === trackId);
    if (track && !playlistTracks.find(t => t.id === trackId)) {
      setPlaylistTracks([...playlistTracks, track]);
      setPlaylist(prev => ({ ...prev, trackCount: (prev.trackCount || 0) + 1 }));
    }
  };

  const removeTrackFromPlaylist = (trackId) => {
    const playlists = JSON.parse(localStorage.getItem('musicpro-playlists') || '[]');
    const updatedPlaylists = playlists.map(p => {
      if (p.id === parseInt(id)) {
        const trackIds = (p.trackIds || []).filter(id => id !== trackId);
        return {
          ...p,
          trackIds,
          trackCount: trackIds.length
        };
      }
      return p;
    });
    
    localStorage.setItem('musicpro-playlists', JSON.stringify(updatedPlaylists));
    setPlaylistTracks(prev => prev.filter(track => track.id !== trackId));
    setPlaylist(prev => ({ ...prev, trackCount: (prev.trackCount || 1) - 1 }));
  };

  const availableTracks = allTracks.filter(track => 
    !playlistTracks.find(pt => pt.id === track.id)
  );

  if (!playlist) {
    return <div>Loading...</div>;
  }

  return (
    <div className="page-container">
      <div className='dh'> 
        <h1 className="page-title">{playlist.name}</h1>
      </div>
      
      <div className="trackbtn-container">
        <div className="trackbtn">
          <div className="page-content3">
            <div className="page-nav" onClick={() => navigate('/')}>
              <img src="/dashboard.png" alt="Dashboard" className="nav-img" />
            </div>
            <div className="page-nav" onClick={() => navigate('/tracks')}>
              <img src="/music-track.png" alt="Track" className="nav-img" />
            </div>
            <div className="page-nav" onClick={() => navigate('/playlist')}>
              <img src="/playlist.png" alt="Playlist" className="nav-img" />
            </div>
            <div className="page-nav" onClick={() => navigate('/favorite')}>
              <img src="/favorite.png" alt="Favorite" className="nav-img" />
            </div>
          </div>
        </div>
        
        <div className='dh'> 
          <h1 className="page-title">Songs</h1>
          <input className="page-content-inp1" type="text" placeholder=" Search tracks"></input>
        </div>
        <button className="button1" onClick={() => setShowAddTracks(true)} style={{marginTop: '10px', marginBottom: '10px'}}>+ Add Tracks</button>
      </div>

      <div className="playlist-info-section">
        <p>{playlist.description}</p>
        <p>{playlist.trackCount || 0} songs</p>
      </div>

      {/* Add Tracks Modal */}
      {showAddTracks && (
        <div className="popup-overlay">
          <div className="popup-content">
            <h2>Add Tracks to Playlist</h2>
            <div className="track-selection">
              {availableTracks.length === 0 ? (
                <p>No available tracks to add</p>
              ) : (
                availableTracks.map(track => (
                  <div key={track.id} className="track-select-item">
                    <span>{track.title} - {track.artist}</span>
                    <button 
                      className="btn btn-save"
                      onClick={() => addTrackToPlaylist(track.id)}
                    >
                      Add
                    </button>
                  </div>
                ))
              )}
            </div>
            <div className="popup-buttons">
              <button className="cancel-btn" onClick={() => setShowAddTracks(false)}>Close</button>
            </div>
          </div>
        </div>
      )}



      {/* Playlist Tracks */}
      <ol className="page-content list-view transparent">
        {playlistTracks.length === 0 ? (
          <div className="empty-state">
            <h3>No tracks in this playlist</h3>
            <p>Add some tracks to get started</p>
          </div>
        ) : (
          playlistTracks.map(track => (
            <li key={track.id} className="page-content1">
              <div className="track-item-container" onClick={() => handlePlayPause(track)} style={{cursor: 'pointer'}}>
                <div className="track-info">
                  <button 
                    className="play-btn" 
                    onClick={(e) => {
                      e.stopPropagation();
                      handlePlayPause(track);
                    }}
                  >
                    {currentPlaying?.id === track.id ? '⏸️' : '▶️'}
                  </button>
                  <div className="track-text">
                    <span className="track-title">{track.title}</span>
                    <span className="track-details">{track.artist} • {track.duration}</span>
                  </div>
                  {currentPlaying?.id === track.id && (
                    <div>
                      {track.audioUrl ? (
                        <audio 
                          key={track.id}
                          controls 
                          autoPlay 
                          onEnded={() => setCurrentPlaying(null)}
                          onError={() => console.log('Audio error for track:', track.title)}
                          className="audio-player"
                          src={track.audioUrl}
                        />
                      ) : (
                        <p style={{color: 'red'}}>No audio file for this track</p>
                      )}
                    </div>
                  )}
                </div>
                <div className="track-actions-container">
                  <button className="delete-btn" onClick={(e) => {
                    e.stopPropagation();
                    removeTrackFromPlaylist(track.id);
                  }}>
                    <img src="/Delete.png" alt="Remove" className="delete-icon" />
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

export default PlaylistDetail;