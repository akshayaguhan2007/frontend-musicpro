import "./../Styles/login.css";
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';

const Register = () => {
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  
  const handleRegister = async (e) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      alert('Passwords do not match');
      return;
    }
    try {
      const response = await fetch('http://localhost:5001/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: name, email, password })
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
      console.error('Registration error:', error);
      alert('Server connection failed. Make sure backend is running on port 5001.');
    }
  };
  
  const handleCheckboxChange = (e) => {
    if (e.target.checked) {
      navigate('/register');
    } else {
      navigate('/login');
    }
  };
  return (
    <div className="login">
      <form className="loginForm" onSubmit={handleRegister}>
       <div className="dh" ><h2 className="page-title">Register Page</h2></div> 
        
        <div style={{textAlign: 'right', display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '4px'}}>
          <label class="switch"><input type="checkbox" defaultChecked onChange={handleCheckboxChange}></input><span class="slider round"></span></label>
          <span style={{fontSize: '12px'}}></span>
        </div>
        
        <label>Name</label>
        <input type="text" placeholder="Full Name" value={name} onChange={(e) => setName(e.target.value)} required></input>
        <label>Email</label>
        <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required></input>
        <label>Password</label>
        <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} required></input>
        <label>Confirm Password</label>
        <input type="password" placeholder="Confirm Password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} required></input>
        <button className="loginButton" type="submit">
          Register
        </button>
      </form>
    </div>
  );
};

export default Register;