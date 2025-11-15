import React, { useState, useContext, createContext } from 'react';
import { useProducts } from '../hooks/useProducts';
import ProductCard from '../components/ProductCard';
import SearchBar from '../components/SearchBar';
import '../styles/Products.css';

// Create context for products (demonstrating useContext)
export const ProductsContext = createContext();

function Products() {
  const { products, loading, error, updateProduct } = useProducts();
  const [searchTerm, setSearchTerm] = useState('');
  const [editingId, setEditingId] = useState(null);

  // Filter products based on search term
  const filteredProducts = products.filter(product =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    product.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
    product.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleSearch = (term) => {
    setSearchTerm(term);
  };

  const handleEdit = (productId) => {
    setEditingId(productId);
  };

  const handleSave = async (productId, updates) => {
    try {
      await updateProduct(productId, updates);
      setEditingId(null);
      alert('Product updated successfully!');
    } catch (error) {
      alert('Failed to update product');
    }
  };

  const handleCancel = () => {
    setEditingId(null);
  };

  if (loading) {
    return <div className="loading">Loading products...</div>;
  }

  if (error) {
    return <div className="error">Error: {error}</div>;
  }

  return (
    <ProductsContext.Provider value={{ editingId, handleEdit, handleSave, handleCancel }}>
      <div className="products-container">
        <h1>Product Management</h1>

        <SearchBar onSearch={handleSearch} />

        <div className="products-info">
          <p>Total Products: {products.length}</p>
          {searchTerm && (
            <p>Showing {filteredProducts.length} results for "{searchTerm}"</p>
          )}
        </div>

        {filteredProducts.length === 0 ? (
          <div className="no-products">
            <p>No products found.</p>
          </div>
        ) : (
          <div className="products-grid">
            {filteredProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </ProductsContext.Provider>
  );
}

export default Products;
