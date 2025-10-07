import React, { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faUser, faEnvelope, faLock } from '@fortawesome/free-solid-svg-icons';
import '../Style/Registre.css';
import axios from 'axios';
import Navbar from '../component/Navbar';
import Chambre from '../assets/ElegentFurniutre.jpg'
function Register() {
  const [values, setValues] = useState({
    name: '',
    email: '',
    password: ''
  });

  const handleChange = (event) => {
    setValues({ ...values, [event.target.name]: event.target.value });
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    // Envoi des données au serveur
    axios.post('http://localhost:8080/api/Register', values)
      .then((res) => {
        console.log("Registered Successfully!!");
      })
      .catch((err) => {
        console.log("Error:", err);
      });
  };

  return (
    <div>
      <Navbar/>
      <div className="registre-container" >
        <h2>Create an Account</h2>
        <form className="registre-form" onSubmit={handleSubmit}>
          <div className="input-group">
            <FontAwesomeIcon icon={faUser} className="input-icon" />
            <input
              type="text"
              placeholder="Username"
              name="name"
              value={values.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="input-group">
            <FontAwesomeIcon icon={faEnvelope} className="input-icon" />
            <input
              type="email"
              placeholder="Email address"
              name="email"
              value={values.email}
              onChange={handleChange}
              required
              autoComplete="email"
            />
          </div>

          <div className="input-group">
            <FontAwesomeIcon icon={faLock} className="input-icon" />
            <input
              type="password"
              placeholder="Password"
              name="password"
              value={values.password}
              onChange={handleChange}
              required
              autoComplete="current-password"
            />
          </div>

          <button type="submit" className="registre-button">Sign Up</button>
        </form>
      </div>
    </div>
  );
}

export default Register;
