import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/Home.css';

function Home() {
  return (
    <div className="home-container">
      <h1>E-Commerce Admin Portal</h1>
      <div className="welcome-section">
        <p>Welcome to the administrator dashboard for managing your online store.</p>
        <p>This portal allows you to:</p>
        <ul>
          <li>View all products in your inventory</li>
          <li>Add new products to your catalog</li>
          <li>Update product information and pricing</li>
          <li>Search and filter products easily</li>
        </ul>
      </div>

      <div className="quick-links">
        <h2>Quick Actions</h2>
        <div className="button-group">
          <Link to="/products" className="btn btn-primary">
            View Products
          </Link>
          <Link to="/add-product" className="btn btn-secondary">
            Add New Product
          </Link>
        </div>
      </div>

      <div className="info-section">
        <h3>Getting Started</h3>
        <p>Use the navigation menu above to access different sections of the admin portal.</p>
      </div>
    </div>
  );
}

export default Home;
