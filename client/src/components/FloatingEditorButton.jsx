import React, { useState } from 'react';
import { Sparkles, X } from 'lucide-react';
import ModernProductEditor from './ModernProductEditor';

const FloatingEditorButton = () => {
  const [showEditor, setShowEditor] = useState(false);

  return (
    <>
      {/* Floating Action Button */}
      <div className="fixed bottom-6 right-6 z-40">
        <button
          onClick={() => setShowEditor(true)}
          className="bg-gradient-to-r from-purple-600 to-blue-600 text-white p-4 rounded-full shadow-lg hover:shadow-xl transform hover:scale-110 transition-all duration-200 group"
          title="Open Design Editor"
        >
          <Sparkles className="w-6 h-6" />
          <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
            !
          </span>
        </button>
        
        {/* Tooltip */}
        <div className="absolute bottom-full right-0 mb-2 hidden group-hover:block">
          <div className="bg-gray-800 text-white text-sm px-3 py-2 rounded-lg whitespace-nowrap">
            Try our new Design Editor!
            <div className="absolute top-full right-4 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-gray-800"></div>
          </div>
        </div>
      </div>

      {/* Editor Modal */}
      <ModernProductEditor
        isOpen={showEditor}
        onClose={() => setShowEditor(false)}
        product={{ 
          name: 'Quick Design', 
          category: 'general',
          customization: { canvasWidth: 400, canvasHeight: 300 }
        }}
        selectedTemplate={null}
      />
    </>
  );
};

export default FloatingEditorButton;