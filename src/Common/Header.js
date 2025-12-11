import { NavLink } from 'react-router-dom';

function Header() {
  return (
    <header className='header'>

      {/* Left - Logo */}
      <NavLink to={"/"}>
        <img 
          src="/logo.jpg"
          alt="Logo"
          className="logo-img"
        />
      </NavLink>

      {/* Center - Navigation Links */}
      <div className='links'>
        <NavLink to={"/"}>Dashboard</NavLink>
        <NavLink to={"/about"}>Track</NavLink>
        <NavLink to={"/cart"}>PlayList</NavLink>
        <NavLink to={"/search"}>Favorites</NavLink>
      </div>

      {/* Right - Profile */}
      <NavLink to={"/Profile"}>
        <img 
          src="/profile.png"
          alt="Profile"
          className="profile-img"
        />
      </NavLink>

    </header>
  );
}

export default Header;
