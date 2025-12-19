import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import '../Styles/Profile.css';

function Profile() {
  const navigate = useNavigate();
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('user');
    const parsed = saved ? JSON.parse(saved) : null;
    return parsed ? {
      ...parsed,
      joinDate: parsed.joinDate || 'January 2024',
      plan: parsed.plan || 'Premium',
      avatar: parsed.avatar || '/profile.png'
    } : {
      username: 'Music Lover',
      email: 'user@musicpro.com',
      joinDate: 'January 2024',
      plan: 'Premium',
      avatar: '/profile.png'
    };
  });
  
  const [showEditProfile, setShowEditProfile] = useState(false);
  const [editForm, setEditForm] = useState({ ...user });
  const [showSettings, setShowSettings] = useState(false);
  
  const [stats, setStats] = useState({
    totalTracks: 0,
    favoriteTracks: 0,
    playlists: 0,
    recentlyPlayed: 0
  });
  
  useEffect(() => {
    const loadStats = () => {
      // Load stats from localStorage
      const tracks = JSON.parse(localStorage.getItem('musicpro-tracks') || '[]');
      const favorites = JSON.parse(localStorage.getItem('musicpro-favorites') || '[]');
      const playlists = JSON.parse(localStorage.getItem('musicpro-playlists') || '[]');

      setStats({
        totalTracks: tracks.length,
        favoriteTracks: tracks.filter(track => favorites.includes(track._id)).length,
        playlists: playlists.length,
        recentlyPlayed: 5
      });
    };

    loadStats();

    // Listen for storage changes to update stats in real-time
    window.addEventListener('storage', loadStats);
    return () => window.removeEventListener('storage', loadStats);
  }, []);
  
  const saveProfile = () => {
    setUser(editForm);
    localStorage.setItem('user', JSON.stringify(editForm));
    setShowEditProfile(false);
  };
  
  const handleAvatarChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const avatarUrl = URL.createObjectURL(file);
      setEditForm({ ...editForm, avatar: avatarUrl });
    }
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
            <img src={user.avatar} alt="Profile" className="profile-page-img" />
          </div>
          <div className="profile-info">
            <h2 className="profile-name">{user.username}</h2>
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
            <div className="setting-item" onClick={() => setShowEditProfile(true)}>
              <span>Edit Profile</span>
              <button className="setting-btn">→</button>
            </div>
            <div className="setting-item" onClick={() => setShowSettings(true)}>
              <span>Settings</span>
              <button className="setting-btn">→</button>
            </div>
            <div className="setting-item" onClick={() => navigate('/contact')}>
              <span>Help & Support</span>
              <button className="setting-btn">→</button>
            </div>
            <div className="setting-item logout">
              <span>Logout</span>
              <button className="setting-btn logout-btn" onClick={() => {
                localStorage.clear();
                navigate('/');
              }}>→</button>
            </div>
          </div>
        </div>
      </div>
      
      {/* Edit Profile Modal */}
      {showEditProfile && (
        <div className="popup-overlay">
          <div className="popup-content">
            <h2>Edit Profile</h2>
            <div className="edit-profile-form">
              <div className="avatar-section">
                <img src={editForm.avatar} alt="Avatar" className="edit-avatar" />
                <input type="file" accept="image/*" onChange={handleAvatarChange} />
              </div>
              <input
                type="text"
                placeholder="Username"
                value={editForm.username}
                onChange={(e) => setEditForm({...editForm, username: e.target.value})}
              />
              <input
                type="email"
                placeholder="Email"
                value={editForm.email}
                onChange={(e) => setEditForm({...editForm, email: e.target.value})}
              />
              <select
                value={editForm.plan}
                onChange={(e) => setEditForm({...editForm, plan: e.target.value})}
              >
                <option value="Free">Free</option>
                <option value="Premium">Premium</option>
                <option value="Pro">Pro</option>
              </select>
            </div>
            <div className="popup-buttons">
              <button className="btn btn-save" onClick={saveProfile}>Save</button>
              <button className="cancel-btn" onClick={() => setShowEditProfile(false)}>Cancel</button>
            </div>
          </div>
        </div>
      )}
      
      {/* Settings Modal */}
      {showSettings && (
        <div className="popup-overlay">
          <div className="popup-content">
            <h2>Settings</h2>
            <div className="settings-options">
              <div className="setting-option">
                <span>Dark Mode</span>
                <input type="checkbox" />
              </div>
              <div className="setting-option">
                <span>Notifications</span>
                <input type="checkbox" defaultChecked />
              </div>
              <div className="setting-option">
                <span>Auto-play</span>
                <input type="checkbox" defaultChecked />
              </div>
              <div className="setting-option">
                <span>High Quality Audio</span>
                <input type="checkbox" defaultChecked />
              </div>
            </div>
            <div className="popup-buttons">
              <button className="cancel-btn" onClick={() => setShowSettings(false)}>Close</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
export default Profile;
