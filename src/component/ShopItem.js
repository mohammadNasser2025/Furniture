import React, { useState } from 'react';
import '../Style/furnitureItem.css';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import { FaSearch, FaRegHeart, FaShoppingCart } from 'react-icons/fa';

import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function ShopItem({ image, name, price, id, userId }) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const navigate = useNavigate();
  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  const handleQuantityChange = (e) => {
    setQuantity(Number(e.target.value));
  };
  const AddWashe = async () => {
    const WashData = {
      userId,
      productId: id,
      nameProduit: name,
      prix: price,
    }
     try {
      const response = await axios.post('http://localhost:8080/api/wash-list', WashData);
      console.log('Réponse:', response.data);
    } catch (error) {
      alert('❌ Erreur lors de l\'ajout au Wash Liste .');
    }
  }
  const handleAddToCart = async () => {
    if (!userId) {
      navigate('/Login');
      return;
    }
    const payload = {
      userId,
      productId: id,
      nameProduit: name,
      prix: price,
      quantity
    };

    console.log('Payload à envoyer au backend :', payload);

    try {
      const response = await axios.post('http://localhost:8080/api/cart', payload);
      console.log('Réponse:', response.data);
      closeModal();
    } catch (error) {
      alert('❌ Erreur lors de l\'ajout au panier.');
    }
  };

  return (
    <div className='menuItem'>
      <div className='img' style={{ backgroundImage: `url(${image})` }}> 
        <div className='ln'>
          <button id='btn-Wishe' onClick={AddWashe}>
              <FaRegHeart className='icons-log'/>
          </button>
        </div>
      </div>
      <div className='info-Product'>
        <div className='inf1'>
          <h1 className='NamProduct p'>{name}</h1>
          <p className='PriceProduct p'>${price}</p>
        </div>
        <div className='shopCart'>
          <ShoppingCartIcon id='iconShop' onClick={openModal} />
        </div>
      </div>

      {isModalOpen && (
        <div className='modal'>
          <div className='modal-content'>
            <span className='close' onClick={closeModal}>&times;</span>
            <h2>Ajouter au panier</h2>
            <p><strong>Produit:</strong> {name}</p>
            <p><strong>Prix:</strong> ${price}</p>

            <div className="quantity-container">
              <label htmlFor="quantity">Quantité :</label>
              <input
                type="number"
                id="quantity"
                name="quantity"
                min="1"
                value={quantity}
                onChange={handleQuantityChange}
              />
            </div>

            <button className='goToCartBtn' onClick={handleAddToCart}>
              Ajouter au panier
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default ShopItem;
