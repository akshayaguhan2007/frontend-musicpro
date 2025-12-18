import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import musicData from '../data/musicData.json';

function Profile() {
  const navigate = useNavigate();
  const [user, setUser] = useState({
    name: 'John Doe',
    email: 'john.doe@example.com',
    joinDate: 'January 2024',
    plan: 'Premium'
  });
  
  const stats = {
    totalTracks: musicData.tracks.length,
    favoriteTracks: musicData.tracks.filter(track => track.isFavorite).length,
    playlists: musicData.playlists.length,
    recentlyPlayed: musicData.recentlyPlayed.length
  };

  return (
    <div className="page-container">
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
        <h1 className="page-title">Your Profile</h1>
      </div>
      
      <div className="profile-content">
        <div className="profile-header">
          <div className="profile-avatar">
            <img src="/profile.png" alt="Profile" className="profile-page-img" />
          </div>
          <div className="profile-info">
            <h2 className="profile-name">{user.name}</h2>
            <p className="profile-email">{user.email}</p>
            <span className="profile-plan">{user.plan} Member</span>
            <p className="profile-join">Member since {user.joinDate}</p>
          </div>
        </div>
        
        <div className="profile-stats">
          <div className="stat-card">
            <h3>{stats.totalTracks}</h3>
            <p>Total Tracks</p>
          </div>
          <div className="stat-card">
            <h3>{stats.favoriteTracks}</h3>
            <p>Favorites</p>
          </div>
          <div className="stat-card">
            <h3>{stats.playlists}</h3>
            <p>Playlists</p>
          </div>
          <div className="stat-card">
            <h3>{stats.recentlyPlayed}</h3>
            <p>Recently Played</p>
          </div>
        </div>
        
        <div className="profile-settings">
          <h3 className="settings-title">Account Settings</h3>
          <div className="settings-list">
            <div className="setting-item">
              <span>Edit Profile</span>
              <button className="setting-btn">→</button>
            </div>
            <div className="setting-item">
              <span>Help</span>
              <button className="setting-btn">→</button>
            </div>
            <div className="setting-item logout">
              <span>Logout</span>
              <button className="setting-btn logout-btn" onClick={() => navigate('/login')}>→</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
export default Profile;
