import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { FaEnvelope, FaLock } from 'react-icons/fa';
import '../Style/Login.css';
import NavBar from '../component/Navbar';
import axios from 'axios';
import LogoFurniture from '../assets/LogoFuniture-removebg-preview.png'
function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    axios.post('http://localhost:8080/api/Login', { email, password })
      .then((res) => {
        const userId = res.data.userId;
        localStorage.setItem('userId', userId); 
        navigate(`/shop/${userId}`); 
      })
      .catch((err) => {
        console.log("Erreur:", err);
        alert("Email ou mot de passe incorrect");
      });
  };

  return (
    <div className='Login'>
      <NavBar />
      <div className="login-wrapper">
        <div className="login-left">
          <img src={LogoFurniture} alt="Furniture" className="login-image" />
        </div>
        <div className="login-right">
          <h2>Welcome Back</h2>
          <p className="login-subtitle">Login to your account</p>
          <form className="login-form" onSubmit={handleLogin}>
            <div className="input-group">
              <FaEnvelope className="input-icon" color='#a67c52' />
              <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                required
              />
            </div>
            <div className="input-group">
              <FaLock className="input-icon" color='#a67c52' />
              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                required
              />
            </div>
            <button type="submit" className="login-button" style={{ backgroundColor: '#a67c52' }}>
              Login
            </button>
            <p className="register-redirect">
              Don't have an account? <Link to="/Register">Register here</Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Login;
