import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import '../Style/siteBar.css';
import { MdDashboard, MdAddShoppingCart } from 'react-icons/md';
import { FaTag, FaShoppingCart, FaSignOutAlt } from 'react-icons/fa';

const SiteBar = () => {
  const navigate = useNavigate();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleLogout = () => {
    setIsModalOpen(true); // Ouvre le modal
  };

  const confirmLogout = () => {
    setIsModalOpen(false);
    navigate('/admin-login');
  };

  const cancelLogout = () => {
    setIsModalOpen(false);
  };

  return (
    <div className='SiteBar'>
      <div>
        <h3>Admin Panel</h3>
      </div>
      <div className='Div-Link-Admin'>
        <Link to='/dashboard' className='link-Admin'><MdDashboard /> Dashboard</Link>
        <Link to='/Admin-category' className='link-Admin'><FaTag /> Categorie</Link>
        <Link to='/Admin-order' className='link-Admin'><FaShoppingCart /> Commande</Link>
        <Link to='/Product-Admin' className='link-Admin'><MdAddShoppingCart /> Produit</Link>

        <span className='link-Admin' onClick={handleLogout} style={{ cursor: 'pointer' }}>
          <FaSignOutAlt /> Logout
        </span>
      </div>

      {/* Modal de confirmation */}
      {isModalOpen && (
        <div className='modal-overlay'>
          <div className='modal'>
            <p>Êtes-vous sûr de vouloir vous déconnecter ?</p>
            <div className='modal-buttons'>
              <button onClick={confirmLogout}>Oui</button>
              <button onClick={cancelLogout}>Non</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SiteBar;
