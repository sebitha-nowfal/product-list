import React, { useState } from 'react';
import productsData from './data/products.json';
import ProductList from './Components/ProductList';
import CategoryFilter from './Components/CategoryFilter';
import './App.css';

const App = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const categories = ['All', ...new Set(productsData.map(p => p.category))];

  const filteredProducts =
    selectedCategory === 'All'
      ? productsData
      : productsData.filter(p => p.category === selectedCategory);

  return (
    <div className="app-container">
      <h1>Product Store</h1>
      <CategoryFilter categories={categories} onSelect={setSelectedCategory} />
      <ProductList products={filteredProducts} />
    </div>
  );
};

export default App;
