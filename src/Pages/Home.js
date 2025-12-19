import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

function Home() {
  const navigate = useNavigate();
  const [data, setData] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [showSearchResults, setShowSearchResults] = useState(false);

  
  const sliderImages = [
    "—Pngtree—a vibrant intricately designed violin_20766121.png",
    "—Pngtree—abstract music butterfly musical instrument_6593126.png",
    "—Pngtree—abstract music butterfly musical instrument_6593129.png",
    "—Pngtree—color piano abstract music butterfly_6593130.png",
    "—Pngtree—illustration of butterfly and tone_7260593.png",
    "Dj Clipart in Chiaroscuro Art Style Artwork_ Vector, PNG, 4K.jpg",
    "download (1).jpg",
    "download.jpg",
    "Jamming Dj Clipart, Disc Jockey Images, 10 Watercolor Clip Art, Printable JPGs, Instant Download, Commercial Use, Paper craft.jpg",
    "Love music.jpg",
    "MindMorph.jpg",
    "Speaker Music Neon Style, Speaker, Music, Neon PNG Transparent Image and Clipart for Free Download.jpg"
  ];
  
  useEffect(() => {
    // Load real data from localStorage
    const tracks = JSON.parse(localStorage.getItem('musicpro-tracks') || '[]');
    const playlists = JSON.parse(localStorage.getItem('musicpro-playlists') || '[]');
    const favorites = JSON.parse(localStorage.getItem('musicpro-favorites') || '[]');
    
    // Get recent tracks (last 5 added)
    const recentTracks = tracks.slice(-5).reverse();
    
    setData({
      tracks: tracks,
      playlists: playlists,
      recentlyPlayed: recentTracks,
      favorites: favorites
    });
  }, []);



  const handleSearch = (query) => {
    setSearchQuery(query);
    if (query.trim() === '') {
      setShowSearchResults(false);
      setSearchResults([]);
      return;
    }

    const lowerQuery = query.toLowerCase();
    const trackResults = data.tracks?.filter(track =>
      track.title?.toLowerCase().includes(lowerQuery) ||
      track.artist?.toLowerCase().includes(lowerQuery) ||
      track.album?.toLowerCase().includes(lowerQuery)
    ).map(track => ({ ...track, type: 'track' })) || [];

    const playlistResults = data.playlists?.filter(playlist =>
      playlist.name?.toLowerCase().includes(lowerQuery) ||
      playlist.description?.toLowerCase().includes(lowerQuery)
    ).map(playlist => ({ ...playlist, type: 'playlist' })) || [];

    const combinedResults = [...trackResults, ...playlistResults];
    setSearchResults(combinedResults);
    setShowSearchResults(true);
  };

  const totalTracks = data.tracks?.length || 0;
  const totalPlaylists = data.playlists?.length || 0;
  const totalFavorites = data.tracks?.filter(track => data.favorites?.includes(track._id)).length || 0;
  const recentlyPlayedCount = data.recentlyPlayed?.length || 0;
  const topFavorites = data.tracks?.filter(track => data.favorites?.includes(track.id)).slice(0, 3) || [];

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
      <div className="text-slider">
        <div className="text-track">
          <div className="text-slide">Welcome to MusicPro</div>
          <div className="text-slide">Discover Amazing Music</div>
          <div className="text-slide">Your Music Journey</div>
          <div className="text-slide">Premium Audio Experience</div>
          <div className="text-slide">Feel the Bass, Own the Beat</div>
          <div className="text-slide">New Tracks Dropping Daily</div>
          <div className="text-slide">Find Your Sound, Find Yourself</div>
          <div className="text-slide">Unleash Your Inner Artist</div>
          <div className="text-slide">Studio Quality in Your Pocket</div>
          <div className="text-slide">Crystal Clear Soundscapes</div>
          <div className="text-slide">Lossless Audio. Pure Emotion.</div>
          <div className="text-slide">Music the Way It Was Meant to Be Heard</div>
          <div className="text-slide">Stream. Play. Repeat.</div>
          <div className="text-slide">Infinite Playlists.</div>
          <div className="text-slide">Sound Without Limits.</div>
          <div className="text-slide">Your Life, Synchronized.</div>
        </div>
      </div>
      <div className='dh'><h1 className="page-title">Dashboard</h1>
      
      <input
        className="page-content-inp1"
        type="text"
        placeholder=" Search tracks and playlists"
        value={searchQuery}
        onChange={(e) => handleSearch(e.target.value)}
      /></div>

      <>
        {showSearchResults && (
          <div className="search-results">
            <h2>Search Results</h2>
            {searchResults.length > 0 ? (
              <div className="search-results-list">
                {searchResults.map((item, index) => (
                  <div key={index} className="search-result-item">
                    {item.type === 'track' ? (
                      <div className="track-result">
                        <div className="result-icon">🎵</div>
                        <div className="result-info">
                          <h4>{item.title}</h4>
                          <p>{item.artist} • {item.album}</p>
                        </div>
                        <button
                          className="result-play-btn"
                          onClick={() => navigate('/tracks')}
                        >
                          Play
                        </button>
                      </div>
                    ) : (
                      <div className="playlist-result">
                        <div className="result-icon">📁</div>
                        <div className="result-info">
                          <h4>{item.name}</h4>
                          <p>{item.description || 'Playlist'}</p>
                        </div>
                        <button
                          className="result-play-btn"
                          onClick={() => navigate('/playlist')}
                        >
                          Open
                        </button>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <div className="no-results">No results found</div>
            )}
          </div>
        )}

        {!showSearchResults && (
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
            <h1>Recent Tracks</h1>
            {data.recentlyPlayed?.length > 0 ? (
              data.recentlyPlayed.slice(0, 3).map(track => (
                <div key={track.id} style={{marginBottom: '5px'}}>
                  <strong>{track.title}</strong> - {track.artist}
                </div>
              ))
            ) : (
              <div>No recent tracks</div>
            )}
          </div>
          <div className="page-content2">
            <h1>Top Favorites</h1>
            {topFavorites.length > 0 ? (
              topFavorites.map(track => (
                <div key={track.id} style={{marginBottom: '5px'}}>
                  <strong>{track.title}</strong> - {track.artist}
                </div>
              ))
            ) : (
              <div>No favorites yet</div>
            )}
          </div>
        </div>
        )}

        <div className="image-slider">
          <div className="slider-wrapper">
            <div className="slider-track">
              {[...sliderImages, ...sliderImages, ...sliderImages].map((image, index) => (
                <img
                  key={index}
                  src={`/${image}`}
                  alt="Music Art"
                  className="slider-image"
                />
              ))}
            </div>
          </div>
        </div>
      </>
    </div>
  );
}
export default Home;
