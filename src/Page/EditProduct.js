import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import SiteBar from '../component/SiteBar';
import '../Style/EditProduct.css';

function EditProduct() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState({
    name: '',
    price: '',
    category: '',
    image: ''
  });
  const [imageFile, setImageFile] = useState(null);
  const [categories, setCategories] = useState([]);

  // Charger les catégories
  useEffect(() => {
    fetch('http://localhost:8080/api/categories')
      .then(res => res.json())
      .then(data => setCategories(data))
      .catch(err => console.error('Erreur chargement catégories:', err));
  }, []);

  // Charger les infos du produit
  useEffect(() => {
    fetch(`http://localhost:8080/api/products/${id}`)
      .then(res => res.json())
      .then(data => {
        if (data.length > 0) {
          setProduct({
            name: data[0].Nom,
            price: data[0].Price,
            category: data[0].Id_Category,
            image: data[0].Photo
          });
        }
      })
      .catch(error => {
        console.error('Erreur récupération produit:', error);
      });
  }, [id]);

  // Gérer les inputs
  const handleChange = (e) => {
    const { name, value } = e.target;
    setProduct(prev => ({ ...prev, [name]: value }));
  };

  // Soumettre le formulaire
  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append('name', product.name);
    formData.append('price', product.price);
    formData.append('category', product.category);

    if (imageFile) {
      formData.append('image', imageFile);
    } else {
      formData.append('image', product.image); // garde l’ancienne si aucune nouvelle
    }

    try {
      const response = await fetch(`http://localhost:8080/api/products/${id}`, {
        method: 'PUT',
        body: formData
      });

      const text = await response.text(); // On récupère le texte brut
      let data;

      try {
        data = JSON.parse(text); // On tente de parser
      } catch (err) {
        console.error('❌ Réponse non JSON (probablement HTML):', text);
        throw new Error('Erreur serveur inattendue');
      }

      if (!response.ok) throw new Error(data.message || 'Erreur lors de la mise à jour');

      alert('✅ Produit mis à jour avec succès');
      navigate('/Product-Admin');
    } catch (error) {
      console.error('❌ Erreur mise à jour:', error);
      alert(error.message);
    }
  };

  return (
    <div className="EditProduct">
      <SiteBar />
      <div className="main-content">
        <h2>Modifier le produit (ID: {id})</h2>
        <form
          className="edit-product-form"
          onSubmit={handleSubmit}
          encType="multipart/form-data"
        >
          <label>
            Nom :
            <input type="text" name="name" value={product.name} onChange={handleChange} required />
          </label>

          <label>
            Prix (€) :
            <input type="number" name="price" value={product.price} onChange={handleChange} required />
          </label>

          <label>
            Catégorie :
            <select
              name="category"
              value={product.category}
              onChange={handleChange}
              required
            >
              <option value="">-- Sélectionnez une catégorie --</option>
              {categories.map((cat) => (
                <option key={cat.Id} value={cat.Id}>
                  {cat.Categorie}
                </option>
              ))}
            </select>
          </label>

          <label>
            Image actuelle :
            <br />
            {product.image && (
              <img
                src={`http://localhost:8080/uploads/${product.image}`}
                alt="Produit"
                className="preview-image"
              />
            )}
          </label>

          <label>
            Nouvelle image :
            <input
              type="file"
              accept="image/*"
              onChange={(e) => setImageFile(e.target.files[0])}
            />
          </label>

          <button type="submit">💾 Enregistrer les modifications</button>
        </form>
      </div>
    </div>
  );
}

export default EditProduct;
