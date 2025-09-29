import React, { useState, useEffect, useRef, useCallback } from 'react';
import { fabric } from 'fabric';
import { 
  Type, 
  Image, 
  Download, 
  Save, 
  Bold, 
  Italic,
  AlignLeft,
  AlignCenter,
  AlignRight,
  Trash2,
  Settings,
  Layers,
  Undo,
  Redo,
  ZoomIn,
  ZoomOut,
  Square,
  Circle,
  Triangle,
  Copy,
  Lock,
  Unlock,
  X,
  ShoppingCart,
  Upload,
  Move,
  RotateCw,
  RotateCcw,
  Eye,
  Grid,
  MousePointer,
  MoveUp,
  MoveDown,
  PaintBucket,
  FileText,
  Star,
  Heart,
  Palette,
  Layers3,
  ImageIcon,
  Filter,
  Crop,
  FlipHorizontal,
  FlipVertical,
  Package
} from 'lucide-react';
import { templateCategories, getAllTemplates, getTemplatesByCategory, getTemplateById } from '../data/enhancedTemplates';
import { useCartStore } from '../store/useStore';
import toast from 'react-hot-toast';

const EnhancedProductEditor = ({ isOpen, onClose, product, selectedTemplate: initialTemplate }) => {
  const canvasRef = useRef(null);
  const fileInputRef = useRef(null);
  const logoInputRef = useRef(null);
  const [canvas, setCanvas] = useState(null);
  const addToCart = useCartStore(state => state.addItem);
  const [selectedTemplate, setSelectedTemplate] = useState(initialTemplate);
  const [selectedObject, setSelectedObject] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [zoom, setZoom] = useState(1);

  // Enhanced state management
  const [editorState, setEditorState] = useState({
    backgroundColor: '#ffffff',
    canvasWidth: 400,
    canvasHeight: 300,
    currentTool: 'select',
    showGrid: false,
    snapToGrid: false,
    gridSize: 20
  });

  // Active panel state
  const [activePanel, setActivePanel] = useState('templates');
  const [showTemplateModal, setShowTemplateModal] = useState(false);
  const [showSaveModal, setShowSaveModal] = useState(false);
  const [showExportModal, setShowExportModal] = useState(false);
  const [showOrderModal, setShowOrderModal] = useState(false);

  // Templates and categories
  const [templates, setTemplates] = useState([]);
  const [filteredTemplates, setFilteredTemplates] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Text and object properties
  const [textProperties, setTextProperties] = useState({
    fontFamily: 'Inter',
    fontSize: 16,
    fontWeight: 'normal',
    fontStyle: 'normal',
    fill: '#000000',
    textAlign: 'left',
    underline: false,
    linethrough: false
  });

  // Logo management
  const [uploadedLogos, setUploadedLogos] = useState([]);
  const [currentLogo, setCurrentLogo] = useState(null);

  // Save/Export state
  const [savedDesigns, setSavedDesigns] = useState([]);
  const [designName, setDesignName] = useState('');

  // Order state
  const [orderDetails, setOrderDetails] = useState({
    quantity: 1,
    rushOrder: false,
    deliveryDate: '',
    specialInstructions: ''
  });

  // Enhanced color palette
  const colorPalette = [
    '#000000', '#ffffff', '#ff4757', '#2ed573', '#1e90ff', '#ffa502',
    '#ff6b35', '#6c5ce7', '#fd79a8', '#00b894', '#0984e3', '#fdcb6e',
    '#e17055', '#74b9ff', '#55a3ff', '#00cec9', '#ff7675', '#a29bfe',
    '#ff3742', '#ff9ff3', '#54a0ff', '#5f27cd', '#00d2d3', '#ff9f43',
    '#10ac84', '#ee5a24', '#0abde3', '#3867d6', '#8854d0', '#f368e0'
  ];

  // Enhanced font families
  const modernFonts = [
    'Inter', 'Roboto', 'Open Sans', 'Lato', 'Montserrat', 'Poppins',
    'Source Sans Pro', 'Nunito', 'Raleway', 'Ubuntu', 'Playfair Display',
    'Merriweather', 'Oswald', 'Dancing Script', 'Pacifico', 'Lobster'
  ];

  // Initialize canvas and load templates
  useEffect(() => {
    if (isOpen && canvasRef.current) {
      initializeCanvas();
      loadTemplates();
      loadSavedDesigns();
    }
    return () => {
      if (canvas) {
        canvas.dispose();
      }
    };
  }, [isOpen]);

  // Load templates based on product category
  const loadTemplates = useCallback(async () => {
    try {
      setIsLoading(true);
      let allTemplates = [];
      
      if (product?.category) {
        // Load category-specific templates
        allTemplates = getTemplatesByCategory(product.category);
      } else {
        // Load all templates
        allTemplates = getAllTemplates();
      }
      
      setTemplates(allTemplates || []);
      setFilteredTemplates(allTemplates || []);
      
      // Auto-load template if provided
      if (initialTemplate) {
        await loadTemplate(initialTemplate);
      }
    } catch (error) {
      console.error('Error loading templates:', error);
      toast.error('Failed to load templates');
    } finally {
      setIsLoading(false);
    }
  }, [product?.category, initialTemplate]);

  // Initialize Fabric.js canvas
  const initializeCanvas = useCallback(() => {
    if (!canvasRef.current) return;

    const fabricCanvas = new fabric.Canvas(canvasRef.current, {
      width: editorState.canvasWidth,
      height: editorState.canvasHeight,
      backgroundColor: editorState.backgroundColor,
      preserveObjectStacking: true,
      selection: true,
      controlsAboveOverlay: true,
      allowTouchScrolling: false
    });

    // Enhanced object controls
    fabric.Object.prototype.set({
      transparentCorners: false,
      borderColor: '#2196F3',
      cornerColor: '#2196F3',
      cornerStyle: 'circle',
      cornerSize: 8,
      padding: 5
    });

    // Canvas event listeners
    fabricCanvas.on('selection:created', (e) => {
      setSelectedObject(e.selected[0]);
      updatePropertiesFromObject(e.selected[0]);
    });

    fabricCanvas.on('selection:updated', (e) => {
      setSelectedObject(e.selected[0]);
      updatePropertiesFromObject(e.selected[0]);
    });

    fabricCanvas.on('selection:cleared', () => {
      setSelectedObject(null);
    });

    fabricCanvas.on('object:modified', () => {
      saveCanvasState();
    });

    setCanvas(fabricCanvas);
  }, [editorState]);

  // Update properties panel from selected object
  const updatePropertiesFromObject = (obj) => {
    if (obj && obj.type === 'i-text') {
      setTextProperties({
        fontFamily: obj.fontFamily || 'Inter',
        fontSize: obj.fontSize || 16,
        fontWeight: obj.fontWeight || 'normal',
        fontStyle: obj.fontStyle || 'normal',
        fill: obj.fill || '#000000',
        textAlign: obj.textAlign || 'left',
        underline: obj.underline || false,
        linethrough: obj.linethrough || false
      });
    }
  };

  // Template loading with category-specific layouts
  const loadTemplate = useCallback(async (template) => {
    if (!canvas || !template) return;

    try {
      setIsLoading(true);
      canvas.clear();

      // Set canvas dimensions based on product type and template
      const dimensions = getCanvasDimensions(product?.category, template.type);
      canvas.setDimensions(dimensions);
      
      // Load template-specific elements
      await loadTemplateElements(template, dimensions);
      
      setSelectedTemplate(template);
      canvas.renderAll();
      saveCanvasState();
      
      toast.success(`Template "${template.name}" loaded successfully!`);
    } catch (error) {
      console.error('Error loading template:', error);
      toast.error('Failed to load template');
    } finally {
      setIsLoading(false);
    }
  }, [canvas, product]);

  // Get canvas dimensions based on product category
  const getCanvasDimensions = (category, templateType) => {
    const dimensions = {
      'business-cards': { width: 350, height: 200 },
      'flyers': { width: 400, height: 600 },
      't-shirts': { width: 300, height: 350 },
      'mugs': { width: 300, height: 200 },
      'posters': { width: 400, height: 600 },
      'banners': { width: 600, height: 200 },
      'brochures': { width: 400, height: 300 },
      'letterheads': { width: 400, height: 550 },
      default: { width: 400, height: 300 }
    };
    
    return dimensions[category] || dimensions.default;
  };

  // Load template elements based on category
  const loadTemplateElements = async (template, dimensions) => {
    const { width, height } = dimensions;
    
    // Set background color
    canvas.backgroundColor = template.backgroundColor || '#ffffff';
    
    // Add category-specific elements
    switch (product?.category) {
      case 'business-cards':
        await loadBusinessCardElements(template, width, height);
        break;
      case 'flyers':
        await loadFlyerElements(template, width, height);
        break;
      case 't-shirts':
        await loadTShirtElements(template, width, height);
        break;
      case 'mugs':
        await loadMugElements(template, width, height);
        break;
      default:
        await loadDefaultElements(template, width, height);
    }
  };

  // Business card specific elements
  const loadBusinessCardElements = async (template, width, height) => {
    // Company name
    const companyName = new fabric.IText('Your Company', {
      left: 20,
      top: 20,
      fontFamily: 'Inter',
      fontSize: 20,
      fontWeight: 'bold',
      fill: template.primaryColor || '#000000'
    });
    canvas.add(companyName);

    // Contact info
    const contactInfo = new fabric.IText('your.email@company.com\n(555) 123-4567\nwww.yourcompany.com', {
      left: 20,
      top: height - 80,
      fontFamily: 'Inter',
      fontSize: 12,
      fill: template.secondaryColor || '#666666'
    });
    canvas.add(contactInfo);

    // Logo placeholder
    const logoPlaceholder = new fabric.Rect({
      left: width - 80,
      top: 20,
      width: 60,
      height: 60,
      fill: 'transparent',
      stroke: '#cccccc',
      strokeDashArray: [5, 5]
    });
    canvas.add(logoPlaceholder);
  };

  // Flyer specific elements
  const loadFlyerElements = async (template, width, height) => {
    // Main headline
    const headline = new fabric.IText('Your Event Title', {
      left: width / 2,
      top: 50,
      fontFamily: 'Montserrat',
      fontSize: 32,
      fontWeight: 'bold',
      fill: template.primaryColor || '#000000',
      textAlign: 'center',
      originX: 'center'
    });
    canvas.add(headline);

    // Subtitle
    const subtitle = new fabric.IText('Event Description', {
      left: width / 2,
      top: 100,
      fontFamily: 'Inter',
      fontSize: 18,
      fill: template.secondaryColor || '#666666',
      textAlign: 'center',
      originX: 'center'
    });
    canvas.add(subtitle);

    // Image placeholder
    const imagePlaceholder = new fabric.Rect({
      left: 40,
      top: 150,
      width: width - 80,
      height: 200,
      fill: 'transparent',
      stroke: '#cccccc',
      strokeDashArray: [5, 5]
    });
    canvas.add(imagePlaceholder);
  };

  // T-shirt specific elements
  const loadTShirtElements = async (template, width, height) => {
    // Main design area
    const designArea = new fabric.Rect({
      left: 50,
      top: 50,
      width: width - 100,
      height: height - 100,
      fill: 'transparent',
      stroke: '#cccccc',
      strokeDashArray: [5, 5]
    });
    canvas.add(designArea);

    // Sample text
    const sampleText = new fabric.IText('Your Design Here', {
      left: width / 2,
      top: height / 2,
      fontFamily: 'Poppins',
      fontSize: 24,
      fontWeight: 'bold',
      fill: template.primaryColor || '#000000',
      textAlign: 'center',
      originX: 'center',
      originY: 'center'
    });
    canvas.add(sampleText);
  };

  // Mug specific elements
  const loadMugElements = async (template, width, height) => {
    // Mug printing area
    const printArea = new fabric.Rect({
      left: 30,
      top: 30,
      width: width - 60,
      height: height - 60,
      fill: 'transparent',
      stroke: '#cccccc',
      strokeDashArray: [5, 5]
    });
    canvas.add(printArea);

    // Sample text
    const mugText = new fabric.IText('Custom Mug Text', {
      left: width / 2,
      top: height / 2,
      fontFamily: 'Inter',
      fontSize: 18,
      fill: template.primaryColor || '#000000',
      textAlign: 'center',
      originX: 'center',
      originY: 'center'
    });
    canvas.add(mugText);
  };

  // Default elements for other categories
  const loadDefaultElements = async (template, width, height) => {
    const defaultText = new fabric.IText('Your Custom Design', {
      left: width / 2,
      top: height / 2,
      fontFamily: 'Inter',
      fontSize: 20,
      fill: template.primaryColor || '#000000',
      textAlign: 'center',
      originX: 'center',
      originY: 'center'
    });
    canvas.add(defaultText);
  };

  // Add text with enhanced properties
  const addText = useCallback(() => {
    if (!canvas) return;

    const text = new fabric.IText('Click to edit text', {
      left: 50,
      top: 50,
      fontFamily: textProperties.fontFamily,
      fontSize: textProperties.fontSize,
      fontWeight: textProperties.fontWeight,
      fontStyle: textProperties.fontStyle,
      fill: textProperties.fill,
      textAlign: textProperties.textAlign,
      underline: textProperties.underline,
      linethrough: textProperties.linethrough
    });

    canvas.add(text);
    canvas.setActiveObject(text);
    canvas.renderAll();
    saveCanvasState();
  }, [canvas, textProperties]);

  // Enhanced logo upload and management
  const handleLogoUpload = useCallback((event) => {
    const file = event.target.files[0];
    if (!file || !canvas) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      fabric.Image.fromURL(e.target.result, (img) => {
        // Scale image to reasonable size
        const maxWidth = 150;
        const maxHeight = 150;
        const scale = Math.min(maxWidth / img.width, maxHeight / img.height);
        
        img.set({
          left: 50,
          top: 50,
          scaleX: scale,
          scaleY: scale,
          selectable: true,
          hasRotatingPoint: true
        });

        canvas.add(img);
        canvas.setActiveObject(img);
        canvas.renderAll();
        saveCanvasState();

        // Add to uploaded logos list
        setUploadedLogos(prev => [...prev, {
          id: Date.now(),
          name: file.name,
          src: e.target.result,
          img: img
        }]);

        toast.success('Logo uploaded successfully!');
      });
    };
    reader.readAsDataURL(file);
    event.target.value = '';
  }, [canvas]);

  // Add shapes with enhanced properties
  const addShape = useCallback((shapeType) => {
    if (!canvas) return;

    let shape;
    const commonProps = {
      left: 100,
      top: 100,
      fill: 'rgba(0, 123, 255, 0.8)',
      stroke: '#007bff',
      strokeWidth: 2
    };

    switch (shapeType) {
      case 'rectangle':
        shape = new fabric.Rect({ ...commonProps, width: 100, height: 60 });
        break;
      case 'circle':
        shape = new fabric.Circle({ ...commonProps, radius: 50 });
        break;
      case 'triangle':
        shape = new fabric.Triangle({ ...commonProps, width: 80, height: 80 });
        break;
      default:
        return;
    }

    canvas.add(shape);
    canvas.setActiveObject(shape);
    canvas.renderAll();
    saveCanvasState();
  }, [canvas]);

  // Enhanced save functionality
  const saveDesign = useCallback(() => {
    if (!canvas) return;

    const designData = {
      id: Date.now(),
      name: designName || `Design ${Date.now()}`,
      productId: product?.id,
      productCategory: product?.category,
      canvasData: JSON.stringify(canvas.toJSON()),
      thumbnail: canvas.toDataURL({ format: 'png', quality: 0.3 }),
      createdAt: new Date().toISOString(),
      dimensions: {
        width: canvas.width,
        height: canvas.height
      }
    };

    // Save to localStorage
    const savedDesigns = JSON.parse(localStorage.getItem('savedDesigns') || '[]');
    savedDesigns.push(designData);
    localStorage.setItem('savedDesigns', JSON.stringify(savedDesigns));

    setSavedDesigns(savedDesigns);
    setShowSaveModal(false);
    setDesignName('');
    
    toast.success('Design saved successfully!');
  }, [canvas, designName, product]);

  // Load saved design
  const loadSavedDesign = useCallback((design) => {
    if (!canvas) return;

    try {
      setIsLoading(true);
      canvas.loadFromJSON(design.canvasData, () => {
        canvas.renderAll();
        toast.success('Design loaded successfully!');
        setIsLoading(false);
      });
    } catch (error) {
      console.error('Error loading saved design:', error);
      toast.error('Failed to load design');
      setIsLoading(false);
    }
  }, [canvas]);

  // Load saved designs from localStorage
  const loadSavedDesigns = useCallback(() => {
    const designs = JSON.parse(localStorage.getItem('savedDesigns') || '[]');
    setSavedDesigns(designs.filter(design => design.productId === product?.id));
  }, [product?.id]);

  // Enhanced export functionality
  const exportDesign = useCallback((format) => {
    if (!canvas) return;

    try {
      let dataURL;
      let filename = `${product?.name || 'design'}_${Date.now()}`;

      switch (format) {
        case 'png':
          dataURL = canvas.toDataURL({ format: 'png', quality: 1 });
          filename += '.png';
          break;
        case 'jpeg':
          dataURL = canvas.toDataURL({ format: 'jpeg', quality: 0.9 });
          filename += '.jpg';
          break;
        case 'svg':
          const svgData = canvas.toSVG();
          const blob = new Blob([svgData], { type: 'image/svg+xml' });
          dataURL = URL.createObjectURL(blob);
          filename += '.svg';
          break;
        case 'pdf':
          // For PDF, we'll use the PNG format and let the user handle PDF conversion
          dataURL = canvas.toDataURL({ format: 'png', quality: 1 });
          filename += '.png';
          toast.info('For PDF export, use the PNG and convert using your preferred PDF tool');
          break;
        default:
          return;
      }

      // Create download link
      const link = document.createElement('a');
      link.href = dataURL;
      link.download = filename;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      if (format === 'svg') {
        URL.revokeObjectURL(dataURL);
      }

      setShowExportModal(false);
      toast.success(`Design exported as ${format.toUpperCase()}!`);
    } catch (error) {
      console.error('Export error:', error);
      toast.error('Failed to export design');
    }
  }, [canvas, product]);

  // Save canvas state for undo/redo
  const saveCanvasState = useCallback(() => {
    if (!canvas) return;
    // Implementation for undo/redo functionality would go here
  }, [canvas]);

  // Place order with custom design
  const placeOrder = useCallback(() => {
    if (!canvas) return;

    try {
      const designData = canvas.toDataURL({ format: 'png', quality: 1 });
      
      const customProduct = {
        ...product,
        id: `${product.id}_custom_${Date.now()}`,
        name: `Custom ${product.name}`,
        customization: {
          isCustomized: true,
          designData: designData,
          canvasData: JSON.stringify(canvas.toJSON()),
          templateName: selectedTemplate?.name || 'Custom Design',
          quantity: orderDetails.quantity,
          rushOrder: orderDetails.rushOrder,
          deliveryDate: orderDetails.deliveryDate,
          specialInstructions: orderDetails.specialInstructions
        },
        price: product.price + (orderDetails.rushOrder ? 25 : 0), // Add rush order fee
        image: designData
      };

      const success = addToCart(customProduct, orderDetails.quantity);
      
      if (success) {
        toast.success(`Custom ${product.name} added to cart!`);
        setShowOrderModal(false);
        onClose();
      } else {
        toast.error('Failed to add to cart');
      }
    } catch (error) {
      console.error('Order placement error:', error);
      toast.error('Failed to place order');
    }
  }, [canvas, product, selectedTemplate, orderDetails, addToCart, onClose]);

  // Filter templates based on search and category
  useEffect(() => {
    let filtered = templates;

    if (selectedCategory !== 'all') {
      filtered = filtered.filter(template => template.category === selectedCategory);
    }

    if (searchQuery) {
      filtered = filtered.filter(template => 
        template.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        template.description?.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    setFilteredTemplates(filtered);
  }, [templates, selectedCategory, searchQuery]);

  // Update text properties on selected object
  useEffect(() => {
    if (selectedObject && selectedObject.type === 'i-text' && canvas) {
      selectedObject.set(textProperties);
      canvas.renderAll();
    }
  }, [textProperties, selectedObject, canvas]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black bg-opacity-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg w-full max-w-7xl h-full max-h-[95vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b">
          <div>
            <h2 className="text-xl font-bold">Enhanced Product Editor</h2>
            <p className="text-sm text-gray-600">
              Customize your {product?.name} with advanced design tools
            </p>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-lg">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex flex-1 overflow-hidden">
          {/* Left Sidebar - Tools */}
          <div className="w-64 border-r bg-gray-50 flex flex-col">
            {/* Tool Tabs */}
            <div className="flex border-b">
              {[
                { id: 'templates', label: 'Templates', icon: FileText },
                { id: 'elements', label: 'Elements', icon: Layers3 },
                { id: 'uploads', label: 'Uploads', icon: Upload },
                { id: 'saved', label: 'Saved', icon: Save }
              ].map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setActivePanel(tab.id)}
                  className={`flex-1 p-3 text-xs font-medium flex items-center justify-center space-x-1 ${
                    activePanel === tab.id 
                      ? 'bg-white border-b-2 border-blue-500 text-blue-600' 
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  <tab.icon className="w-4 h-4" />
                  <span>{tab.label}</span>
                </button>
              ))}
            </div>

            {/* Panel Content */}
            <div className="flex-1 overflow-y-auto p-4">
              {activePanel === 'templates' && (
                <div className="space-y-4">
                  <div>
                    <input
                      type="text"
                      placeholder="Search templates..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full px-3 py-2 border rounded-lg text-sm"
                    />
                  </div>
                  
                  <div>
                    <select
                      value={selectedCategory}
                      onChange={(e) => setSelectedCategory(e.target.value)}
                      className="w-full px-3 py-2 border rounded-lg text-sm"
                    >
                      <option value="all">All Categories</option>
                      {templateCategories.map(category => (
                        <option key={category.id} value={category.id}>
                          {category.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    {filteredTemplates.map(template => (
                      <button
                        key={template.id}
                        onClick={() => loadTemplate(template)}
                        className="p-2 border rounded-lg hover:border-blue-500 text-left"
                      >
                        <div className="w-full h-16 bg-gray-100 rounded mb-2 flex items-center justify-center">
                          <FileText className="w-6 h-6 text-gray-400" />
                        </div>
                        <div className="text-xs font-medium truncate">{template.name}</div>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {activePanel === 'elements' && (
                <div className="space-y-4">
                  <div>
                    <h3 className="font-medium mb-2">Text</h3>
                    <button
                      onClick={addText}
                      className="w-full p-3 border rounded-lg hover:bg-gray-50 flex items-center space-x-2"
                    >
                      <Type className="w-4 h-4" />
                      <span>Add Text</span>
                    </button>
                  </div>

                  <div>
                    <h3 className="font-medium mb-2">Shapes</h3>
                    <div className="grid grid-cols-3 gap-2">
                      <button
                        onClick={() => addShape('rectangle')}
                        className="p-3 border rounded-lg hover:bg-gray-50"
                      >
                        <Square className="w-4 h-4 mx-auto" />
                      </button>
                      <button
                        onClick={() => addShape('circle')}
                        className="p-3 border rounded-lg hover:bg-gray-50"
                      >
                        <Circle className="w-4 h-4 mx-auto" />
                      </button>
                      <button
                        onClick={() => addShape('triangle')}
                        className="p-3 border rounded-lg hover:bg-gray-50"
                      >
                        <Triangle className="w-4 h-4 mx-auto" />
                      </button>
                    </div>
                  </div>

                  <div>
                    <h3 className="font-medium mb-2">Colors</h3>
                    <div className="grid grid-cols-6 gap-1">
                      {colorPalette.map(color => (
                        <button
                          key={color}
                          onClick={() => {
                            if (selectedObject) {
                              selectedObject.set('fill', color);
                              canvas.renderAll();
                            }
                          }}
                          className="w-8 h-8 rounded border border-gray-300"
                          style={{ backgroundColor: color }}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {activePanel === 'uploads' && (
                <div className="space-y-4">
                  <div>
                    <button
                      onClick={() => logoInputRef.current?.click()}
                      className="w-full p-3 border-2 border-dashed border-gray-300 rounded-lg hover:border-blue-500 flex flex-col items-center space-y-2"
                    >
                      <Upload className="w-6 h-6 text-gray-400" />
                      <span className="text-sm text-gray-600">Upload Logo/Image</span>
                    </button>
                    <input
                      ref={logoInputRef}
                      type="file"
                      accept="image/*"
                      onChange={handleLogoUpload}
                      className="hidden"
                    />
                  </div>

                  {uploadedLogos.length > 0 && (
                    <div>
                      <h3 className="font-medium mb-2">Uploaded Images</h3>
                      <div className="space-y-2">
                        {uploadedLogos.map(logo => (
                          <div key={logo.id} className="flex items-center space-x-2 p-2 border rounded">
                            <img src={logo.src} alt={logo.name} className="w-8 h-8 object-cover rounded" />
                            <span className="text-xs flex-1 truncate">{logo.name}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {activePanel === 'saved' && (
                <div className="space-y-4">
                  <button
                    onClick={() => setShowSaveModal(true)}
                    className="w-full p-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center justify-center space-x-2"
                  >
                    <Save className="w-4 h-4" />
                    <span>Save Design</span>
                  </button>

                  {savedDesigns.length > 0 && (
                    <div>
                      <h3 className="font-medium mb-2">Your Designs</h3>
                      <div className="space-y-2">
                        {savedDesigns.map(design => (
                          <div key={design.id} className="border rounded-lg p-2">
                            <img 
                              src={design.thumbnail} 
                              alt={design.name}
                              className="w-full h-16 object-cover rounded mb-2"
                            />
                            <div className="text-xs font-medium truncate">{design.name}</div>
                            <button
                              onClick={() => loadSavedDesign(design)}
                              className="text-xs text-blue-600 hover:underline mt-1"
                            >
                              Load Design
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Main Canvas Area */}
          <div className="flex-1 flex flex-col">
            {/* Toolbar */}
            <div className="border-b p-4 flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <button className="p-2 hover:bg-gray-100 rounded">
                  <Undo className="w-4 h-4" />
                </button>
                <button className="p-2 hover:bg-gray-100 rounded">
                  <Redo className="w-4 h-4" />
                </button>
                <div className="w-px h-6 bg-gray-300" />
                <button className="p-2 hover:bg-gray-100 rounded">
                  <ZoomIn className="w-4 h-4" />
                </button>
                <button className="p-2 hover:bg-gray-100 rounded">
                  <ZoomOut className="w-4 h-4" />
                </button>
              </div>

              <div className="flex items-center space-x-2">
                <button
                  onClick={() => setShowExportModal(true)}
                  className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 flex items-center space-x-2"
                >
                  <Download className="w-4 h-4" />
                  <span>Export</span>
                </button>
                <button
                  onClick={() => setShowOrderModal(true)}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center space-x-2"
                >
                  <ShoppingCart className="w-4 h-4" />
                  <span>Order Now</span>
                </button>
              </div>
            </div>

            {/* Canvas Container */}
            <div className="flex-1 flex items-center justify-center bg-gray-100 p-8">
              <div className="bg-white shadow-lg rounded-lg p-4">
                <canvas ref={canvasRef} />
              </div>
            </div>
          </div>

          {/* Right Sidebar - Properties */}
          {selectedObject && (
            <div className="w-64 border-l bg-gray-50 p-4">
              <h3 className="font-medium mb-4">Properties</h3>
              
              {selectedObject.type === 'i-text' && (
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium mb-1">Font Family</label>
                    <select
                      value={textProperties.fontFamily}
                      onChange={(e) => setTextProperties(prev => ({ ...prev, fontFamily: e.target.value }))}
                      className="w-full px-3 py-2 border rounded-lg text-sm"
                    >
                      {modernFonts.map(font => (
                        <option key={font} value={font}>{font}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-1">Font Size</label>
                    <input
                      type="number"
                      value={textProperties.fontSize}
                      onChange={(e) => setTextProperties(prev => ({ ...prev, fontSize: parseInt(e.target.value) }))}
                      className="w-full px-3 py-2 border rounded-lg text-sm"
                      min="8"
                      max="200"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-1">Style</label>
                    <div className="flex space-x-2">
                      <button
                        onClick={() => setTextProperties(prev => ({ 
                          ...prev, 
                          fontWeight: prev.fontWeight === 'bold' ? 'normal' : 'bold' 
                        }))}
                        className={`p-2 border rounded ${textProperties.fontWeight === 'bold' ? 'bg-blue-100 border-blue-500' : ''}`}
                      >
                        <Bold className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => setTextProperties(prev => ({ 
                          ...prev, 
                          fontStyle: prev.fontStyle === 'italic' ? 'normal' : 'italic' 
                        }))}
                        className={`p-2 border rounded ${textProperties.fontStyle === 'italic' ? 'bg-blue-100 border-blue-500' : ''}`}
                      >
                        <Italic className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-1">Color</label>
                    <input
                      type="color"
                      value={textProperties.fill}
                      onChange={(e) => setTextProperties(prev => ({ ...prev, fill: e.target.value }))}
                      className="w-full h-10 border rounded-lg"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-1">Alignment</label>
                    <div className="flex space-x-2">
                      {[
                        { value: 'left', icon: AlignLeft },
                        { value: 'center', icon: AlignCenter },
                        { value: 'right', icon: AlignRight }
                      ].map(({ value, icon: Icon }) => (
                        <button
                          key={value}
                          onClick={() => setTextProperties(prev => ({ ...prev, textAlign: value }))}
                          className={`p-2 border rounded ${textProperties.textAlign === value ? 'bg-blue-100 border-blue-500' : ''}`}
                        >
                          <Icon className="w-4 h-4" />
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              <div className="mt-6 pt-4 border-t">
                <button
                  onClick={() => {
                    if (selectedObject && canvas) {
                      canvas.remove(selectedObject);
                      canvas.renderAll();
                      setSelectedObject(null);
                    }
                  }}
                  className="w-full p-2 bg-red-600 text-white rounded-lg hover:bg-red-700 flex items-center justify-center space-x-2"
                >
                  <Trash2 className="w-4 h-4" />
                  <span>Delete</span>
                </button>
              </div>
            </div>
          )}
        </div>

        {isLoading && (
          <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
            <div className="bg-white p-4 rounded-lg">
              <div className="flex items-center space-x-3">
                <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-600"></div>
                <span>Loading...</span>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Save Modal */}
      {showSaveModal && (
        <div className="fixed inset-0 z-60 bg-black bg-opacity-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <h3 className="text-lg font-bold mb-4">Save Design</h3>
            <input
              type="text"
              placeholder="Enter design name..."
              value={designName}
              onChange={(e) => setDesignName(e.target.value)}
              className="w-full px-3 py-2 border rounded-lg mb-4"
            />
            <div className="flex space-x-3">
              <button
                onClick={() => setShowSaveModal(false)}
                className="flex-1 px-4 py-2 border rounded-lg hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                onClick={saveDesign}
                className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Export Modal */}
      {showExportModal && (
        <div className="fixed inset-0 z-60 bg-black bg-opacity-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <h3 className="text-lg font-bold mb-4">Export Design</h3>
            <div className="space-y-3">
              {[
                { format: 'png', label: 'PNG (High Quality)', desc: 'Best for web and printing' },
                { format: 'jpeg', label: 'JPEG (Compressed)', desc: 'Smaller file size' },
                { format: 'svg', label: 'SVG (Vector)', desc: 'Scalable vector format' },
                { format: 'pdf', label: 'PDF Ready', desc: 'Print-ready format' }
              ].map(({ format, label, desc }) => (
                <button
                  key={format}
                  onClick={() => exportDesign(format)}
                  className="w-full p-3 border rounded-lg hover:bg-gray-50 text-left"
                >
                  <div className="font-medium">{label}</div>
                  <div className="text-sm text-gray-600">{desc}</div>
                </button>
              ))}
            </div>
            <button
              onClick={() => setShowExportModal(false)}
              className="w-full mt-4 px-4 py-2 border rounded-lg hover:bg-gray-50"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Order Modal */}
      {showOrderModal && (
        <div className="fixed inset-0 z-60 bg-black bg-opacity-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <h3 className="text-lg font-bold mb-4">Place Order</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">Quantity</label>
                <input
                  type="number"
                  value={orderDetails.quantity}
                  onChange={(e) => setOrderDetails(prev => ({ ...prev, quantity: parseInt(e.target.value) }))}
                  className="w-full px-3 py-2 border rounded-lg"
                  min="1"
                />
              </div>
              
              <div className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  id="rushOrder"
                  checked={orderDetails.rushOrder}
                  onChange={(e) => setOrderDetails(prev => ({ ...prev, rushOrder: e.target.checked }))}
                />
                <label htmlFor="rushOrder" className="text-sm">
                  Rush Order (+$25) - 24 hour delivery
                </label>
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">Special Instructions</label>
                <textarea
                  value={orderDetails.specialInstructions}
                  onChange={(e) => setOrderDetails(prev => ({ ...prev, specialInstructions: e.target.value }))}
                  className="w-full px-3 py-2 border rounded-lg"
                  rows="3"
                  placeholder="Any special requirements..."
                />
              </div>

              <div className="border-t pt-4">
                <div className="flex justify-between text-sm mb-2">
                  <span>Base Price:</span>
                  <span>${product?.price}</span>
                </div>
                {orderDetails.rushOrder && (
                  <div className="flex justify-between text-sm mb-2">
                    <span>Rush Order:</span>
                    <span>+$25</span>
                  </div>
                )}
                <div className="flex justify-between font-bold">
                  <span>Total:</span>
                  <span>${(product?.price || 0) + (orderDetails.rushOrder ? 25 : 0)}</span>
                </div>
              </div>
            </div>

            <div className="flex space-x-3 mt-6">
              <button
                onClick={() => setShowOrderModal(false)}
                className="flex-1 px-4 py-2 border rounded-lg hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                onClick={placeOrder}
                className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
              >
                Add to Cart
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default EnhancedProductEditor;