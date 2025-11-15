import React, { useState, useContext } from 'react';
import { ProductsContext } from '../pages/Products';
import '../styles/ProductCard.css';

function ProductCard({ product }) {
  const { editingId, handleEdit, handleSave, handleCancel } = useContext(ProductsContext);
  const isEditing = editingId === product.id;

  const [editedData, setEditedData] = useState({
    name: product.name,
    price: product.price,
    description: product.description,
    category: product.category,
    stock: product.stock
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setEditedData({
      ...editedData,
      [name]: value
    });
  };

  const onSave = () => {
    const updates = {
      ...editedData,
      price: parseFloat(editedData.price),
      stock: parseInt(editedData.stock)
    };
    handleSave(product.id, updates);
  };

  const onCancel = () => {
    setEditedData({
      name: product.name,
      price: product.price,
      description: product.description,
      category: product.category,
      stock: product.stock
    });
    handleCancel();
  };

  return (
    <div className="product-card">
      {isEditing ? (
        <div className="product-edit-mode">
          <div className="edit-field">
            <label>Name:</label>
            <input
              type="text"
              name="name"
              value={editedData.name}
              onChange={handleChange}
            />
          </div>

          <div className="edit-field">
            <label>Price:</label>
            <input
              type="number"
              name="price"
              value={editedData.price}
              onChange={handleChange}
              step="0.01"
            />
          </div>

          <div className="edit-field">
            <label>Description:</label>
            <textarea
              name="description"
              value={editedData.description}
              onChange={handleChange}
              rows="3"
            />
          </div>

          <div className="edit-field">
            <label>Category:</label>
            <input
              type="text"
              name="category"
              value={editedData.category}
              onChange={handleChange}
            />
          </div>

          <div className="edit-field">
            <label>Stock:</label>
            <input
              type="number"
              name="stock"
              value={editedData.stock}
              onChange={handleChange}
            />
          </div>

          <div className="card-actions">
            <button onClick={onSave} className="btn-save">Save</button>
            <button onClick={onCancel} className="btn-cancel">Cancel</button>
          </div>
        </div>
      ) : (
        <div className="product-view-mode">
          <h3>{product.name}</h3>
          <p className="product-price">${product.price.toFixed(2)}</p>
          <p className="product-description">{product.description}</p>
          <p className="product-category">Category: {product.category}</p>
          <p className="product-stock">
            Stock: {product.stock}
            {product.stock < 10 && <span className="low-stock"> (Low Stock)</span>}
          </p>

          <div className="card-actions">
            <button onClick={() => handleEdit(product.id)} className="btn-edit">
              Edit Product
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default ProductCard;
