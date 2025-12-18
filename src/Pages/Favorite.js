import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import musicData from '../data/musicData.json';

function Favorite() {
  const navigate = useNavigate();
  const [favoriteTracks] = useState(musicData.tracks.filter(track => track.isFavorite));
  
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
        {favoriteTracks.map(track => (
          <li key={track.id} className="page-content1">
            <div className="track-item-container">
              <div className="track-info">
                <span className="track-title">{track.title}</span>
                <span className="track-details">{track.artist} • {track.duration}</span>
              </div>
              <div className="track-actions-container">
                <button className="favorite-btn">
                  <img src="/favorite.png" alt="Favorited" className="favorite-icon favorited" />
                </button>
              </div>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
export default Favorite;
