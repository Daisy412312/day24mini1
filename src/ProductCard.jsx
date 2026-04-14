import { useState } from "react";


function ProductCard({ title, price, inStock }) {
  return (
    <div className={`product-card ${inStock ? "in-stock" : "out-of-stock"}`}>
      <h3>{title}</h3>
      <p>Price: ₹{price}</p>
      <p>{inStock ? "Available" : "Out of Stock"}</p>
    </div>
  );
}

export default ProductCard;