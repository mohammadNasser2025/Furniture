import React, { useState } from 'react'
import { FaEnvelope, FaLock } from 'react-icons/fa';
import '../Style/LoginAdmin.css'
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
function LoginAdmin() {
  const [UserName,SetUserName] = useState('');
  const [password,SetPassword] = useState('');
  const Navigate = useNavigate();
  const handleLogin = (e) => {
    e.preventDefault();
    axios.post('http://localhost:8080/api/LoginAdmin',{UserName,password})
    .then((res) => {
      // alert(res.data.message);
      Navigate('/Dashboard'); // ✅ Redirection après login
    })
    .catch((err) => {
      console.log("Erreur:", err);
      alert("User Name ou mot de passe incorrect");
    });
  };
  return (
   <div className="login-right">
       <h2>Welcome Back</h2>
        <p className="login-subtitle">Login to your account</p>
        <form className="login-form" onSubmit={handleLogin}>
        <div className="input-group">
            <FaEnvelope className="input-icon" color='#a67c52' />
            <input
            type="text"
            value={UserName}
            onChange={e => SetUserName(e.target.value)}
            placeholder="UserName..."
            required
            />
        </div>
   
        <div className="input-group" >
            <FaLock className="input-icon" color='#a67c52' />
            <input
            type="password"
            value={password}
            onChange={e => SetPassword(e.target.value)}
            placeholder="Password"
            required
            />
        </div>
               <button type="submit" className="login-button" style={{ backgroundColor: '#a67c52' }}>
                 Login
               </button>
             </form>
           </div>
  )
}

export default LoginAdmin
