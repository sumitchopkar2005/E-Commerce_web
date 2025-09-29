import React from 'react';

const TestModernProductEditor = ({ isOpen, onClose, product, selectedTemplate }) => {
  console.log('TestModernProductEditor props:', { isOpen, product, selectedTemplate });
  
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-auto bg-black bg-opacity-50 flex items-center justify-center">
      <div className="bg-white rounded-lg p-6 max-w-sm mx-4">
        <h2 className="text-xl font-bold mb-4">Test Modern Product Editor</h2>
        <div className="mb-4">
          <p><strong>Product:</strong> {product?.name || 'No product'}</p>
          <p><strong>Template:</strong> {selectedTemplate?.name || 'No template'}</p>
        </div>
        <button 
          onClick={onClose}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          Close
        </button>
      </div>
    </div>
  );
};

export default TestModernProductEditor;