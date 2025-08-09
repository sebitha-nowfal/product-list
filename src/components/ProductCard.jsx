import React from 'react';

const ProductCard = ({ product }) => {
  return (
    <div className="product-card">
      <img
        src={product.image}
        alt={product.name}
        className="product-image"
      />
      <h2>{product.name}</h2>
      <p className="category">{product.category}</p>
      <p className="price">₹{product.price}</p>
    </div>
  );
};

export default ProductCard;
