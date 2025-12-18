import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import musicData from '../data/musicData.json';

function Playlist() {
  const navigate = useNavigate();
  const [playlists, setPlaylists] = useState(musicData.playlists);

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
        <button className="button1">+ Create Playlist</button>
      </div>
      
      <div className="playlist-grid">
        {playlists.map(playlist => (
          <div key={playlist.id} className="playlist-card">
            <div className="playlist-cover">
              <img src="/playlist.png" alt="Playlist" className="playlist-image" />
              <div className="play-button">
                <span>▶</span>
              </div>
            </div>
            <div className="playlist-info">
              <h3 className="playlist-name">{playlist.name}</h3>
              <p className="playlist-tracks">{playlist.trackCount} songs</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
export default Playlist;
