import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import SiteBar from '../component/SiteBar';

function EditCategory() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [categoryName, setCategoryName] = useState('');
  const [message, setMessage] = useState('');

  // Charger les données existantes
  useEffect(() => {
    fetch(`http://localhost:8080/api/categories/${id}`)
      .then(res => res.json())
      .then(data => {
        if (!data || !data.Categorie) {
          throw new Error("Nom de la catégorie non trouvé.");
        }
        setCategoryName(data.Categorie);
      })
      .catch(err => {
        console.error("Erreur chargement catégorie :", err);
        setMessage("Erreur lors du chargement de la catégorie.");
      });
  }, [id]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (categoryName.trim() === '') {
      setMessage("Le nom de la catégorie est requis.");
      return;
    }

    fetch(`http://localhost:8080/api/categories/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ name: categoryName }),
    })
      .then(res => {
        if (!res.ok) {
          return res.json().then(data => {
            throw new Error(data.message || "Erreur inconnue");
          });
        }
        return res.json();
      })
      .then(() => {
        setMessage("Catégorie mise à jour avec succès !");
        setTimeout(() => navigate('/Admin-category'), 1500);
      })
      .catch(err => {
        console.error("Erreur mise à jour :", err.message);
        setMessage(`Erreur : ${err.message}`);
      });
  };

  return (
    <div className="AddCategoryPage">
      <SiteBar />
      <div className="main-content">
        <h2>Modifier une catégorie</h2>
        <form className="category-form" onSubmit={handleSubmit}>
          <label htmlFor="category">Nom de la catégorie :</label>
          <input
            type="text"
            id="category"
            value={categoryName}
            onChange={(e) => setCategoryName(e.target.value)}
            placeholder="Nom de la catégorie"
          />
          <button type="submit">Modifier</button>
        </form>
        {message && <p className="success-message">{message}</p>}
      </div>
    </div>
  );
}

export default EditCategory;
