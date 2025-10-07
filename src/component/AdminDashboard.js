import React, { useEffect, useState } from 'react';
import SiteBar from '../component/SiteBar';
import '../Style/Dashboard.css';
import { Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
} from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

function AdminDashboard() {
  const [stats, setStats] = useState({
    products: 10,
    users:30,
    orders: 20,
    sales: 5,
  });

  useEffect(() => {
    fetch('http://localhost:5000/api/admin/dashboard')
      .then((res) => res.json())
      .then((data) => setStats(data))
      .catch((err) => console.error('Erreur dashboard:', err));
  }, []);

  // Préparer les données du graphique
  const chartData = {
    labels: ['Produits', 'Utilisateurs', 'Commandes', 'Ventes (€)'],
    datasets: [
      {
        label: 'Statistiques',
        data: [stats.products, stats.users, stats.orders, stats.sales],
        backgroundColor: ['#3498db', '#2ecc71', '#f1c40f', '#e74c3c'],
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top',
      },
      title: {
        display: true,
        text: 'Aperçu Statistiques Générales',
      },
    },
  };

  return (
    <div className="dashboard-layout">
      <SiteBar />

      <div className="dashboard-main">
        <h1>👋 Bienvenue dans le Dashboard Admin</h1>

        <div className="dashboard-cards">
          <div className="card">
            <h3>🪑 Produits</h3>
            <p>{stats.products}</p>
          </div>
          <div className="card">
            <h3>👥 Utilisateurs</h3>
            <p>{stats.users}</p>
          </div>
          <div className="card">
            <h3>📦 Commandes</h3>
            <p>{stats.orders}</p>
          </div>
          <div className="card">
            <h3>💰 Ventes</h3>
            <p>{stats.sales} €</p>
          </div>
        </div>

        {/* SECTION GRAPHIQUE */}
        <div className="chart-container">
          <Bar data={chartData} options={chartOptions} />
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;
