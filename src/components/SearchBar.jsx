import React, { useState } from 'react';
import '../styles/SearchBar.css';

function SearchBar({ onSearch }) {
  const [searchInput, setSearchInput] = useState('');

  const handleChange = (e) => {
    const value = e.target.value;
    setSearchInput(value);
    onSearch(value);
  };

  const handleClear = () => {
    setSearchInput('');
    onSearch('');
  };

  return (
    <div className="search-bar">
      <input
        type="text"
        placeholder="Search products by name, category, or description..."
        value={searchInput}
        onChange={handleChange}
        className="search-input"
      />
      {searchInput && (
        <button onClick={handleClear} className="clear-btn">
          Clear
        </button>
      )}
    </div>
  );
}

export default SearchBar;
