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

function Dashboard() {
  const [stats, setStats] = useState({
    products: 0,
    users: 0,
    orders: 0,
    // sales: 0, // à ajouter plus tard si tu veux
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        const resProducts = await fetch('http://localhost:8080/api/admin/products/count');
        const dataProducts = await resProducts.json();

        const resUsers = await fetch('http://localhost:8080/api/admin/users/count');
        const dataUsers = await resUsers.json();

        const resOrders = await fetch('http://localhost:8080/api/admin/order/count');
        const dataOrders = await resOrders.json();

        setStats({
          products: dataProducts.countProduct,
          users: dataUsers.countUsers,
          orders: dataOrders.countOrders,
        });
      } catch (err) {
        console.error('Erreur dashboard:', err);
      }
    };

    fetchData();
  }, []);

  const chartData = {
    labels: ['Produits', 'Utilisateurs', 'Commandes'],
    datasets: [
      {
        label: 'Statistiques',
        data: [stats.products, stats.users, stats.orders],
        backgroundColor: ['#3498db', '#2ecc71', '#f1c40f'],
        borderRadius: 6,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    plugins: {
      legend: { position: 'top' },
      title: {
        display: true,
        text: 'Aperçu Statistiques Générales',
        font: {
          size: 18,
        },
      },
    },
  };

  return (
    <div className="dashboard-layout">
      <SiteBar />
      <div className="dashboard-main">
        <h1>👋 Bienvenue dans le Dashboard Admin</h1>

        <div className="dashboard-cards">
          <div className="card"><h3>🪑 Produits</h3><p>{stats.products}</p></div>
          <div className="card"><h3>👥 Utilisateurs</h3><p>{stats.users}</p></div>
          <div className="card"><h3>📦 Commandes</h3><p>{stats.orders}</p></div>
          {/* <div className="card"><h3>💰 Ventes</h3><p>{stats.sales} €</p></div> */}
        </div>

        <div className="chart-container">
          <Bar data={chartData} options={chartOptions} />
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
