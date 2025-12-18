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
        <NavLink to={"/login"}>
          <img 
            src="/logout.png"
            alt="Login"
            className="profile-img1"
          />
        </NavLink>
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
