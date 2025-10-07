import './App.css';
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './Page/Home.js';
import Shop from './Page/Shop.js';
import Product from './Page/Product.js';
import Contact from './Page/Contact.js';
import About from './Page/About.js';
import Users from './Page/Users.js';
import Order from './Page/order.js';
import UpdateUser from './Page/UpdateUser.js';
import UpdateOrder from './Page/updateOrder.js';
import ProductAdmin from './Page/ProductAdmin.js';
import AddProduct from './Page/AddProduct.js';
import EditProduct from './Page/EditProduct.js';
import DashBoard from './Page/Dashboard.js';
import Login from './Page/Login.js';
import Registre from './Page/Registre.js';
import Categorie from './Page/Categorie';
import AddCategory from './Page/AddCategory.js';
import EditCategorie from './Page/editCategory.js';
import LoginAdmin from './Page/LoginAdmin.js';
import AddToCart from './Page/AddToCart.js';
import WashListe from './Page/WashListe.js'
function App() {
  return (
    <div className="App">
      <Router>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/:userId" element={<Home />} />
          <Route path="/Wash/:userId" element={<WashListe/>}/>
          <Route path="/shop" element={<Shop />} /> {/* route dynamique */}
          <Route path="/shop/:userId" element={<Shop />} /> {/* route dynamique */}
          <Route path="/product" element={<Product />} />
          <Route path="/about" element={<About />} />
          <Route path="/about/:userId" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/contact/:userId" element={<Contact />} />

          <Route path="/Login" element={<Login />} />
          <Route path="/Register" element={<Registre />} />
          <Route path="/cart-Item/:userId" element={<AddToCart />} />

          {/* Admin Routes */}
          <Route path="/Admin-users" element={<Users />} />
          <Route path="/Admin-order" element={<Order />} />
          <Route path="/UpdateUser" element={<UpdateUser />} />
          <Route path="/update-order" element={<UpdateOrder />} />
          <Route path="/Product-Admin" element={<ProductAdmin />} />
          <Route path="/add-product" element={<AddProduct />} />
          <Route path="/edit-product/:id" element={<EditProduct />} />
          <Route path="/dashboard" element={<DashBoard />} />
          <Route path="/Admin-category" element={<Categorie />} />
          <Route path="/Add-Category" element={<AddCategory />} />
          <Route path="/edit-categorie/:id" element={<EditCategorie />} />
          <Route path="/admin-Login" element={<LoginAdmin />} />
        </Routes>
      </Router>
    </div>
  );
}

export default App;
