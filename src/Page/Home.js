import React from 'react'
import '../Style/Home.css'
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import { FaShippingFast } from 'react-icons/fa'; 
import PhoneInTalkIcon from '@mui/icons-material/PhoneInTalk'; 
import VerifiedUserIcon from '@mui/icons-material/VerifiedUser'; 
import Furniture from '../assets/furniture1.avif'
import {Link} from 'react-router-dom'
import Navbar from '../component/Navbar'
import Product from '../Page/Product'
import B from '../assets/chambre.avif'
function Home() {
  return (
    <div>
    <div><Navbar/></div>
    <div className='Home'>
          
        <div className='Image' style={{backgroundImage:`url(${B})`}}></div>
        <div className='container-details'>
          <div className='Details'>
              <ShoppingCartIcon/>
              <p>Easy For Shopping</p>
          </div>
          <div className='Details'>
              <FaShippingFast/>
              <p>Fast Free Shipping</p>
          </div>
          <div className='Details'>
            <PhoneInTalkIcon/>
            <p>24/7 Support</p>
          </div>
          <div className='Details'>
            <VerifiedUserIcon/>
            <p>Money Back Guarantee</p>
          </div>
        </div>
        <div className='img-info'>
              <div className='photo' style={{backgroundImage:`url(${Furniture})`}}></div>
              <div className='information'>
                <input type='button'id='btnFurn' value='FURNITURE DESIGN IDEAS'/>
                <p className='parag'>explore furnish's curated collection of and 
                classic concemograry places designed to create luxury and functional living spaces</p> 
                <div className='btnMedia'>
                  <Link to ='/shop' className='LinkNavigate'>Shop now</Link>
                  <Link>Follow Instagram</Link>
                </div>
              </div>
        </div>
       <div className='dd'>
          <Product/>
       </div>
   </div>
   </div>
  )
}

export default Home
