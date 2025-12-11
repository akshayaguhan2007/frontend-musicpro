import musicData from '../data/musicData.json';

function About() {
  return (
    <div className="page-container">
      <div className='dh'> 
      <h1 className="page-title">Add your Songs</h1>
      </div>
    <div className="trackbtn-container">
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
      <button className="button1">+ Add Track</button></div>
      <input className="page-content-inp" type="text" placeholder=" Search"></input>
      <div className='dh'> <h1 className="page-title1">Tracks</h1></div>
      <ol className="page-content list-view">
        {musicData.tracks.map(track => (
          <li key={track.id} className="page-content1">
            <span>{track.title} - {track.artist} - {track.duration} {track.isFavorite}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}
export default About;
