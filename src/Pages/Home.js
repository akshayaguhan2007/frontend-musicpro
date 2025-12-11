import React, { useState, useEffect } from 'react';

function Home() {
  const [data, setData] = useState([]);
  
  useEffect(() => {
    const fetchMusicData = async () => {
      try {
        const response = await fetch("http://localhost:3000/musicData.json");
        const da = await response.json();
        setData(da);
      } catch(err) {}
    };
    fetchMusicData();
  }, []);

  const totalTracks = data.tracks?.length || 0;
  const totalPlaylists = data.playlists?.length || 0;
  const totalFavorites = data.tracks?.filter(track => track.isFavorite).length || 0;
  const recentlyPlayedCount = data.recentlyPlayed?.length || 0;
  const topFavorites = data.tracks?.filter(track => track.isFavorite).slice(0, 1) || [];

  return (
    <div className="page-container">

     <div className="trackbtn">
        <div className="page-content3">
          <div className="page-nav"><img 
          src="/dashboard.png"
          alt="Profile"
          className="nav-img"
        /></div>
      <div className="page-nav"><div className="page-nav"><img 
          src="/music-track.png"
          alt="Track"
          className="nav-img"
        /></div></div>
      <div className="page-nav"><img 
          src="/playlist.png"
          alt="Profile"
          className="nav-img"
        /></div>
        
      <div className="page-nav"><p><img 
          src="/favorite.png"
          alt="Profile"
          className="nav-img"
        /></p></div>
       </div>
     </div>
      <div className='dh'><h1 className="page-title">Dashboard</h1>
      
      <input className="page-content-inp1" type="text" placeholder=" Search"></input></div>
      <div className="page-content">
        <div className="page-content1">
          <p>Total Track</p>
          <h2>{totalTracks}</h2>
        </div>
        <div className="page-content1">
          <p>Playlists</p>
          <h2>{totalPlaylists}</h2>
        </div>
        <div className="page-content1">
          <p>Favorites</p>
          <h2>{totalFavorites}</h2>
        </div>
        <div className="page-content1">
          <p>Recently Played</p>
          <h2>{recentlyPlayedCount}</h2>
        </div>
        <div className="page-content2">
          <h1>Recently Played</h1>
          <div>
            <strong>{data.recentlyPlayed?.[0]?.title}</strong> - {data.recentlyPlayed?.[0]?.artist}
          </div>
        </div>
        <div className="page-content2">
          <h1>Top Favorites</h1>
          <div>
            <strong>{topFavorites[0]?.title}</strong> - {topFavorites[0]?.artist}
          </div>
        </div>
      </div>
    </div>
  );
}
export default Home;
