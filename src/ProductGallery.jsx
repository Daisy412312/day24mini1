import { useState } from "react";
import ProductCard from "./ProductCard";
import "./styles.css";

function ProductGallery() {
  const [showInStock, setShowInStock] = useState(true);

  const products = [
    { id: 1, name: "Laptop", price: 50000, available: true },
    { id: 2, name: "Phone", price: 20000, available: false },
    { id: 3, name: "Headphones", price: 3000, available: true },
    { id: 4, name: "Monitor", price: 15000, available: false }
  ];

  if (products.length === 0) return <p>The store is empty!</p>;

  const filteredProducts = showInStock ? products.filter(p => p.available) : products;

  return (
    <div>
      <button onClick={() => setShowInStock(!showInStock)}>
        {showInStock ? "Show All Products" : "Show Only In-Stock"}
      </button>

      {filteredProducts.length === 0 && <p>No products available under current filter settings.</p>}

      <div className="product-grid">
        {filteredProducts.map(product => (
          <ProductCard
            key={product.id}
            title={product.name}
            price={product.price}
            inStock={product.available}
          />
        ))}
      </div>
    </div>
  );
}

export default ProductGallery;