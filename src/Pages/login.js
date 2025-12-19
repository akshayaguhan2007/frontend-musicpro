import "./../Styles/login.css";
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';

const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  
  const handleCheckboxChange = (e) => {
    if (e.target.checked) {
      navigate('/register');
    }
  };
  
  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch('http://localhost:5001/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });
      const data = await response.json();
      if (response.ok) {
        localStorage.setItem('token', data.token);
        localStorage.setItem('user', JSON.stringify({ _id: data._id, username: data.username, email: data.email }));
        navigate('/');
      } else {
        alert(data.error);
      }
    } catch (error) {
      console.error('Login error:', error);
      alert('Server connection failed. Make sure backend is running on port 5001.');
    }
  };
  return (
    <div className="login">
      <form className="loginForm" onSubmit={handleLogin}>
       <div className="dh" ><h2 className="page-title">Login Page</h2></div> 
        
        <div style={{textAlign: 'right', display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '4px'}}>
          <label class="switch"><input type="checkbox" onChange={handleCheckboxChange}></input><span class="slider round"></span></label>
          
        </div>
    
        <label>Email</label>
        <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required></input>
        <label>Password</label>
        <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} required></input>
        <button className="loginButton" type="submit">
          Submit
        </button>
      </form>
    </div>
  );
};

export default Login;