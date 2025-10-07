import React, { useState, useEffect } from 'react';
import SiteBar from '../component/SiteBar';
import '../Style/AddProduct.css';

function AddProduct() {
  const [product, setProduct] = useState({
    name: '',
    category: '',
    price: ''
  });

  const [imageFile, setImageFile] = useState(null);
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    fetch('http://localhost:8080/api/categories')
      .then(res => res.json())
      .then(data => setCategories(data))
      .catch(err => console.error('Erreur chargement catégories:', err));
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setProduct(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append('name', product.name);
    formData.append('category', product.category);
    formData.append('price', product.price);
    formData.append('image', imageFile); // Le fichier image

    try {
      const response = await fetch('http://localhost:8080/api/products', {
        method: 'POST',
        body: formData
      });

      if (response.ok) {
        alert('Produit ajouté avec succès !');
        setProduct({ name: '', price: '', category: '' });
        setImageFile(null);
      } else {
        const errorData = await response.json();
        alert(`Erreur lors de l’ajout du produit : ${errorData.message}`);
      }
    } catch (error) {
      console.error('Erreur serveur :', error);
      alert('Erreur serveur.');
    }
  };

  return (
    <div className="AddProduct">
      <SiteBar />
      <div className="main-content">
        <h2>Add New Product</h2>
        <form className="add-product-form" onSubmit={handleSubmit}>
          <label>
            Category:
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
            Price:
            <input
              type="number"
              name="price"
              value={product.price}
              onChange={handleChange}
              required
            />
          </label>

          <label>
            Image:
            <input
              type="file"
              accept="image/*"
              onChange={(e) => setImageFile(e.target.files[0])}
              required
            />
          </label>

          <label>
            Name:
            <input
              type="text"
              name="name"
              value={product.name}
              onChange={handleChange}
              required
            />
          </label>

          <button type="submit">Add Product</button>
        </form>
      </div>
    </div>
  );
}

export default AddProduct;

