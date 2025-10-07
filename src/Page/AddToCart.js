import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useParams, useNavigate } from 'react-router-dom';
import '../Style/AddToCart.css';
import Navbar from '../component/Navbar';

function AddToCart() {
  const { userId } = useParams();
  const navigate = useNavigate();
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Vérifier l'identité de l'utilisateur
  useEffect(() => {
    const storedUserId = localStorage.getItem('userId');

    if (!storedUserId || !userId || userId !== storedUserId) {
      navigate('/Login');
    } else {
      axios.get(`http://localhost:8080/api/cart/${userId}`)
        .then(res => setCartItems(res.data))
        .catch(err => {
          console.error(err);
          setError('Erreur lors du chargement du panier.');
        })
        .finally(() => setLoading(false));
    }
  }, [userId, navigate]);

  // Calcul du total
  const getTotal = () => {
    return cartItems.reduce((total, item) => total + item.Prix * item.quantity, 0);
  };

  // Formater en euro
  const formatEuro = (value) => {
    return new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' }).format(value);
  };

  // Modifier la quantité
  const handleQuantityChange = (id, newQuantity) => {
    setCartItems(prevItems =>
      prevItems.map(item =>
        item.product_id === id ? { ...item, quantity: Number(newQuantity) } : item
      )
    );
  };

  // Valider l'achat
  const handleCheckout = () => {
    axios.post('http://localhost:8080/api/purchase', {
      userId: userId,
      items: cartItems
    })
    .then(() => {
      navigate(`/shop/${userId}`);
    })
    .catch(err => {
      console.error('Erreur lors de l’achat :', err);
      alert('❌ Erreur lors de la validation de l\'achat.');
    });
  };

  // Supprimer un article
  const handleDelete = (itemId) => {
    axios.delete(`http://localhost:8080/api/cart/${userId}/item/${itemId}`)
      .then(() => {
        setCartItems(prev => prev.filter(item => item.product_id !== itemId));
      })
      .catch(err => console.error(err));
  };

  return (
    <div>
      <Navbar />
      <div className="add-to-cart-container">
        <h1 className="title">🛒 Mon Panier</h1>

        {loading ? (
          <p>Chargement...</p>
        ) : error ? (
          <p className="error">{error}</p>
        ) : cartItems.length === 0 ? (
          <p>Votre panier est vide.</p>
        ) : (
          <>
            <div className="cart-items">
              {cartItems.map(item => (
                <div className="cart-item" key={item.id}>
                  <div className="item-details">
                    <h2>{item.NameProduit}</h2>
                    <p>Prix : {formatEuro(item.Prix)}</p>
                    <input
                      type="number"
                      min="1"
                      value={item.quantity}
                      onChange={(e) => handleQuantityChange(item.product_id, e.target.value)}
                    />
                    <p>Total : {formatEuro(item.Prix * item.quantity)}</p>
                    <button onClick={() => handleDelete(item.product_id)}>🗑 Supprimer</button>
                  </div>
                </div>
              ))}
            </div>

            <div className="cart-summary">
              <h2>Total Général : {formatEuro(getTotal())}</h2>
              <button onClick={handleCheckout} className="checkout-button">✅ Passer à la caisse</button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default AddToCart;
