import React, { useEffect, useState } from 'react';
import SiteBar from '../component/SiteBar';
import '../Style/ProductAdmin.css';
import { FaEdit, FaTrash, FaPlus } from 'react-icons/fa';
import { Link } from 'react-router-dom';

function ProductAdmin() {
  const [allProducts, setAllProducts] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [selectedProductId, setSelectedProductId] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const limit = 4; // Nombre d'éléments par page

  const totalPages = Math.ceil(allProducts.length / limit);

  useEffect(() => {
    fetch('http://localhost:8080/api/products')
      .then(res => {
        if (!res.ok) throw new Error('Erreur lors du chargement des produits');
        return res.json();
      })
      .then(data => {
        setAllProducts(data);
      })
      .catch(error => {
        console.error('Erreur :', error);
        alert("Impossible de récupérer les produits depuis le serveur.");
      });
  }, []);

  const confirmDelete = (id) => {
    setSelectedProductId(id);
    setShowModal(true);
  };

  const handleConfirmDelete = () => {
    fetch(`http://localhost:8080/api/products/${selectedProductId}`, {
      method: 'DELETE',
    })
      .then((res) => {
        if (!res.ok) {
          return res.json().then(error => {
            throw new Error(error.sqlError || 'Erreur lors de la suppression');
          });
        }
        setAllProducts(prev => prev.filter(product => product.Id !== selectedProductId));
        setShowModal(false);
        alert('✅ Produit supprimé avec succès');
      })
      .catch(error => {
        console.error('Erreur suppression :', error);
        alert("❌ Erreur : " + error.message);
      });
  };

  const closeModal = () => {
    setShowModal(false);
    setSelectedProductId(null);
  };

  const goToPage = (page) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  // Découpe locale des produits affichés
  const paginatedProducts = allProducts.slice((currentPage - 1) * limit, currentPage * limit);

  return (
    <div className="ProductAdmin">
      <SiteBar />
      <div className="main-content">
        <div className="header">
          <h2>Gestion des Produits</h2>
          <Link to="/add-product" className="add-btn"><FaPlus /> Ajouter un produit</Link>
        </div>

        <table className="product-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Image</th>
              <th>Nom</th>
              <th>Prix (€)</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {paginatedProducts.map((product) => (
              <tr key={product.Id}>
                <td>{product.Id}</td>
                <td>
                  <img
                    src={`http://localhost:8080/uploads/${product.Photo}`}
                    alt={product.Nom}
                    className="product-image"
                  />
                </td>
                <td>{product.Nom}</td>
                <td>{parseFloat(product.Price).toFixed(2)}</td>
                <td className="action-buttons">
                  <Link to={`/edit-product/${product.Id}`} className="edit-btn"><FaEdit /></Link>
                  <button onClick={() => confirmDelete(product.Id)} className="delete-btn"><FaTrash /></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Pagination Controls */}
        <div className="pagination-controls">
          <button onClick={() => goToPage(currentPage - 1)} disabled={currentPage === 1}>Précédent</button>
          <span>Page {currentPage} sur {totalPages}</span>
          <button onClick={() => goToPage(currentPage + 1)} disabled={currentPage === totalPages}>Suivant</button>
        </div>
      </div>

      {/* Modal de confirmation */}
      {showModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h3>❗ Confirmation</h3>
            <p>Voulez-vous vraiment supprimer ce produit ?</p>
            <div className="modal-buttons">
              <button className="btn-confirm" onClick={handleConfirmDelete}>Oui, supprimer</button>
              <button className="btn-cancel" onClick={closeModal}>Annuler</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default ProductAdmin;
