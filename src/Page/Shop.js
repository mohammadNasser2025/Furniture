import React, { useState, useEffect } from 'react';
import '../Style/Shop.css';
import ShopItem from '../component/ShopItem.js';
import Navbar from '../component/Navbar';
import { useParams } from 'react-router-dom';

function Shop() {
  const { userId } = useParams(); // Lire l'id depuis l'URL
  const [products, setProducts] = useState([]);
  const [searchText, setSearchText] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    fetch('http://localhost:8080/api/categories')
      .then(res => res.json())
      .then(data => setCategories(data))
      .catch(err => console.error('Erreur chargement catégories:', err));
  }, []);

  useEffect(() => {
    fetch('http://localhost:8080/api/products')
      .then(res => {
        if (!res.ok) throw new Error('Erreur de récupération');
        return res.json();
      })
      .then(data => setProducts(data))
      .catch(err => console.error('Erreur chargement produits:', err));
  }, []);

  const filteredItems = products.filter(item => {
    const matchCategory =
      selectedCategory === 'all' || item.Id_Category === parseInt(selectedCategory);
    const matchSearch = item.Nom.toLowerCase().includes(searchText.toLowerCase());
    return matchCategory && matchSearch;
  });

  return (
    <div>
      <Navbar />

      <div className='div-Controller'>
        <div className='category-buttons'>
          <button
            onClick={() => setSelectedCategory('all')}
            className={selectedCategory === 'all' ? 'active' : ''}
          >
            Tous
          </button>

          {categories.map((cat) => (
            <button
              key={cat.Id}
              onClick={() => setSelectedCategory(cat.Id.toString())}
              className={selectedCategory === cat.Id.toString() ? 'active' : ''}
            >
              {cat.Categorie}
            </button>
          ))}
        </div>
      </div>

      <div className='menu'>
        <div className='MenuList'>
          {filteredItems.map((item) => (
            <ShopItem
              key={item.Id}
              image={`http://localhost:8080/uploads/${item.Photo}`}
              name={item.Nom}
              price={item.Price}
              id={item.Id}
              userId={userId}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default Shop;
