import React, { useState, useEffect, useRef } from 'react';
import { fabric } from 'fabric';
import { 
  Type, 
  Image, 
  Palette, 
  Download, 
  Save, 
  RotateCw, 
  Move, 
  Bold, 
  Italic, 
  Underline,
  AlignLeft,
  AlignCenter,
  AlignRight,
  Upload,
  Trash2,
  Eye,
  Settings
} from 'lucide-react';
import { templateCategories, getAllTemplates } from '../data/templates';

const ProductCustomizationEditor = () => {
  const canvasRef = useRef(null);
  const [canvas, setCanvas] = useState(null);
  const [selectedTemplate, setSelectedTemplate] = useState(null);
  const [selectedObject, setSelectedObject] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  // Text editing states
  const [textProperties, setTextProperties] = useState({
    fontFamily: 'Arial',
    fontSize: 20,
    fontWeight: 'normal',
    fontStyle: 'normal',
    textDecoration: '',
    fill: '#000000',
    textAlign: 'left'
  });

  // Background states
  const [backgroundColor, setBackgroundColor] = useState('#ffffff');
  const [backgroundImage, setBackgroundImage] = useState(null);

  // Get templates from existing template system
  const templates = getAllTemplates();
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [filteredTemplates, setFilteredTemplates] = useState(templates);

  // Filter templates based on category
  useEffect(() => {
    if (selectedCategory === 'all') {
      setFilteredTemplates(templates);
    } else {
      setFilteredTemplates(templates.filter(template => template.category === selectedCategory));
    }
  }, [selectedCategory, templates]);

  // Font options
  const fontFamilies = ['Arial', 'Helvetica', 'Times New Roman', 'Georgia', 'Verdana', 'Tahoma', 'Impact', 'Comic Sans MS'];
  const fontSizes = [8, 10, 12, 14, 16, 18, 20, 24, 28, 32, 36, 48, 64, 72];

  // Initialize canvas
  useEffect(() => {
    if (canvasRef.current && !canvas) {
      const fabricCanvas = new fabric.Canvas(canvasRef.current, {
        width: 800,
        height: 600,
        backgroundColor: '#ffffff',
        preserveObjectStacking: true
      });

      // Enable better text editing
      fabricCanvas.on('selection:created', (e) => {
        const activeObject = e.selected[0];
        setSelectedObject(activeObject);
        if (activeObject && (activeObject.type === 'text' || activeObject.type === 'textbox')) {
          updateTextProperties(activeObject);
        }
      });

      fabricCanvas.on('selection:updated', (e) => {
        const activeObject = e.selected[0];
        setSelectedObject(activeObject);
        if (activeObject && (activeObject.type === 'text' || activeObject.type === 'textbox')) {
          updateTextProperties(activeObject);
        }
      });

      fabricCanvas.on('selection:cleared', () => {
        setSelectedObject(null);
      });

      // Enable object modification
      fabricCanvas.on('object:modified', (e) => {
        if (e.target && (e.target.type === 'text' || e.target.type === 'textbox')) {
          updateTextProperties(e.target);
        }
      });

      // Double click to edit text
      fabricCanvas.on('mouse:dblclick', (e) => {
        if (e.target && (e.target.type === 'text' || e.target.type === 'textbox')) {
          e.target.enterEditing();
          e.target.selectAll();
        }
      });

      setCanvas(fabricCanvas);

      return () => {
        fabricCanvas.dispose();
      };
    }
  }, [canvas]);

  const updateTextProperties = (textObj) => {
    if (textObj && (textObj.type === 'text' || textObj.type === 'textbox')) {
      setTextProperties({
        fontFamily: textObj.fontFamily || 'Arial',
        fontSize: textObj.fontSize || 20,
        fontWeight: textObj.fontWeight || 'normal',
        fontStyle: textObj.fontStyle || 'normal',
        textDecoration: textObj.underline ? 'underline' : '',
        fill: textObj.fill || '#000000',
        textAlign: textObj.textAlign || 'left'
      });
    }
  };

  const selectTemplate = (template) => {
    if (!canvas) return;

    setSelectedTemplate(template);
    setIsLoading(true);

    // Clear canvas
    canvas.clear();

    // Set canvas dimensions - use standard dimensions if not specified
    const width = template.dimensions?.width || 400;
    const height = template.dimensions?.height || 300;
    
    canvas.setDimensions({ width, height });

    // Set background color
    const bgColor = template.layout?.backgroundColor || backgroundColor;
    canvas.backgroundColor = bgColor;
    setBackgroundColor(bgColor);

    // Add default text elements based on template fields
    const defaultTexts = {
      'business-cards': [
        { text: 'Your Company', left: 20, top: 30, fontSize: 20, fontWeight: 'bold', fill: template.layout?.accentColor || '#000000' },
        { text: 'Your Name', left: 20, top: 65, fontSize: 16, fill: '#333333' },
        { text: 'Job Title', left: 20, top: 95, fontSize: 14, fill: '#666666' },
        { text: 'contact@company.com', left: 20, top: 120, fontSize: 12, fill: '#666666' },
        { text: '+1 (555) 123-4567', left: 20, top: 140, fontSize: 12, fill: '#666666' }
      ],
      'billbooks': [
        { text: 'INVOICE', left: width/2, top: 30, fontSize: 24, fontWeight: 'bold', textAlign: 'center' },
        { text: 'Invoice #: 001', left: 20, top: 80, fontSize: 14 },
        { text: 'Date: ' + new Date().toLocaleDateString(), left: 20, top: 100, fontSize: 14 },
        { text: 'Bill To:', left: 20, top: 140, fontSize: 16, fontWeight: 'bold' }
      ],
      'invitations': [
        { text: 'You\'re Invited!', left: width/2, top: 50, fontSize: 28, fontWeight: 'bold', textAlign: 'center', fill: template.layout?.accentColor || '#000000' },
        { text: 'Event Name', left: width/2, top: 120, fontSize: 20, textAlign: 'center' },
        { text: 'Date & Time', left: width/2, top: 160, fontSize: 16, textAlign: 'center' },
        { text: 'Venue Address', left: width/2, top: 190, fontSize: 14, textAlign: 'center' }
      ],
      'greeting-cards': [
        { text: 'Happy Occasion!', left: width/2, top: height/2 - 20, fontSize: 24, fontWeight: 'bold', textAlign: 'center', fill: template.layout?.accentColor || '#000000' },
        { text: 'Your message here...', left: width/2, top: height/2 + 20, fontSize: 16, textAlign: 'center' }
      ],
      'tshirts': [
        { text: 'Custom Design', left: width/2, top: height/2 - 30, fontSize: 22, fontWeight: 'bold', textAlign: 'center' },
        { text: 'Your Text Here', left: width/2, top: height/2 + 10, fontSize: 16, textAlign: 'center' }
      ],
      'mugs': [
        { text: 'Custom Mug', left: width/2, top: height/2 - 10, fontSize: 18, fontWeight: 'bold', textAlign: 'center' },
        { text: 'Personal Message', left: width/2, top: height/2 + 20, fontSize: 14, textAlign: 'center' }
      ]
    };

    const templateTexts = defaultTexts[template.category] || [
      { text: 'Click to edit', left: 50, top: 50, fontSize: 16 }
    ];

    templateTexts.forEach((textData) => {
      const textObj = new fabric.Textbox(textData.text, {
        left: textData.left,
        top: textData.top,
        fontSize: textData.fontSize || 16,
        fontWeight: textData.fontWeight || 'normal',
        fill: textData.fill || '#000000',
        textAlign: textData.textAlign || 'left',
        width: textData.textAlign === 'center' ? width - 40 : width - textData.left - 20,
        splitByGrapheme: true,
        editable: true
      });
      
      if (textData.textAlign === 'center') {
        textObj.set({ originX: 'center', originY: 'top' });
      }
      
      canvas.add(textObj);
    });

    canvas.renderAll();
    setIsLoading(false);
  };

  const addText = () => {
    if (!canvas) return;

    const text = new fabric.Textbox('Double-click to edit', {
      left: 50,
      top: 50,
      fontSize: textProperties.fontSize,
      fontFamily: textProperties.fontFamily,
      fill: textProperties.fill,
      width: 200,
      editable: true,
      splitByGrapheme: true,
      padding: 5,
      borderColor: '#3b82f6',
      cornerColor: '#3b82f6',
      cornerSize: 6,
      transparentCorners: false
    });

    canvas.add(text);
    canvas.setActiveObject(text);
    canvas.renderAll();
    
    // Auto-enter editing mode for new text
    setTimeout(() => {
      text.enterEditing();
      text.selectAll();
    }, 100);
  };

  const updateSelectedText = (property, value) => {
    if (!canvas || !selectedObject || (selectedObject.type !== 'text' && selectedObject.type !== 'textbox')) return;

    const updates = { [property]: value };
    
    if (property === 'fontWeight') {
      updates.fontWeight = selectedObject.fontWeight === 'bold' ? 'normal' : 'bold';
    } else if (property === 'fontStyle') {
      updates.fontStyle = selectedObject.fontStyle === 'italic' ? 'normal' : 'italic';
    } else if (property === 'underline') {
      updates.underline = !selectedObject.underline;
    }

    selectedObject.set(updates);
    canvas.renderAll();
    
    setTextProperties(prev => ({
      ...prev,
      [property]: value
    }));
  };

  const handleImageUpload = (event) => {
    if (!canvas) return;

    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        fabric.Image.fromURL(e.target.result, (img) => {
          // Scale image to fit nicely in canvas
          const canvasWidth = canvas.width;
          const canvasHeight = canvas.height;
          const maxWidth = canvasWidth * 0.4; // 40% of canvas width
          const maxHeight = canvasHeight * 0.4; // 40% of canvas height
          
          const scale = Math.min(maxWidth / img.width, maxHeight / img.height, 1);
          
          img.set({
            left: 50,
            top: 50,
            scaleX: scale,
            scaleY: scale,
            cornerColor: '#3b82f6',
            cornerSize: 6,
            transparentCorners: false,
            borderColor: '#3b82f6'
          });
          
          canvas.add(img);
          canvas.setActiveObject(img);
          canvas.renderAll();
        });
      };
      reader.readAsDataURL(file);
    }
    
    // Reset input so same file can be uploaded again
    event.target.value = '';
  };

  const handleBackgroundImageUpload = (event) => {
    if (!canvas) return;

    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        fabric.Image.fromURL(e.target.result, (img) => {
          canvas.setBackgroundImage(img, canvas.renderAll.bind(canvas), {
            scaleX: canvas.width / img.width,
            scaleY: canvas.height / img.height
          });
        });
      };
      reader.readAsDataURL(file);
    }
  };

  const changeBackgroundColor = (color) => {
    if (!canvas) return;
    setBackgroundColor(color);
    canvas.backgroundColor = color;
    canvas.renderAll();
  };

  const deleteSelected = () => {
    if (!canvas || !selectedObject) return;
    canvas.remove(selectedObject);
    canvas.renderAll();
    setSelectedObject(null);
  };

  const saveDesign = () => {
    if (!canvas) return;

    // Save as image
    const dataURL = canvas.toDataURL({
      format: 'png',
      quality: 1
    });

    const link = document.createElement('a');
    link.download = `${selectedTemplate?.name || 'design'}_${Date.now()}.png`;
    link.href = dataURL;
    link.click();

    // Save design data as JSON (for future editing)
    const designData = {
      template: selectedTemplate,
      canvasData: canvas.toJSON(),
      timestamp: new Date().toISOString()
    };
    
    console.log('Design saved:', designData);
    localStorage.setItem(`design_${Date.now()}`, JSON.stringify(designData));
  };

  const previewDesign = () => {
    if (!canvas) return;
    const dataURL = canvas.toDataURL();
    const newWindow = window.open();
    newWindow.document.write(`<img src="${dataURL}" style="max-width: 100%; height: auto;" />`);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Left Sidebar - Templates */}
      <div className="w-80 bg-white shadow-lg border-r border-gray-200 overflow-y-auto">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
            <Settings className="h-5 w-5" />
            Template Gallery
          </h2>
          <p className="text-sm text-gray-600 mt-1">Choose a template to get started</p>
        </div>

        {/* Category Filter */}
        <div className="px-4 pb-4">
          <select 
            value={selectedCategory} 
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="all">All Categories</option>
            <option value="business-cards">Business Cards</option>
            <option value="billbooks">Bill Books</option>
            <option value="invitations">Invitations</option>
            <option value="greeting-cards">Greeting Cards</option>
            <option value="tshirts">T-Shirts</option>
            <option value="mugs">Mugs</option>
          </select>
        </div>

        <div className="p-4 space-y-4 max-h-[calc(100vh-200px)] overflow-y-auto">
          {filteredTemplates.map((template) => (
            <div
              key={template.id}
              onClick={() => selectTemplate(template)}
              className={`cursor-pointer rounded-lg border-2 transition-all hover:shadow-md ${
                selectedTemplate?.id === template.id
                  ? 'border-blue-500 bg-blue-50'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              <div className="p-4">
                {template.preview ? (
                  <img
                    src={template.preview}
                    alt={template.name}
                    className="w-full h-32 object-cover rounded-lg mb-3 bg-gray-100"
                    onError={(e) => {
                      // Fallback to a placeholder if image fails to load
                      e.target.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjEyMCIgdmlld0JveD0iMCAwIDIwMCAxMjAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIyMDAiIGhlaWdodD0iMTIwIiBmaWxsPSIjZjNmNGY2IiBzdHJva2U9IiNkMWQ1ZGIiLz4KPHR0ZXh0IHg9IjEwMCIgeT0iNjAiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxNCIgZmlsbD0iIzZiNzI4MCIgdGV4dC1hbmNob3I9Im1pZGRsZSI+VGVtcGxhdGU8L3RleHQ+Cjx0ZXh0IHg9IjEwMCIgeT0iODAiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxMiIgZmlsbD0iIzliYTNiNCIgdGV4dC1hbmNob3I9Im1pZGRsZSI+UHJldmlldyE8L3RleHQ+Cjwvc3ZnPg==';
                    }}
                  />
                ) : (
                  <div className="w-full h-32 bg-gray-100 rounded-lg mb-3 flex items-center justify-center">
                    <div className="text-center text-gray-500">
                      <Type className="h-8 w-8 mx-auto mb-2" />
                      <p className="text-sm">{template.name}</p>
                    </div>
                  </div>
                )}
                <h3 className="font-medium text-gray-900">{template.name}</h3>
                <p className="text-sm text-gray-500 capitalize">{template.category.replace('-', ' ')}</p>
                <div className="flex items-center justify-between mt-2">
                  <div className="text-xs text-gray-400">
                    {template.style && (
                      <span className="capitalize">{template.style}</span>
                    )}
                  </div>
                  {template.premium && (
                    <span className="text-xs bg-yellow-100 text-yellow-800 px-2 py-1 rounded">
                      Premium
                    </span>
                  )}
                  {template.price > 0 && (
                    <span className="text-xs font-medium text-green-600">
                      ₹{template.price}
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
          
          {filteredTemplates.length === 0 && (
            <div className="text-center py-8">
              <Type className="h-12 w-12 mx-auto mb-4 text-gray-400" />
              <p className="text-gray-500">No templates found in this category</p>
            </div>
          )}
        </div>
      </div>

      {/* Center - Canvas */}
      <div className="flex-1 flex flex-col">
        <div className="bg-white border-b border-gray-200 p-4">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold text-gray-900">
              Product Customization Editor
            </h1>
            <div className="flex items-center gap-3">
              <button
                onClick={previewDesign}
                className="flex items-center gap-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg transition-colors"
                disabled={!selectedTemplate}
              >
                <Eye className="h-4 w-4" />
                Preview
              </button>
              <button
                onClick={saveDesign}
                className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors"
                disabled={!selectedTemplate}
              >
                <Download className="h-4 w-4" />
                Save Design
              </button>
            </div>
          </div>
        </div>

        <div className="flex-1 p-6 flex items-center justify-center">
          {!selectedTemplate ? (
            <div className="text-center py-12">
              <div className="text-gray-400 mb-4">
                <Type className="h-16 w-16 mx-auto mb-4" />
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">
                Select a Template to Begin
              </h3>
              <p className="text-gray-600 mb-4">
                Choose from our collection of professional templates and start customizing
              </p>
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 max-w-md mx-auto">
                <h4 className="font-medium text-blue-900 mb-2">Getting Started:</h4>
                <ul className="text-sm text-blue-800 space-y-1">
                  <li>1. Pick a template from the left sidebar</li>
                  <li>2. Double-click text to edit it</li>
                  <li>3. Use tools on the right to customize</li>
                  <li>4. Click "Save Design" when finished</li>
                </ul>
              </div>
            </div>
          ) : (
            <div className="bg-white p-6 rounded-lg shadow-lg">
              {isLoading ? (
                <div className="flex items-center justify-center h-96 w-96">
                  <div className="text-center">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-4"></div>
                    <p className="text-gray-600">Loading template...</p>
                  </div>
                </div>
              ) : (
                <canvas ref={canvasRef} className="border border-gray-300 rounded" />
              )}
            </div>
          )}
        </div>
      </div>

      {/* Right Sidebar - Tools */}
      <div className="w-80 bg-white shadow-lg border-l border-gray-200 overflow-y-auto">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
            <Palette className="h-5 w-5" />
            Design Tools
          </h2>
        </div>

        <div className="p-4 space-y-6">
          {/* Add Elements */}
          <div className="space-y-3">
            <h3 className="font-semibold text-gray-900">Add Elements</h3>
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={addText}
                className="flex items-center gap-2 px-3 py-2 bg-blue-50 hover:bg-blue-100 text-blue-700 rounded-lg transition-colors"
                disabled={!selectedTemplate}
              >
                <Type className="h-4 w-4" />
                Add Text
              </button>
              
              <label className="flex items-center gap-2 px-3 py-2 bg-green-50 hover:bg-green-100 text-green-700 rounded-lg transition-colors cursor-pointer">
                <Image className="h-4 w-4" />
                Add Image
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="hidden"
                  disabled={!selectedTemplate}
                />
              </label>
            </div>
          </div>

          {/* Background Controls */}
          <div className="space-y-3">
            <h3 className="font-semibold text-gray-900">Background</h3>
            <div className="space-y-2">
              <label className="block text-sm text-gray-600">Background Color</label>
              <div className="flex items-center gap-2">
                <input
                  type="color"
                  value={backgroundColor}
                  onChange={(e) => changeBackgroundColor(e.target.value)}
                  className="w-8 h-8 rounded border border-gray-300"
                  disabled={!selectedTemplate}
                />
                <span className="text-sm text-gray-600">{backgroundColor}</span>
              </div>
              
              <label className="flex items-center gap-2 px-3 py-2 bg-gray-50 hover:bg-gray-100 text-gray-700 rounded-lg transition-colors cursor-pointer">
                <Upload className="h-4 w-4" />
                Background Image
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleBackgroundImageUpload}
                  className="hidden"
                  disabled={!selectedTemplate}
                />
              </label>
            </div>
          </div>

          {/* Text Controls */}
          {selectedObject && (selectedObject.type === 'text' || selectedObject.type === 'textbox') && (
            <div className="space-y-3 border-t pt-4">
              <h3 className="font-semibold text-gray-900">Text Properties</h3>
              
              {/* Font Family */}
              <div>
                <label className="block text-sm text-gray-600 mb-1">Font Family</label>
                <select
                  value={textProperties.fontFamily}
                  onChange={(e) => updateSelectedText('fontFamily', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  {fontFamilies.map((font) => (
                    <option key={font} value={font} style={{ fontFamily: font }}>
                      {font}
                    </option>
                  ))}
                </select>
              </div>

              {/* Font Size */}
              <div>
                <label className="block text-sm text-gray-600 mb-1">Font Size</label>
                <select
                  value={textProperties.fontSize}
                  onChange={(e) => updateSelectedText('fontSize', parseInt(e.target.value))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  {fontSizes.map((size) => (
                    <option key={size} value={size}>
                      {size}px
                    </option>
                  ))}
                </select>
              </div>

              {/* Text Color */}
              <div>
                <label className="block text-sm text-gray-600 mb-1">Text Color</label>
                <div className="flex items-center gap-2">
                  <input
                    type="color"
                    value={textProperties.fill}
                    onChange={(e) => updateSelectedText('fill', e.target.value)}
                    className="w-8 h-8 rounded border border-gray-300"
                  />
                  <span className="text-sm text-gray-600">{textProperties.fill}</span>
                </div>
              </div>

              {/* Text Formatting */}
              <div>
                <label className="block text-sm text-gray-600 mb-2">Formatting</label>
                <div className="flex gap-1">
                  <button
                    onClick={() => updateSelectedText('fontWeight', 'bold')}
                    className={`p-2 rounded transition-colors ${
                      selectedObject.fontWeight === 'bold'
                        ? 'bg-blue-100 text-blue-700'
                        : 'bg-gray-100 hover:bg-gray-200 text-gray-700'
                    }`}
                  >
                    <Bold className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => updateSelectedText('fontStyle', 'italic')}
                    className={`p-2 rounded transition-colors ${
                      selectedObject.fontStyle === 'italic'
                        ? 'bg-blue-100 text-blue-700'
                        : 'bg-gray-100 hover:bg-gray-200 text-gray-700'
                    }`}
                  >
                    <Italic className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => updateSelectedText('underline', !selectedObject.underline)}
                    className={`p-2 rounded transition-colors ${
                      selectedObject.underline
                        ? 'bg-blue-100 text-blue-700'
                        : 'bg-gray-100 hover:bg-gray-200 text-gray-700'
                    }`}
                  >
                    <Underline className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Text Alignment */}
              <div>
                <label className="block text-sm text-gray-600 mb-2">Text Alignment</label>
                <div className="flex gap-1">
                  <button
                    onClick={() => updateSelectedText('textAlign', 'left')}
                    className={`p-2 rounded transition-colors ${
                      selectedObject.textAlign === 'left'
                        ? 'bg-blue-100 text-blue-700'
                        : 'bg-gray-100 hover:bg-gray-200 text-gray-700'
                    }`}
                  >
                    <AlignLeft className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => updateSelectedText('textAlign', 'center')}
                    className={`p-2 rounded transition-colors ${
                      selectedObject.textAlign === 'center'
                        ? 'bg-blue-100 text-blue-700'
                        : 'bg-gray-100 hover:bg-gray-200 text-gray-700'
                    }`}
                  >
                    <AlignCenter className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => updateSelectedText('textAlign', 'right')}
                    className={`p-2 rounded transition-colors ${
                      selectedObject.textAlign === 'right'
                        ? 'bg-blue-100 text-blue-700'
                        : 'bg-gray-100 hover:bg-gray-200 text-gray-700'
                    }`}
                  >
                    <AlignRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Object Controls */}
          {selectedObject && (
            <div className="space-y-3 border-t pt-4">
              <h3 className="font-semibold text-gray-900">Object Controls</h3>
              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => selectedObject.bringToFront() && canvas.renderAll()}
                  className="flex items-center gap-2 px-3 py-2 bg-gray-50 hover:bg-gray-100 text-gray-700 rounded-lg transition-colors"
                >
                  <Move className="h-4 w-4" />
                  To Front
                </button>
                <button
                  onClick={() => selectedObject.sendToBack() && canvas.renderAll()}
                  className="flex items-center gap-2 px-3 py-2 bg-gray-50 hover:bg-gray-100 text-gray-700 rounded-lg transition-colors"
                >
                  <Move className="h-4 w-4" />
                  To Back
                </button>
                <button
                  onClick={() => {
                    const centerPoint = canvas.getCenterPoint();
                    selectedObject.center().setCoords();
                    canvas.renderAll();
                  }}
                  className="flex items-center gap-2 px-3 py-2 bg-gray-50 hover:bg-gray-100 text-gray-700 rounded-lg transition-colors"
                >
                  <RotateCw className="h-4 w-4" />
                  Center
                </button>
                <button
                  onClick={deleteSelected}
                  className="flex items-center gap-2 px-3 py-2 bg-red-50 hover:bg-red-100 text-red-700 rounded-lg transition-colors"
                >
                  <Trash2 className="h-4 w-4" />
                  Delete
                </button>
              </div>
            </div>
          )}

          {/* Help Section */}
          <div className="border-t pt-4">
            <h3 className="font-semibold text-gray-900 mb-2">Quick Tips</h3>
            <div className="text-xs text-gray-600 space-y-1">
              <p>• <strong>Double-click</strong> text to edit</p>
              <p>• <strong>Drag</strong> to move objects</p>
              <p>• <strong>Drag corners</strong> to resize</p>
              <p>• <strong>Select object</strong> to see editing options</p>
              <p>• Use <strong>Add Text/Image</strong> buttons above</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCustomizationEditor;