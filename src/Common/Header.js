import { NavLink, useLocation } from 'react-router-dom';

function Header() {
  const location = useLocation();

  return (
    <header className='header'>

      {/* Left - Logo */}
      <div className="logo-section">
        <NavLink to={"/"}>
          <img
            src="/logo.jpg"
            alt="Logo"
            className="logo-img"
          />
        </NavLink>
        <span className="logo-text">Music Pro</span>
      </div>

      {/* Center - Empty */}
      <div></div>

      {/* Right - Navigation Icons, Profile & Login */}
      <div className="profile-section">
        <NavLink to={"/about_pg"}>
          <img src="/About.png" alt="About" className="nav-icon" />
        </NavLink>
        <NavLink to={"/contact"}>
          <img src="/Contact.png" alt="Contact" className="nav-icon" />
        </NavLink>
        {location.pathname !== '/playlist' && (
          <NavLink to={"/login"}>
            <img
              src="/logout.png"
              alt="Login"
              className="profile-img1"
            />
          </NavLink>
        )}
        <NavLink to={"/Profile"}>
          <img
            src="/profile.png"
            alt="Profile"
            className="profile-img"
          />
        </NavLink>
      </div>

    </header>
  );
}

export default Header;
