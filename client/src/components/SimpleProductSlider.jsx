import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Star, Heart } from 'lucide-react';

const SimpleProductSlider = ({ products, title }) => {
  console.log('SimpleProductSlider received:', products?.length, 'products');
  
  if (!products || products.length === 0) {
    return (
      <div className="bg-yellow-100 p-4 rounded">
        <p className="text-red-600 font-bold">No products received!</p>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 p-6 rounded-lg">
      <h3 className="text-xl font-bold mb-4 text-blue-600">
        {title || 'Products'} (Simple Slider Test)
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {products.slice(0, 4).map((product) => (
          <Link
            key={product.id}
            to={`/products/${product.id}`}
            className="block bg-white border-2 border-green-500 rounded-lg p-4 hover:shadow-lg transition-shadow"
            onClick={() => {
              console.log('SimpleProductSlider: Clicked product', product.id);
              alert(`Clicked product: ${product.name} (ID: ${product.id})`);
            }}
          >
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-32 object-cover rounded mb-3"
              onError={(e) => {
                e.target.src = "https://via.placeholder.com/300x200?text=No+Image";
              }}
            />
            <h4 className="font-semibold text-sm mb-2">{product.name}</h4>
            <div className="flex items-center justify-between">
              <span className="text-blue-600 font-bold">${product.price}</span>
              <div className="flex items-center">
                <Star className="w-4 h-4 text-yellow-400 fill-current" />
                <span className="text-xs text-gray-600 ml-1">{product.rating}</span>
              </div>
            </div>
            <div className="mt-2 text-xs text-green-600 font-semibold">
              Click to view details →
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default SimpleProductSlider;