import React from 'react';
import { Link } from 'react-router-dom';

const TestProductList = ({ products }) => {
  console.log('TestProductList received:', products?.length, 'products');
  
  return (
    <div className="bg-yellow-100 p-4 rounded-lg mb-4">
      <h3 className="font-bold text-lg mb-4 text-red-600">TEST: Simple Product Links</h3>
      <div className="space-y-2">
        {products?.map((product) => (
          <Link
            key={product.id}
            to={`/products/${product.id}`}
            className="block p-3 bg-white border-2 border-red-500 rounded hover:bg-gray-50"
            onClick={() => console.log('TEST: Clicked product', product.id)}
          >
            <div className="font-semibold">Product #{product.id}: {product.name}</div>
            <div className="text-sm text-gray-600">Price: ${product.price}</div>
            <div className="text-xs text-blue-600">Click to view details</div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default TestProductList;