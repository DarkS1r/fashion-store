import React from 'react';

const ProductCard = ({ product, onAddToCart }) => {
  return (
    <div className="card">
      <img src={product.image} alt={product.name} className="card_img" />
      <div className="card_info">
        <h3 className="card_title">{product.name}</h3>
        <p className="card_desc">{product.description}</p>
        <p className="card_price">${product.price.toFixed(2)}</p>
        <p className="card_sizes">Sizes: {product.sizes.join(', ')}</p>
        <button 
          className="card_button"
          onClick={() => onAddToCart(product)}
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default ProductCard;