import React from 'react'
import '../Style/About.css'
import ElegentFurniture from '../assets/ElegentFurniutre.jpg'
import Navbar from '../component/Navbar'

function About() {
  return (
    <div className="about-wrapper">
      <Navbar/>
    <section className="about-container">
      <div className="about-content">
        <div className="about-image" style={{backgroundImage:`url(${ElegentFurniture})`}}>
        </div>
        <div className="about-text">
          <h1>About Furniture Co.</h1>
          <p>
            Welcome to <strong>Furniture Co.</strong>, where design meets comfort. We specialize in crafting timeless pieces that elevate your home’s personality. With a passion for quality materials and modern aesthetics, our furniture is made to last and inspire.
          </p>
          <p>
            From cozy living rooms to elegant dining spaces, we’re dedicated to helping you create a home that feels just right. Whether you're looking for minimalist elegance or rustic charm, our collections suit every lifestyle.
          </p>
          <a href="#" className="cta-button">Discover Our Collections</a>
        </div>
      </div>
    </section>

    <footer className="footer">
      <p>&copy; 2025 Furniture Co. All rights reserved.</p>
      <div className="footer-links">
        <a href="#">Facebook</a>
        <a href="#">Instagram</a>
        <a href="#">Pinterest</a>
      </div>
    </footer>
  </div>
  )
}

export default About
