import React, { useState, useRef, useId } from 'react';
import { useNavigate } from 'react-router-dom';
import { useProducts } from '../hooks/useProducts';
import '../styles/AddProduct.css';

function AddProduct() {
  const navigate = useNavigate();
  const { addProduct } = useProducts();
  const formRef = useRef(null);

  // Using useId for form field IDs
  const nameId = useId();
  const priceId = useId();
  const descId = useId();
  const categoryId = useId();
  const stockId = useId();

  const [formData, setFormData] = useState({
    name: '',
    price: '',
    description: '',
    category: '',
    stock: ''
  });

  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors({ ...errors, [name]: '' });
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Product name is required';
    }

    if (!formData.price || formData.price <= 0) {
      newErrors.price = 'Price must be greater than 0';
    }

    if (!formData.description.trim()) {
      newErrors.description = 'Description is required';
    }

    if (!formData.category.trim()) {
      newErrors.category = 'Category is required';
    }

    if (!formData.stock || formData.stock < 0) {
      newErrors.stock = 'Stock cannot be negative';
    }

    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const newErrors = validateForm();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setSubmitting(true);

    try {
      const productData = {
        ...formData,
        price: parseFloat(formData.price),
        stock: parseInt(formData.stock)
      };

      await addProduct(productData);
      alert('Product added successfully!');
      navigate('/products');
    } catch (error) {
      alert('Failed to add product. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleReset = () => {
    setFormData({
      name: '',
      price: '',
      description: '',
      category: '',
      stock: ''
    });
    setErrors({});
  };

  return (
    <div className="add-product-container">
      <h1>Add New Product</h1>

      <form ref={formRef} onSubmit={handleSubmit} className="product-form">
        <div className="form-group">
          <label htmlFor={nameId}>Product Name:</label>
          <input
            type="text"
            id={nameId}
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Enter product name"
          />
          {errors.name && <span className="error">{errors.name}</span>}
        </div>

        <div className="form-group">
          <label htmlFor={priceId}>Price:</label>
          <input
            type="number"
            id={priceId}
            name="price"
            value={formData.price}
            onChange={handleChange}
            step="0.01"
            placeholder="0.00"
          />
          {errors.price && <span className="error">{errors.price}</span>}
        </div>

        <div className="form-group">
          <label htmlFor={descId}>Description:</label>
          <textarea
            id={descId}
            name="description"
            value={formData.description}
            onChange={handleChange}
            rows="4"
            placeholder="Enter product description"
          />
          {errors.description && <span className="error">{errors.description}</span>}
        </div>

        <div className="form-group">
          <label htmlFor={categoryId}>Category:</label>
          <input
            type="text"
            id={categoryId}
            name="category"
            value={formData.category}
            onChange={handleChange}
            placeholder="Enter category"
          />
          {errors.category && <span className="error">{errors.category}</span>}
        </div>

        <div className="form-group">
          <label htmlFor={stockId}>Stock Quantity:</label>
          <input
            type="number"
            id={stockId}
            name="stock"
            value={formData.stock}
            onChange={handleChange}
            placeholder="0"
          />
          {errors.stock && <span className="error">{errors.stock}</span>}
        </div>

        <div className="form-actions">
          <button type="submit" className="btn btn-primary" disabled={submitting}>
            {submitting ? 'Adding...' : 'Add Product'}
          </button>
          <button type="button" onClick={handleReset} className="btn btn-secondary">
            Reset Form
          </button>
        </div>
      </form>
    </div>
  );
}

export default AddProduct;
