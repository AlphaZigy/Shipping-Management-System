import React from 'react';

const ProductSection = ({ title }) => {
  // Assume you have an array of products for each section
  const products = ['Product 1', 'Product 2', 'Product 3'];

  return (
    <div className="product-section my-4">
      <h2>{title}</h2>
      <ul>
        {products.map((product, index) => (
          <li key={index}>{product}</li>
        ))}
      </ul>
    </div>
  );
};

export default ProductSection;
