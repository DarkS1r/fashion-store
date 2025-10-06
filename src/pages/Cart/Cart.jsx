import React from 'react';

const Cart = ({ cart, onUpdateQuantity, onRemoveFromCart }) => {
    const calculateTotal = () => {
        return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
    };

    if (cart.length === 0) {
        return (
            <div className="cart-empty">
                <h2>Your Cart is Empty</h2>
                <p>Add some products to your cart!</p>
            </div>
        );
    }

    return (
        <div className="cart-page">
            <h2>Shopping Cart</h2>
            <div className="cart-items">
                {cart.map(item => (
                    <div key={item.id} className="cart-item">
                        <img src={item.image} alt={item.name} className="cart-item-img" />
                        <div className="cart-item-details">
                            <h3>{item.name}</h3>
                            <p>${item.price.toFixed(2)}</p>
                            <div className="quantity-controls">
                                <button onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}>-</button>
                                <span>{item.quantity}</span>
                                <button onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}>+</button>
                            </div>
                        </div>
                        <div className="cart-item-total">
                            ${(item.price * item.quantity).toFixed(2)}
                        </div>
                        <button
                            className="remove-btn"
                            onClick={() => onRemoveFromCart(item.id)}
                        >
                            Remove
                        </button>
                    </div>
                ))}
            </div>
            <div className="cart-total">
                <h3>GRAND TOTAL: ${calculateTotal().toFixed(2)}</h3>
            </div>
        </div>
    );
};

export default Cart;