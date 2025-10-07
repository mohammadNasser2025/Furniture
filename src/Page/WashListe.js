import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useParams, useNavigate } from 'react-router-dom';
import '../Style/AddToCart.css';
import Navbar from '../component/Navbar';

function WashListe() {
  const { userId } = useParams();
  const navigate = useNavigate();
  const [washItems, setWashItems] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  // Vérifier si l'utilisateur est authentifié
  useEffect(() => {
    const storedUserId = localStorage.getItem('userId');

    if (!storedUserId || !userId || userId !== storedUserId) {
      navigate('/Login');
    } else {
      axios.get(`http://localhost:8080/api/wash-list/${userId}`)
        .then(response => {
          setWashItems(response.data);
        })
        .catch(err => {
          console.error('Erreur :', err);
          setError('Erreur lors du chargement de la liste.');
        })
        .finally(() => setLoading(false));
    }
  }, [userId, navigate]);

  // Supprimer un article de la liste
  const handleDelete = (itemId) => {
    axios.delete(`http://localhost:8080/api/wash-list/${itemId}`)
      .then(() => {
        setWashItems(prev => prev.filter(item => item.id !== itemId));
      })
      .catch(err => console.error('Erreur lors de la suppression :', err));
  };

  return (
    <div>
      <Navbar />
      <div className="add-to-cart-container">
        <h1 className="title">❤️ Ma liste d'envies</h1>

        {loading ? (
          <p>Chargement...</p>
        ) : error ? (
          <p className="error">{error}</p>
        ) : washItems.length === 0 ? (
          <p>Votre liste est vide.</p>
        ) : (
          <div className="cart-items">
            {washItems.map(item => (
              <div className="cart-item" key={item.id}>
                <div className="item-details">
                  <h2>{item.NameProduit}</h2>
                  <p>Prix : {item.Prix} €</p>
                  <p>Ajouté le : {new Date(item.created_at).toLocaleDateString()}</p>
                  <button onClick={() => handleDelete(item.id)}>🗑 Supprimer</button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default WashListe;
