import { NavLink } from 'react-router-dom';
function Header() {
  return (
    <header className='header'>
        <div className='links'>
          <NavLink to={"/"}>Home</NavLink>
          <NavLink to={"/about"}>About</NavLink>
          <NavLink to={"/cart"}>Songs</NavLink>
          <NavLink to={"/search"}>PlayList</NavLink>
        </div>
      </header>
  )
}
export default Header;
