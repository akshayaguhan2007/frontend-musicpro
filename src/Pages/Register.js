import "./../Styles/login.css";
import { useNavigate } from 'react-router-dom';

const Register = () => {
  const navigate = useNavigate();
  
  const handleCheckboxChange = (e) => {
    if (e.target.checked) {
      navigate('/register');
    } else {
      navigate('/login');
    }
  };
  return (
    <div className="login">
      <form className="loginForm">
       <div className="dh" ><h2 className="page-title">Register Page</h2></div> 
        
        <div style={{textAlign: 'right', display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '4px'}}>
          <label class="switch"><input type="checkbox" defaultChecked onChange={handleCheckboxChange}></input><span class="slider round"></span></label>
          <span style={{fontSize: '12px'}}></span>
        </div>
        
        <label>Name</label>
        <input type="text" placeholder="Full Name" required></input>
        <label>Email</label>
        <input type="email" placeholder="Email" required></input>
        <label>Password</label>
        <input type="password" placeholder="Password" required></input>
        <label>Confirm Password</label>
        <input type="password" placeholder="Confirm Password" required></input>
        <button className="loginButton" type="submit">
          Register
        </button>
      </form>
    </div>
  );
};

export default Register;