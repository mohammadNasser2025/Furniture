const express = require('express');
const cors = require('cors');
const app = express();

// Middleware
app.use(cors({
  origin: 'http://localhost:3000',
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/api', require('./Route/userRoutes'));
app.use('/api/products', require('./Route/productRoutes'));
app.use('/api/categories', require('./Route/CategoryRoute'));
app.use('/api/admin', require('./Route/DashboardRoutes'));
app.use('/api/orders', require('./Route/OrderRoutes'));
app.use('/api/LoginAdmin', require('./Route/AdminRoute'));
app.use('/api/cart', require('./Route/AddToCartRoute'));
app.use('/api/purchase',require('./Route/PurchaseRoute'));
app.use('/api/wash-list',require('./Route/WashListeRoute'));
app.get('/', (req, res) => {
  res.send('✅ Backend fonctionne bien !');
});

// Middleware d'erreurs global
app.use((err, req, res, next) => {
  if (err.message) {
    console.error('❌ Erreur serveur:', err.message);
  }
  res.status(500).json({ message: 'Erreur interne du serveur', error: err.message });
});

// Fichiers statiques
app.use('/uploads', express.static('uploads'));

app.listen(8080, () => {
  console.log('✅ Serveur lancé sur http://localhost:8080');
});
