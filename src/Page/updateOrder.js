import React, { useState, useEffect } from 'react';
import SiteBar from '../component/SiteBar';
import '../Style/UpdateOrder.css'; 

function UpdateOrder() {
  return (
    <div className="UpdateOrder">
      <SiteBar />
      <div className="main-content">
        <h2>Update Order</h2>
        <form className="order-form" >
          <div className="form-group">
            <label>Order ID</label>
            <input
              type="text"
              name="orderId"
             value=""
              required
            />
          </div>

          <div className="form-group">
            <label>Customer Name</label>
            <input
              type="text"
              name="customerName"
              value=""
              required
            />
          </div>

          <div className="form-group">
            <label>Product</label>
            <input
              type="text"
              name="product"
              value=""
              required
            />
          </div>

          

          <button type="submit" className="update-btn">Update Order</button>
        </form>
      </div>
    </div>
  );
}

export default UpdateOrder;
