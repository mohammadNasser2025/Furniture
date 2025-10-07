import React, { useState, useEffect } from 'react';
import { Link, useLocation, useParams } from 'react-router-dom';
import axios from 'axios';
import '../Style/Navbar.css';

import { FaSearch, FaRegHeart, FaShoppingCart } from 'react-icons/fa';
import NotificationsIcon from '@mui/icons-material/Notifications';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import ReorderIcon from '@mui/icons-material/Reorder';

function Navbar() {
  const { userId } = useParams();
  const [openLinks, setOpenLinks] = useState(false);
  const [nbPurchase, setNbPurchase] = useState(0);
  const location = useLocation();

  useEffect(() => {
    if (userId) {
      axios
        .get(`http://localhost:8080/api/purchase/purchase-count/${userId}`)
        .then((res) => setNbPurchase(res.data.countOrders))
        .catch((err) => console.error('Erreur API nb achats :', err));
    }
  }, [userId]);

  const toggleNavbar = () => {
    setOpenLinks(!openLinks);
  };

  const getShopLink = () => {
    return (
      <Link
        to={userId ? `/Shop/${userId}` : '/Shop'}
        className={`Link ${location.pathname === (userId ? `/Shop/${userId}` : '/Shop') ? 'active-link' : ''}`}
      >
        Shop
      </Link>
    );
  };
  
  return (
    <div className='navbar-principale'>
      <div className='Navbar'>
        <div className='Logo'>
          <p>Furnish.</p>
        </div>

        <div className='Container-Link'>
          <Link to='/' className={`Link first ${location.pathname === '/' ? 'active-link' : ''}`}>Home</Link>
          {getShopLink()}
          <Link to='/About' className={`Link ${location.pathname === '/About' ? 'active-link' : ''}`}>About us</Link>
          <Link to='/Contact' className={`Link ${location.pathname === '/Contact' ? 'active-link' : ''}`}>Contact us</Link>
          <Link to='/Login' className={`Link ${location.pathname === '/Login' ? 'active-link' : ''}`}>Login</Link>
        </div>

        <div className='icons'>
          <Link to={`/cart-Item/${userId}`} className='cart-icon'>
            <FaShoppingCart className='icons-log' />
            {nbPurchase > 0 && <span className='cart-badge'>{nbPurchase}</span>}
          </Link>
          <FaSearch className='icons-image icons-log' />
          <Link to={`/Wash/${userId}`}>
              <FaRegHeart className='icons-log' />
          </Link>
          <NotificationsIcon className='icons-log' />
          <Link to='/Login'>
              <AccountCircleIcon className='icons-log' />
          </Link>
        </div>

        <div className='icons1'>
          <Link to={`/cart-Item/${userId}`} className='cart-icon' id='nb'>
            <FaShoppingCart className='icons-log ' />
            {nbPurchase > 0 && <span className='cart-badge'>{nbPurchase}</span>}
          </Link>
           <Link to={`/Wash/${userId}`} className='lnk'>
              <FaRegHeart className='icons-log' />
          </Link>
        </div>

        <button id="btn" className='icons-menu' onClick={toggleNavbar}>
          <ReorderIcon />
        </button>
      </div>

      <div className='Container-Link screen-phone' id={openLinks ? 'open' : 'close'}>
        <Link to='/' className={`Link first ${location.pathname === '/' ? 'active-link' : ''}`}>Home</Link>
        {getShopLink()}
        <Link to='/About' className={`Link ${location.pathname === '/About' ? 'active-link' : ''}`}>About us</Link>
        <Link to='/Contact' className={`Link ${location.pathname === '/Contact' ? 'active-link' : ''}`}>Contact us</Link>
        <Link to='/Login' className={`Link ${location.pathname === '/Login' ? 'active-link' : ''}`}>Login</Link>
      </div>
    </div>
  );
}

export default Navbar;
