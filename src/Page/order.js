import React, { useEffect, useState } from 'react';
import SiteBar from '../component/SiteBar';
import '../Style/order.css';
import { FaTrash } from 'react-icons/fa';
import axios from 'axios';

function Order() {
  const [orders, setOrders] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [orderToDelete, setOrderToDelete] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const ordersPerPage = 9;

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = () => {
    axios.get('http://localhost:8080/api/orders')
      .then((res) => setOrders(res.data))
      .catch((err) => {
        console.error('Erreur lors de la récupération des commandes:', err);
      });
  };

  const confirmDelete = (id) => {
    setOrderToDelete(id);
    setShowModal(true);
  };

  const handleDeleteConfirmed = () => {
    axios.delete(`http://localhost:8080/api/orders/${orderToDelete}`)
      .then(() => {
        setOrders(prevOrders => prevOrders.filter(order => order.id !== orderToDelete));
        setShowModal(false);
        setOrderToDelete(null);
      })
      .catch((err) => {
        console.error('Erreur lors de la suppression :', err.response ? err.response.data : err);
        setShowModal(false);
      });
  };

  const handleCancel = () => {
    setShowModal(false);
    setOrderToDelete(null);
  };

  // 🔢 Pagination
  const indexOfLastOrder = currentPage * ordersPerPage;
  const indexOfFirstOrder = indexOfLastOrder - ordersPerPage;
  const currentOrders = orders.slice(indexOfFirstOrder, indexOfLastOrder);
  const totalPages = Math.ceil(orders.length / ordersPerPage);

  const handlePageChange = (pageNumber) => setCurrentPage(pageNumber);

  return (
    <div className="Users">
      <SiteBar />
      <div className="main-content">
        <h2>📦 Orders</h2>
        <table className="orders-table">
          <thead>
            <tr>
              <th>Order ID</th>
              <th>Customer ID</th>
              <th>Product ID</th>
              <th>Quantity</th>
              <th>Price</th>
              <th>Nom de Produit</th>
              <th>Total</th>
              <th>Added At</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {currentOrders.length > 0 ? (
              currentOrders.map((order) => (
                <tr key={order.id}>
                  <td>{order.id}</td>
                  <td>{order.user_id}</td>
                  <td>{order.product_id}</td>
                  <td>{order.quantity}</td>
                  <td>{order.Prix}</td>
                  <td>{order.NameProduit}</td>
                  <td>{order.total}</td>
                  <td>{order.purchased_at}</td>
                  <td className="action-buttons">
                    <button
                      title="Supprimer"
                      className="cancel-btn"
                      onClick={() => confirmDelete(order.id)}
                    >
                      <FaTrash id='delete' color="#dc3545" />
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="8" style={{ textAlign: 'center' }}>Aucune commande trouvée.</td>
              </tr>
            )}
          </tbody>
        </table>

        {/* Pagination */}
        <div className="pagination">
          {Array.from({ length: totalPages }, (_, i) => (
            <button
              key={i + 1}
              onClick={() => handlePageChange(i + 1)}
              className={currentPage === i + 1 ? 'active-page' : ''}
            >
              {i + 1}
            </button>
          ))}
        </div>
      </div>

      {showModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h3>🗑️ Confirmer la suppression</h3>
            <p>Êtes-vous sûr de vouloir supprimer cette commande ?</p>
            <div className="modal-buttons">
              <button className="btn-confirm" onClick={handleDeleteConfirmed}>Oui, Supprimer</button>
              <button className="btn-cancel" onClick={handleCancel}>Annuler</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Order;
