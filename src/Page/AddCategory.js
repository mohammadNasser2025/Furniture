import React, { useState } from 'react';
import SiteBar from '../component/SiteBar';
import '../Style/AddCategory.css';

function AddCategory() {
  const [categoryName, setCategoryName] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (categoryName.trim() === '') {
      setMessage('Le nom de la catégorie est requis.');
      return;
    }

    try {
      const response = await fetch('http://localhost:8080/api/categories', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: categoryName })
      });

      if (!response.ok) {
        throw new Error('Erreur lors de l\'ajout');
      }

      const data = await response.json();
      setMessage(data.message || 'Catégorie ajoutée avec succès !');
      setCategoryName('');
    } catch (error) {
      console.error('Erreur :', error);
      setMessage('Une erreur est survenue.');
    }
  };

  return (
    <div className="AddCategoryPage">
      <SiteBar />
      <div className="main-content">
        <h2>Ajouter une catégorie</h2>

        <form className="category-form" onSubmit={handleSubmit}>
          <label htmlFor="category">Nom de la catégorie :</label>
          <input
            type="text"
            id="category"
            value={categoryName}
            onChange={(e) => setCategoryName(e.target.value)}
            placeholder="Ex : Chaises, Tables..."
          />

          <button type="submit">Ajouter</button>
        </form>

        {message && <p className="success-message">{message}</p>}
      </div>
    </div>
  );
}

export default AddCategory;
