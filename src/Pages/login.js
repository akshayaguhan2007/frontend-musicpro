import "./../Styles/login.css";
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const navigate = useNavigate();
  
  const handleCheckboxChange = (e) => {
    if (e.target.checked) {
      navigate('/register');
    }
  };
  return (
    <div className="login">
      <form className="loginForm">
       <div className="dh" ><h2 className="page-title">Login Page</h2></div> 
        
        <div style={{textAlign: 'right', display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '4px'}}>
          <label class="switch"><input type="checkbox" onChange={handleCheckboxChange}></input><span class="slider round"></span></label>
          
        </div>
    
        <label>Email</label>
        <input type="email" placeholder="Email" required></input>
        <label>Password</label>
        <input type="password" placeholder="Password" required></input>
        <button className="loginButton" type="submit">
          Submit
        </button>
      </form>
    </div>
  );
};

export default Login;