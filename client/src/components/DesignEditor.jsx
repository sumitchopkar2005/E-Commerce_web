import { useState, useRef, useEffect } from 'react';
import { 
  X, 
  Type, 
  Image as ImageIcon, 
  Square, 
  Circle, 
  Upload, 
  Download, 
  Undo, 
  Redo,
  Move,
  RotateCw,
  Palette,
  AlignCenter,
  AlignLeft,
  AlignRight,
  Bold,
  Italic,
  Underline,
  Layers,
  Eye,
  EyeOff,
  Trash2,
  Save,
  Copy
} from 'lucide-react';

const DesignEditor = ({ isOpen, onClose, productInfo }) => {
  const canvasRef = useRef(null);
  const [selectedTool, setSelectedTool] = useState('move');
  const [elements, setElements] = useState([]);
  const [selectedElement, setSelectedElement] = useState(null);
  const [canvasSize, setCanvasSize] = useState({ width: 600, height: 400 });
  const [zoom, setZoom] = useState(100);
  const [showLayers, setShowLayers] = useState(true);

  // Sample templates
  const templates = [
    {
      id: 1,
      name: "Professional Business Card",
      preview: "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjE4MCIgdmlld0JveD0iMCAwIDMwMCAxODAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHJlY3Qgd2lkdGg9IjMwMCIgaGVpZ2h0PSIxODAiIGZpbGw9IiNmOWZhZmIiLz48dGV4dCB4PSIyMCIgeT0iNDAiIGZpbGw9IiMxZjJkM2QiIGZvbnQtc2l6ZT0iMTgiIGZvbnQtd2VpZ2h0PSJib2xkIj5Kb2huIFNtaXRoPC90ZXh0Pjx0ZXh0IHg9IjIwIiB5PSI2MCIgZmlsbD0iIzY2NzM4NSIgZm9udC1zaXplPSIxMiI+U2VuaW9yIERlc2lnbmVyPC90ZXh0Pjx0ZXh0IHg9IjIwIiB5PSIxNDAiIGZpbGw9IiM2NjczODUiIGZvbnQtc2l6ZT0iMTAiPmpvaG5Ac21pdGguY29tPC90ZXh0Pjx0ZXh0IHg9IjIwIiB5PSIxNTUiIGZpbGw9IiM2NjczODUiIGZvbnQtc2l6ZT0iMTAiPisxIDU1NSAxMjM0IDU2NzwvdGV4dD48L3N2Zz4=",
      elements: [
        { id: 1, type: 'text', content: 'John Smith', x: 20, y: 40, fontSize: 18, fontWeight: 'bold', color: '#1f2937' },
        { id: 2, type: 'text', content: 'Senior Designer', x: 20, y: 60, fontSize: 12, color: '#6b7280' },
        { id: 3, type: 'text', content: 'john@smith.com', x: 20, y: 140, fontSize: 10, color: '#6b7280' },
        { id: 4, type: 'text', content: '+1 555 1234 567', x: 20, y: 155, fontSize: 10, color: '#6b7280' }
      ]
    },
    {
      id: 2,
      name: "Modern Gradient Card",
      preview: "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjE4MCIgdmlld0JveD0iMCAwIDMwMCAxODAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PGxpbmVhckdyYWRpZW50IGlkPSJncmFkIiB4MT0iMCUiIHkxPSIwJSIgeDI9IjEwMCUiIHkyPSIxMDAlIj48c3RvcCBvZmZzZXQ9IjAlIiBzdHlsZT0ic3RvcC1jb2xvcjojNjM2NmYxO3N0b3Atb3BhY2l0eToxIiAvPjxzdG9wIG9mZnNldD0iMTAwJSIgc3R5bGU9InN0b3AtY29sb3I6IzgwNTVmZTtzdG9wLW9wYWNpdHk6MSIgLz48L2xpbmVhckdyYWRpZW50PjwvZGVmcz48cmVjdCB3aWR0aD0iMzAwIiBoZWlnaHQ9IjE4MCIgZmlsbD0idXJsKCNncmFkKSIvPjx0ZXh0IHg9IjIwIiB5PSI0MCIgZmlsbD0id2hpdGUiIGZvbnQtc2l6ZT0iMTgiIGZvbnQtd2VpZ2h0PSJib2xkIj5BbGV4IEpvaG5zb248L3RleHQ+PHRleHQgeD0iMjAiIHk9IjYwIiBmaWxsPSJ3aGl0ZSIgZm9udC1zaXplPSIxMiIgb3BhY2l0eT0iMC45Ij5DcmVhdGl2ZSBEaXJlY3RvcjwvdGV4dD48L3N2Zz4=",
      elements: [
        { id: 1, type: 'rectangle', x: 0, y: 0, width: 300, height: 180, fill: 'linear-gradient(45deg, #6366f1, #8b5cf6)' },
        { id: 2, type: 'text', content: 'Alex Johnson', x: 20, y: 40, fontSize: 18, fontWeight: 'bold', color: 'white' },
        { id: 3, type: 'text', content: 'Creative Director', x: 20, y: 60, fontSize: 12, color: 'white', opacity: 0.9 }
      ]
    }
  ];

  const [selectedTemplate, setSelectedTemplate] = useState(templates[0]);

  // Color palette
  const colorPalette = [
    '#000000', '#ffffff', '#ff0000', '#00ff00', '#0000ff', '#ffff00', '#ff00ff', '#00ffff',
    '#8b0000', '#006400', '#000080', '#ff8c00', '#9932cc', '#008b8b', '#a52a2a', '#2f4f4f'
  ];

  // Font options
  const fonts = [
    'Arial', 'Helvetica', 'Times New Roman', 'Georgia', 'Verdana', 'Trebuchet MS', 'Impact', 'Comic Sans MS'
  ];

  const addTextElement = () => {
    const newElement = {
      id: Date.now(),
      type: 'text',
      content: 'Your Text Here',
      x: 100,
      y: 100,
      fontSize: 16,
      fontFamily: 'Arial',
      color: '#000000',
      fontWeight: 'normal',
      fontStyle: 'normal',
      textDecoration: 'none',
      visible: true
    };
    setElements([...elements, newElement]);
    setSelectedElement(newElement);
  };

  const addShapeElement = (shapeType) => {
    const newElement = {
      id: Date.now(),
      type: shapeType,
      x: 100,
      y: 100,
      width: shapeType === 'circle' ? 50 : 100,
      height: shapeType === 'circle' ? 50 : 60,
      fill: '#3b82f6',
      stroke: '#1d4ed8',
      strokeWidth: 2,
      visible: true
    };
    setElements([...elements, newElement]);
    setSelectedElement(newElement);
  };

  const updateElement = (elementId, updates) => {
    setElements(elements.map(el => 
      el.id === elementId ? { ...el, ...updates } : el
    ));
    if (selectedElement && selectedElement.id === elementId) {
      setSelectedElement({ ...selectedElement, ...updates });
    }
  };

  const deleteElement = (elementId) => {
    setElements(elements.filter(el => el.id !== elementId));
    if (selectedElement && selectedElement.id === elementId) {
      setSelectedElement(null);
    }
  };

  const duplicateElement = (element) => {
    const newElement = { 
      ...element, 
      id: Date.now(), 
      x: element.x + 20, 
      y: element.y + 20 
    };
    setElements([...elements, newElement]);
  };

  const loadTemplate = (template) => {
    setElements(template.elements.map(el => ({ ...el, id: Date.now() + Math.random() })));
    setSelectedTemplate(template);
    setSelectedElement(null);
  };

  const saveDesign = () => {
    const designData = {
      elements,
      canvasSize,
      productInfo,
      timestamp: new Date().toISOString()
    };
    
    // In a real app, this would save to a backend
    localStorage.setItem('currentDesign', JSON.stringify(designData));
    alert('Design saved successfully!');
  };

  const exportDesign = () => {
    const canvas = canvasRef.current;
    const link = document.createElement('a');
    link.download = 'design.png';
    link.href = canvas.toDataURL();
    link.click();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black bg-opacity-50 flex items-center justify-center">
      <div className="bg-white w-full h-full max-w-7xl mx-4 my-4 rounded-lg shadow-2xl flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b">
          <div className="flex items-center space-x-4">
            <h2 className="text-xl font-bold">Design Editor</h2>
            <span className="text-sm text-gray-500">
              {productInfo?.name} - {canvasSize.width}x{canvasSize.height}px
            </span>
          </div>
          <div className="flex items-center space-x-2">
            <button
              onClick={saveDesign}
              className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 flex items-center"
            >
              <Save className="w-4 h-4 mr-1" />
              Save
            </button>
            <button
              onClick={exportDesign}
              className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 flex items-center"
            >
              <Download className="w-4 h-4 mr-1" />
              Export
            </button>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
        </div>

        <div className="flex flex-1 overflow-hidden">
          {/* Left Sidebar - Tools */}
          <div className="w-16 bg-gray-100 flex flex-col items-center py-4 space-y-2">
            <button
              onClick={() => setSelectedTool('move')}
              className={`p-2 rounded ${selectedTool === 'move' ? 'bg-blue-600 text-white' : 'hover:bg-gray-200'}`}
              title="Move Tool"
            >
              <Move className="w-5 h-5" />
            </button>
            <button
              onClick={addTextElement}
              className="p-2 rounded hover:bg-gray-200"
              title="Add Text"
            >
              <Type className="w-5 h-5" />
            </button>
            <button
              onClick={() => addShapeElement('rectangle')}
              className="p-2 rounded hover:bg-gray-200"
              title="Add Rectangle"
            >
              <Square className="w-5 h-5" />
            </button>
            <button
              onClick={() => addShapeElement('circle')}
              className="p-2 rounded hover:bg-gray-200"
              title="Add Circle"
            >
              <Circle className="w-5 h-5" />
            </button>
            <button
              className="p-2 rounded hover:bg-gray-200"
              title="Upload Image"
            >
              <Upload className="w-5 h-5" />
            </button>
          </div>

          {/* Templates Panel */}
          <div className="w-64 bg-gray-50 p-4 border-r">
            <h3 className="font-semibold mb-4">Templates</h3>
            <div className="space-y-3">
              {templates.map((template) => (
                <div
                  key={template.id}
                  className={`border-2 rounded-lg cursor-pointer transition-all ${
                    selectedTemplate.id === template.id 
                      ? 'border-blue-600 bg-blue-50' 
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                  onClick={() => loadTemplate(template)}
                >
                  <img
                    src={template.preview}
                    alt={template.name}
                    className="w-full h-32 object-cover rounded-t"
                  />
                  <div className="p-2">
                    <p className="text-sm font-medium">{template.name}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Main Canvas Area */}
          <div className="flex-1 bg-gray-200 flex items-center justify-center p-8">
            <div className="bg-white rounded-lg shadow-lg p-4">
              <canvas
                ref={canvasRef}
                width={canvasSize.width}
                height={canvasSize.height}
                className="border border-gray-300 bg-white"
                style={{ 
                  transform: `scale(${zoom / 100})`,
                  transformOrigin: 'center center'
                }}
              />
              
              {/* Canvas overlay for elements */}
              <div 
                className="relative"
                style={{ 
                  width: canvasSize.width,
                  height: canvasSize.height,
                  marginTop: -canvasSize.height,
                  transform: `scale(${zoom / 100})`,
                  transformOrigin: 'center center'
                }}
              >
                {elements.map((element) => (
                  <div
                    key={element.id}
                    className={`absolute cursor-pointer ${
                      selectedElement?.id === element.id ? 'ring-2 ring-blue-500' : ''
                    }`}
                    style={{
                      left: element.x,
                      top: element.y,
                      width: element.width,
                      height: element.height,
                      display: element.visible ? 'block' : 'none'
                    }}
                    onClick={() => setSelectedElement(element)}
                  >
                    {element.type === 'text' ? (
                      <span
                        style={{
                          fontSize: element.fontSize,
                          fontFamily: element.fontFamily,
                          color: element.color,
                          fontWeight: element.fontWeight,
                          fontStyle: element.fontStyle,
                          textDecoration: element.textDecoration
                        }}
                      >
                        {element.content}
                      </span>
                    ) : element.type === 'rectangle' ? (
                      <div
                        style={{
                          width: '100%',
                          height: '100%',
                          backgroundColor: element.fill,
                          border: `${element.strokeWidth}px solid ${element.stroke}`
                        }}
                      />
                    ) : element.type === 'circle' ? (
                      <div
                        style={{
                          width: '100%',
                          height: '100%',
                          backgroundColor: element.fill,
                          border: `${element.strokeWidth}px solid ${element.stroke}`,
                          borderRadius: '50%'
                        }}
                      />
                    ) : null}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Sidebar - Properties */}
          <div className="w-80 bg-gray-50 p-4 border-l">
            <div className="space-y-6">
              {/* Zoom Controls */}
              <div>
                <h3 className="font-semibold mb-2">Zoom</h3>
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => setZoom(Math.max(25, zoom - 25))}
                    className="px-2 py-1 bg-gray-200 rounded"
                  >
                    -
                  </button>
                  <span className="text-sm">{zoom}%</span>
                  <button
                    onClick={() => setZoom(Math.min(200, zoom + 25))}
                    className="px-2 py-1 bg-gray-200 rounded"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Element Properties */}
              {selectedElement && (
                <div>
                  <h3 className="font-semibold mb-2">Properties</h3>
                  
                  {selectedElement.type === 'text' && (
                    <div className="space-y-3">
                      <div>
                        <label className="block text-sm font-medium mb-1">Content</label>
                        <textarea
                          value={selectedElement.content}
                          onChange={(e) => updateElement(selectedElement.id, { content: e.target.value })}
                          className="w-full p-2 border rounded text-sm"
                          rows="2"
                        />
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium mb-1">Font Size</label>
                        <input
                          type="number"
                          value={selectedElement.fontSize}
                          onChange={(e) => updateElement(selectedElement.id, { fontSize: parseInt(e.target.value) })}
                          className="w-full p-2 border rounded text-sm"
                          min="8"
                          max="72"
                        />
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium mb-1">Font Family</label>
                        <select
                          value={selectedElement.fontFamily}
                          onChange={(e) => updateElement(selectedElement.id, { fontFamily: e.target.value })}
                          className="w-full p-2 border rounded text-sm"
                        >
                          {fonts.map(font => (
                            <option key={font} value={font}>{font}</option>
                          ))}
                        </select>
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium mb-1">Color</label>
                        <div className="grid grid-cols-8 gap-1 mb-2">
                          {colorPalette.map(color => (
                            <button
                              key={color}
                              onClick={() => updateElement(selectedElement.id, { color })}
                              className={`w-6 h-6 rounded border-2 ${
                                selectedElement.color === color ? 'border-gray-600' : 'border-gray-300'
                              }`}
                              style={{ backgroundColor: color }}
                            />
                          ))}
                        </div>
                        <input
                          type="color"
                          value={selectedElement.color}
                          onChange={(e) => updateElement(selectedElement.id, { color: e.target.value })}
                          className="w-full h-8"
                        />
                      </div>
                      
                      <div className="flex space-x-1">
                        <button
                          onClick={() => updateElement(selectedElement.id, { 
                            fontWeight: selectedElement.fontWeight === 'bold' ? 'normal' : 'bold' 
                          })}
                          className={`p-2 border rounded ${
                            selectedElement.fontWeight === 'bold' ? 'bg-blue-100 border-blue-500' : ''
                          }`}
                        >
                          <Bold className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => updateElement(selectedElement.id, { 
                            fontStyle: selectedElement.fontStyle === 'italic' ? 'normal' : 'italic' 
                          })}
                          className={`p-2 border rounded ${
                            selectedElement.fontStyle === 'italic' ? 'bg-blue-100 border-blue-500' : ''
                          }`}
                        >
                          <Italic className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => updateElement(selectedElement.id, { 
                            textDecoration: selectedElement.textDecoration === 'underline' ? 'none' : 'underline' 
                          })}
                          className={`p-2 border rounded ${
                            selectedElement.textDecoration === 'underline' ? 'bg-blue-100 border-blue-500' : ''
                          }`}
                        >
                          <Underline className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  )}

                  {(selectedElement.type === 'rectangle' || selectedElement.type === 'circle') && (
                    <div className="space-y-3">
                      <div>
                        <label className="block text-sm font-medium mb-1">Fill Color</label>
                        <input
                          type="color"
                          value={selectedElement.fill}
                          onChange={(e) => updateElement(selectedElement.id, { fill: e.target.value })}
                          className="w-full h-8"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-1">Border Color</label>
                        <input
                          type="color"
                          value={selectedElement.stroke}
                          onChange={(e) => updateElement(selectedElement.id, { stroke: e.target.value })}
                          className="w-full h-8"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-1">Border Width</label>
                        <input
                          type="number"
                          value={selectedElement.strokeWidth}
                          onChange={(e) => updateElement(selectedElement.id, { strokeWidth: parseInt(e.target.value) })}
                          className="w-full p-2 border rounded text-sm"
                          min="0"
                          max="20"
                        />
                      </div>
                    </div>
                  )}

                  {/* Position controls */}
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block text-sm font-medium mb-1">X Position</label>
                      <input
                        type="number"
                        value={selectedElement.x}
                        onChange={(e) => updateElement(selectedElement.id, { x: parseInt(e.target.value) })}
                        className="w-full p-2 border rounded text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">Y Position</label>
                      <input
                        type="number"
                        value={selectedElement.y}
                        onChange={(e) => updateElement(selectedElement.id, { y: parseInt(e.target.value) })}
                        className="w-full p-2 border rounded text-sm"
                      />
                    </div>
                  </div>

                  {/* Element Actions */}
                  <div className="flex space-x-2">
                    <button
                      onClick={() => duplicateElement(selectedElement)}
                      className="flex-1 bg-blue-600 text-white p-2 rounded text-sm hover:bg-blue-700"
                    >
                      <Copy className="w-4 h-4 inline mr-1" />
                      Duplicate
                    </button>
                    <button
                      onClick={() => deleteElement(selectedElement.id)}
                      className="flex-1 bg-red-600 text-white p-2 rounded text-sm hover:bg-red-700"
                    >
                      <Trash2 className="w-4 h-4 inline mr-1" />
                      Delete
                    </button>
                  </div>
                </div>
              )}

              {/* Layers Panel */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-semibold">Layers</h3>
                  <button
                    onClick={() => setShowLayers(!showLayers)}
                    className="text-gray-500 hover:text-gray-700"
                  >
                    <Layers className="w-4 h-4" />
                  </button>
                </div>
                {showLayers && (
                  <div className="space-y-1 max-h-40 overflow-y-auto">
                    {elements.map((element, index) => (
                      <div
                        key={element.id}
                        className={`flex items-center justify-between p-2 rounded text-sm cursor-pointer ${
                          selectedElement?.id === element.id ? 'bg-blue-100' : 'hover:bg-gray-100'
                        }`}
                        onClick={() => setSelectedElement(element)}
                      >
                        <span className="truncate">
                          {element.type === 'text' ? element.content : element.type}
                        </span>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            updateElement(element.id, { visible: !element.visible });
                          }}
                          className="text-gray-500 hover:text-gray-700"
                        >
                          {element.visible ? <Eye className="w-3 h-3" /> : <EyeOff className="w-3 h-3" />}
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DesignEditor;