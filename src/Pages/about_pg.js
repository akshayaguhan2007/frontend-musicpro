import React from 'react';
import { useNavigate } from 'react-router-dom';

function AboutPg() {
  const navigate = useNavigate();
  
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
        <h1 className="page-title">About MusicPro</h1>
      </div>
      
      <div className="about-content">
        <div className="about-hero">
          <div className="hero-background"></div>
          <div className="hero-content">
            <h2>Revolutionizing Your Music Experience</h2>
            <p>MusicPro is more than just a music streaming platform - we're your gateway to discovering, organizing, and enjoying music like never before. Since our founding in 2024, we've been dedicated to creating the most intuitive and powerful music management experience.</p>
          </div>
        </div>
        
        <div className="about-sections">
          <div className="about-section">
            <div className="section-icon"><img src="/music-track.png" alt="Mission" className="section-icon-img" /></div>
            <h3>Our Mission</h3>
            <p>To democratize music discovery and make high-quality audio experiences accessible to everyone. We believe music has the power to connect, inspire, and transform lives, and we're here to amplify that power.</p>
          </div>
          
          <div className="about-section">
            <div className="section-icon"><img src="/smart-playlist.png" alt="Vision" className="section-icon-img" /></div>
            <h3>Our Vision</h3>
            <p>To become the world's most loved music platform by combining cutting-edge technology with genuine passion for music, creating a space where artists and listeners can connect meaningfully.</p>
          </div>
          
          <div className="about-section">
            <div className="section-icon"><img src="/heart-favorite.png" alt="Values" className="section-icon-img" /></div>
            <h3>Our Values</h3>
            <ul>
              <li><strong>Quality First:</strong> We prioritize high-fidelity audio and seamless user experience</li>
              <li><strong>Artist Support:</strong> We believe in fair compensation and promotion for creators</li>
              <li><strong>Innovation:</strong> We continuously evolve with the latest technology trends</li>
              <li><strong>Community:</strong> We foster connections between music lovers worldwide</li>
            </ul>
          </div>
        </div>
        
        <div className="features-showcase">
          <h2>Experience MusicPro</h2>
          <div className="showcase-grid">
            <div className="showcase-item">
              <div className="showcase-image">
                <img src="/headphone.png" alt="High-Quality Audio" className="showcase-icon" />
              </div>
              <h4>High-Quality Audio</h4>
              <p>Crystal-clear sound with advanced audio processing</p>
            </div>
            <div className="showcase-item">
              <div className="showcase-image">
                <img src="/smart-playlist.png" alt="Smart Playlists" className="showcase-icon" />
              </div>
              <h4>Smart Playlists</h4>
              <p>AI-powered recommendations and custom playlists</p>
            </div>
            <div className="showcase-item">
              <div className="showcase-image">
                <img src="/heart-favorite.png" alt="Personal Favorites" className="showcase-icon" />
              </div>
              <h4>Personal Favorites</h4>
              <p>Save and organize your most loved tracks</p>
            </div>
            <div className="showcase-item">
              <div className="showcase-image">
                <img src="/Dashboard-analytics.png" alt="Smart Dashboard" className="showcase-icon" />
              </div>
              <h4>Smart Dashboard</h4>
              <p>Comprehensive overview of your music journey</p>
            </div>
          </div>
        </div>
        
        <div className="stats-section">
          <h2>Our Impact</h2>
          <div className="stats-grid">
            <div className="stat-item">
              <h3>10M+</h3>
              <p>Active Users</p>
            </div>
            <div className="stat-item">
              <h3>50M+</h3>
              <p>Songs Available</p>
            </div>
            <div className="stat-item">
              <h3>100K+</h3>
              <p>Artists Supported</p>
            </div>
            <div className="stat-item">
              <h3>180+</h3>
              <p>Countries Served</p>
            </div>
          </div>
        </div>
        
        <div className="team-section">
          <h2>Meet Our Team</h2>
          <p>We're a diverse group of music enthusiasts, engineers, designers, and dreamers working together to create the future of music streaming.</p>
          <div className="team-values">
            <div className="team-value">
              <h4><img src="/headphone.png" alt="Music" className="team-icon" /> Music Passion</h4>
              <p>Every team member is a music lover who understands what great audio experiences mean.</p>
            </div>
            <div className="team-value">
              <h4><img src="/Dashboard-analytics.png" alt="Technical" className="team-icon" /> Technical Excellence</h4>
              <p>Our engineers and designers are industry veterans with years of experience in audio technology.</p>
            </div>
            <div className="team-value">
              <h4><img src="/playlist.png" alt="Global" className="team-icon" /> Global Perspective</h4>
              <p>We represent diverse backgrounds and cultures, bringing global music perspectives to our platform.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
export default AboutPg;