import React from 'react';

const CategoryFilter = ({ categories, onSelect }) => {
  return (
    <div className="filter-buttons">
      {categories.map(category => (
        <button
          key={category}
          onClick={() => onSelect(category)}
          className="filter-button"
        >
          {category}
        </button>
      ))}
    </div>
  );
};

export default CategoryFilter;
