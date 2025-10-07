import React from 'react'
import photo from '../assets/Interior2.avif'
import ImageContact from '../assets/furnit2.avif'
import '../Style/Contact.css'
import { FaEnvelope } from 'react-icons/fa'
import { FaPhone } from 'react-icons/fa';
import { FaMapMarkerAlt } from 'react-icons/fa'
import Map from '../component/GoogleMap.js'
import Navbar from '../component/Navbar'


function Contact() {
  return (
    <div className='Contact'>
      <Navbar/>
        <div className='ImgContact' style={{backgroundImage:`url(${photo})`}}></div>
        <div className='Title'>
            <p>Contact Us</p>
            <h2>Let's Ge In Touch</h2>
        </div>
        <div className='Details-Contact'>
          <div className='Location1'>
            <FaMapMarkerAlt/>
            <h2>Location</h2>
              <p>jl.Niti Mandala, Remon, Bali 80225</p>
          </div>
          <div className='Location1' id='Email'>
            <FaEnvelope/>
            <h2>Email Address</h2>
            <p>support@yourdomain.tid</p>
          </div>
          <div className='Location1'>
              <FaPhone/>
              <h2>Phone</h2>
              <p>+6221.2002.2012</p>
          </div>
        </div>
            <div className='map'>
              <Map/>
            </div>
      
    </div>
  )
}

export default Contact
