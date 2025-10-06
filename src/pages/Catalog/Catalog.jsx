import React, { useState } from 'react';
import ProductCard from '../../components/ProductCard/ProductCard';

const Catalog = ({ onAddToCart }) => {
    const [selectedSize, setSelectedSize] = useState('all');

    const products = [
        { id: 1, name: "ELLERY X M'O CAPSULE", price: 52.00, sizes: ["S", "M"], image: "/img/fetured_01.jpg", description: "Known for her sculptural takes on traditional tailoring, Australian arbiter of cool Kym Ellery teams up with Moda Operandi." },
        { id: 2, name: "ELLERY X M'O CAPSULE", price: 52.00, sizes: ["XS", "S"], image: "/img/fetured_02.jpg", description: "Known for her sculptural takes on traditional tailoring, Australian arbiter of cool Kym Ellery teams up with Moda Operandi." },
        { id: 3, name: "ELLERY X M'O CAPSULE", price: 52.00, sizes: ["M", "L"], image: "/img/fetured_03.jpg", description: "Known for her sculptural takes on traditional tailoring, Australian arbiter of cool Kym Ellery teams up with Moda Operandi." },
        { id: 4, name: "ELLERY X M'O CAPSULE", price: 52.00, sizes: ["S", "L"], image: "/img/fetured_04.jpg", description: "Known for her sculptural takes on traditional tailoring, Australian arbiter of cool Kym Ellery teams up with Moda Operandi." },
        { id: 5, name: "ELLERY X M'O CAPSULE", price: 52.00, sizes: ["XS", "M"], image: "/img/fetured_05.jpg", description: "Known for her sculptural takes on traditional tailoring, Australian arbiter of cool Kym Ellery teams up with Moda Operandi." },
        { id: 6, name: "ELLERY X M'O CAPSULE", price: 52.00, sizes: ["S", "M", "L"], image: "/img/fetured_06.jpg", description: "Known for her sculptural takes on traditional tailoring, Australian arbiter of cool Kym Ellery teams up with Moda Operandi." },
    ];

    const filteredProducts = selectedSize === 'all'
        ? products
        : products.filter(product => product.sizes.includes(selectedSize));

    return (
        <section className="fetured">
            <h2 className="featured_title">Fetured Items</h2>
            <p className="featured_desc">Shop for items based on what we featured in this week</p>

            <div className="size-filter">
                <label>Filter by size: </label>
                <select value={selectedSize} onChange={(e) => setSelectedSize(e.target.value)}>
                    <option value="all">All Sizes</option>
                    <option value="XS">XS</option>
                    <option value="S">S</option>
                    <option value="M">M</option>
                    <option value="L">L</option>
                </select>
            </div>

            <div className="fetured_container">
                {filteredProducts.map(product => (
                    <ProductCard
                        key={product.id}
                        product={product}
                        onAddToCart={onAddToCart}
                    />
                ))}
            </div>

            <button className="main_btn">Browse All Product</button>
        </section>
    );
};

export default Catalog;