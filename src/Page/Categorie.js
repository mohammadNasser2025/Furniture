import React, { useState, useEffect } from 'react';
import SiteBar from '../component/SiteBar';
import { FaPlus, FaTag, FaTrash, FaEdit } from 'react-icons/fa';
import '../Style/Categorie.css';
import { Link } from 'react-router-dom';

function Categorie() {
  const [categories, setCategories] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [selectedId, setSelectedId] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [categoriesPerPage] = useState(21); // Nombre d'éléments par page

  useEffect(() => {
    fetch('http://localhost:8080/api/categories')
      .then((res) => res.json())
      .then((data) => setCategories(data))
      .catch((err) => console.error('Erreur fetch catégories :', err));
  }, []);

  const handleDelete = () => {
    fetch(`http://localhost:8080/api/categories/${selectedId}`, {
      method: 'DELETE',
    })
      .then((res) => {
        if (res.ok) {
          setCategories(categories.filter(cat => cat.Id !== selectedId));
        } else {
          console.error('Erreur lors de la suppression');
        }
        setShowModal(false);
        setSelectedId(null);
      })
      .catch((err) => {
        console.error('Erreur requête DELETE :', err);
        setShowModal(false);
        setSelectedId(null);
      });
  };

  const openModal = (id) => {
    setSelectedId(id);
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setSelectedId(null);
  };

  // ✅ Pagination logic
  const indexOfLast = currentPage * categoriesPerPage;
  const indexOfFirst = indexOfLast - categoriesPerPage;
  const currentCategories = categories.slice(indexOfFirst, indexOfLast);
  const totalPages = Math.ceil(categories.length / categoriesPerPage);

  const goToPage = (page) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  return (
    <div className="CategoriePage">
      <SiteBar />
      <div className="main-content">
        <div className="categorie-header">
          <h2>Catégories</h2>
          <Link to='/Add-Category' className="add-category-btn">
            <FaPlus /> Ajouter une catégorie
          </Link>
        </div>

        <div className="categorie-list">
          {currentCategories.length > 0 ? (
            currentCategories.map((cat) => (
              <div key={cat.Id} className="categorie-card">
                <FaTag className="cat-icon" />
                <span>{cat.Categorie}</span>
                <div className="actions">
                  <Link to={`/edit-categorie/${cat.Id}`} className="edit-btn">
                    <FaEdit />
                  </Link>
                  <button className="delete-btn" onClick={() => openModal(cat.Id)}>
                    <FaTrash />
                  </button>
                </div>
              </div>
            ))
          ) : (
            <p>Aucune catégorie trouvée.</p>
          )}
        </div>

        {/* ✅ Pagination buttons */}
        {totalPages > 1 && (
          <div className="pagination-controls">
            <button
              onClick={() => goToPage(currentPage - 1)}
              disabled={currentPage === 1}
              className="pagination-button"
            >
              Précédent
            </button>

            {Array.from({ length: totalPages }, (_, index) => (
              <button
                key={index + 1}
                onClick={() => goToPage(index + 1)}
                className={`pagination-button ${currentPage === index + 1 ? 'active' : ''}`}
              >
                {index + 1}
              </button>
            ))}

            <button
              onClick={() => goToPage(currentPage + 1)}
              disabled={currentPage === totalPages}
              className="pagination-button"
            >
              Suivant
            </button>
          </div>
        )}
      </div>

      {/* ✅ Modal de confirmation */}
      {showModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <p>⚠️ Êtes-vous sûr de vouloir supprimer cette catégorie ?</p>
            <div className="modal-buttons">
              <button className="btn-confirm" onClick={handleDelete}>Oui, supprimer</button>
              <button className="btn-cancel" onClick={closeModal}>Annuler</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Categorie;
