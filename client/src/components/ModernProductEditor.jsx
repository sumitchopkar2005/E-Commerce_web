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
  MoveDown
} from 'lucide-react';
import { templateCategories, getAllTemplates } from '../data/templates';
import { useCartStore } from '../store/useStore';
import toast from 'react-hot-toast';

const ModernProductEditor = ({ isOpen, onClose, product, selectedTemplate: initialTemplate }) => {
  const canvasRef = useRef(null);
  const fileInputRef = useRef(null);
  const [canvas, setCanvas] = useState(null);
  const addToCart = useCartStore(state => state.addItem);
  const [selectedTemplate, setSelectedTemplate] = useState(initialTemplate);
  const [selectedObject, setSelectedObject] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [zoom, setZoom] = useState(1);
  const [history, setHistory] = useState([]);
  const [historyStep, setHistoryStep] = useState(-1);

  // Modern state management
  const [editorState, setEditorState] = useState({
    backgroundColor: '#ffffff',
    canvasWidth: 400,
    canvasHeight: 300
  });

  // Text properties
  const [textProperties, setTextProperties] = useState({
    fontFamily: 'Inter',
    fontSize: 16,
    fontWeight: 'normal',
    fontStyle: 'normal',
    fill: '#000000',
    textAlign: 'left'
  });

  // Color palette
  const colorPalette = [
    '#000000', '#ffffff', '#ff4757', '#2ed573', '#1e90ff', '#ffa502',
    '#ff6b35', '#6c5ce7', '#fd79a8', '#00b894', '#0984e3', '#fdcb6e',
    '#e17055', '#74b9ff', '#55a3ff', '#00cec9', '#ff7675', '#a29bfe'
  ];

  // Modern font families
  const modernFonts = [
    'Inter', 'Roboto', 'Open Sans', 'Lato', 'Montserrat', 'Poppins',
    'Source Sans Pro', 'Nunito', 'Raleway', 'Ubuntu', 'Arial', 'Helvetica'
  ];

  // Get all templates and filter - with error handling
  const [templates, setTemplates] = useState([]);
  const [filteredTemplates, setFilteredTemplates] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('all');

  // Load templates safely
  useEffect(() => {
    try {
      const allTemplates = getAllTemplates();
      setTemplates(allTemplates || []);
      setFilteredTemplates(allTemplates || []);
    } catch (error) {
      console.error('Error loading templates:', error);
      setTemplates([]);
      setFilteredTemplates([]);
      toast.error('Failed to load templates');
    }
  }, []);

  // Filter templates by category
  useEffect(() => {
    if (selectedCategory === 'all') {
      setFilteredTemplates(templates);
    } else {
      setFilteredTemplates(templates.filter(t => t.category === selectedCategory));
    }
  }, [selectedCategory, templates]);

  // Canvas state management - defined early to avoid dependency issues
  const saveCanvasState = useCallback(() => {
    if (!canvas) return;
    
    try {
      const newHistory = history.slice(0, historyStep + 1);
      const canvasState = JSON.stringify(canvas.toJSON());
      newHistory.push(canvasState);
      
      if (newHistory.length > 50) newHistory.shift();
      
      setHistory(newHistory);
      setHistoryStep(newHistory.length - 1);
    } catch (error) {
      console.warn('Error saving canvas state:', error);
    }
  }, [canvas, history, historyStep]);

  // Initialize canvas with proper error handling
  useEffect(() => {
    if (canvasRef.current && !canvas && isOpen) {
      try {
        const fabricCanvas = new fabric.Canvas(canvasRef.current, {
          width: editorState.canvasWidth,
          height: editorState.canvasHeight,
          backgroundColor: editorState.backgroundColor,
          preserveObjectStacking: true,
          selection: true,
          renderOnAddRemove: true,
          skipTargetFind: false,
          allowTouchScrolling: false,
          centeredScaling: false,
          centeredRotation: false
        });

        // Enhanced event handlers
        fabricCanvas.on('selection:created', (e) => {
          const activeObject = e.selected?.[0] || e.target;
          setSelectedObject(activeObject);
          if (activeObject && (activeObject.type === 'text' || activeObject.type === 'textbox')) {
            updateTextProperties(activeObject);
          }
        });

        fabricCanvas.on('selection:updated', (e) => {
          const activeObject = e.selected?.[0] || e.target;
          setSelectedObject(activeObject);
          if (activeObject && (activeObject.type === 'text' || activeObject.type === 'textbox')) {
            updateTextProperties(activeObject);
          }
        });

        fabricCanvas.on('selection:cleared', () => {
          setSelectedObject(null);
        });

        fabricCanvas.on('object:modified', () => {
          setTimeout(saveCanvasState, 10);
        });

        fabricCanvas.on('object:added', () => {
          setTimeout(saveCanvasState, 10);
        });

        fabricCanvas.on('object:removed', () => {
          setTimeout(saveCanvasState, 10);
        });

        fabricCanvas.on('mouse:dblclick', (e) => {
          if (e.target && (e.target.type === 'text' || e.target.type === 'textbox')) {
            e.target.enterEditing();
            e.target.selectAll();
          }
        });

        setCanvas(fabricCanvas);

        // Save initial state
        setTimeout(() => {
          saveCanvasState();
        }, 100);

        return () => {
          fabricCanvas.dispose();
        };
      } catch (error) {
        console.error('Error initializing canvas:', error);
        toast.error('Failed to initialize canvas');
      }
    }
  }, [isOpen, editorState.canvasWidth, editorState.canvasHeight, saveCanvasState]);

  // Keyboard shortcuts
  useEffect(() => {
    if (!isOpen || !canvas) return;

    const handleKeyDown = (e) => {
      // Check if user is typing in an input field or textarea
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;

      // Prevent default for our shortcuts
      const shortcuts = ['Delete', 'Backspace'];
      if (shortcuts.includes(e.key) || (e.ctrlKey && ['z', 'y', 'd', 's'].includes(e.key.toLowerCase()))) {
        e.preventDefault();
      }

      try {
        switch (e.key) {
          case 'Delete':
          case 'Backspace':
            if (selectedObject && canvas) {
              // Delete object inline
              canvas.remove(selectedObject);
              canvas.renderAll();
              setSelectedObject(null);
              toast.success('Object deleted');
            }
            break;
          default:
            if (e.ctrlKey) {
              switch (e.key.toLowerCase()) {
                case 'z':
                  // Undo
                  if (historyStep > 0) {
                    const previousState = history[historyStep - 1];
                    if (previousState) {
                      setHistoryStep(prev => prev - 1);
                      canvas.loadFromJSON(previousState, () => {
                        canvas.renderAll();
                        toast.success('Undone');
                      });
                    }
                  }
                  break;
                case 'y':
                  // Redo
                  if (historyStep < history.length - 1) {
                    const nextState = history[historyStep + 1];
                    if (nextState) {
                      setHistoryStep(prev => prev + 1);
                      canvas.loadFromJSON(nextState, () => {
                        canvas.renderAll();
                        toast.success('Redone');
                      });
                    }
                  }
                  break;
                case 'd':
                  // Duplicate inline
                  if (selectedObject && canvas) {
                    selectedObject.clone((cloned) => {
                      cloned.set({
                        left: cloned.left + 20,
                        top: cloned.top + 20
                      });
                      canvas.add(cloned);
                      canvas.setActiveObject(cloned);
                      canvas.renderAll();
                      setSelectedObject(cloned);
                      toast.success('Object duplicated');
                    });
                  }
                  break;
                case 's':
                  // Save/Export
                  if (canvas) {
                    const dataURL = canvas.toDataURL({
                      format: 'png',
                      quality: 1,
                      multiplier: 2
                    });
                    const link = document.createElement('a');
                    link.download = `design-${Date.now()}.png`;
                    link.href = dataURL;
                    document.body.appendChild(link);
                    link.click();
                    document.body.removeChild(link);
                    toast.success('Design exported successfully');
                  }
                  break;
              }
            }
            break;
        }
      } catch (error) {
        console.error('Keyboard shortcut error:', error);
        toast.error('Keyboard shortcut failed');
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, canvas, selectedObject, historyStep, history]);

  // Event handlers
  const handleObjectSelection = useCallback((e) => {
    const activeObject = e.selected?.[0] || e.target;
    setSelectedObject(activeObject);
    if (activeObject && (activeObject.type === 'text' || activeObject.type === 'textbox')) {
      updateTextProperties(activeObject);
    }
  }, []);

  const handleSelectionCleared = useCallback(() => {
    setSelectedObject(null);
  }, []);

  const handleDoubleClick = useCallback((e) => {
    if (e.target && (e.target.type === 'text' || e.target.type === 'textbox')) {
      e.target.enterEditing();
      e.target.selectAll();
    }
  }, []);



  // Undo/Redo functionality
  const undo = useCallback(() => {
    if (!canvas || historyStep <= 0) return;
    
    const previousState = history[historyStep - 1];
    canvas.loadFromJSON(previousState, () => {
      canvas.renderAll();
      setHistoryStep(historyStep - 1);
    });
  }, [canvas, history, historyStep]);

  const redo = useCallback(() => {
    if (!canvas || historyStep >= history.length - 1) return;
    
    const nextState = history[historyStep + 1];
    canvas.loadFromJSON(nextState, () => {
      canvas.renderAll();
      setHistoryStep(historyStep + 1);
    });
  }, [canvas, history, historyStep]);

  // Template selection
  const selectTemplate = useCallback((template) => {
    if (!canvas) return;

    setSelectedTemplate(template);
    setIsLoading(true);

    canvas.clear();
    
    const width = template.dimensions?.width || 400;
    const height = template.dimensions?.height || 300;
    
    canvas.setDimensions({ width, height });
    setEditorState(prev => ({ ...prev, canvasWidth: width, canvasHeight: height }));

    const bgColor = template.layout?.backgroundColor || '#ffffff';
    canvas.backgroundColor = bgColor;
    setEditorState(prev => ({ ...prev, backgroundColor: bgColor }));

    loadTemplateContent(template, width, height);
    
    setTimeout(() => {
      saveCanvasState();
      setIsLoading(false);
    }, 100);
  }, [canvas, saveCanvasState]);

  // Load template content
  const loadTemplateContent = (template, width, height) => {
    const defaultContent = getTemplateDefaultContent(template, width, height);
    
    defaultContent.forEach((item) => {
      if (item.type === 'text') {
        const textObj = new fabric.Textbox(item.text, {
          left: item.left,
          top: item.top,
          fontSize: item.fontSize || 16,
          fontWeight: item.fontWeight || 'normal',
          fontFamily: item.fontFamily || 'Inter',
          fill: item.fill || '#000000',
          textAlign: item.textAlign || 'left',
          width: item.width || 200,
          editable: true,
          splitByGrapheme: true
        });
        
        if (item.textAlign === 'center') {
          textObj.set({ originX: 'center', originY: 'top' });
        }
        
        canvas.add(textObj);
      }
    });

    canvas.renderAll();
  };

  // Get template default content
  const getTemplateDefaultContent = (template, width, height) => {
    const contentMap = {
      'business-cards': [
        { type: 'text', text: 'COMPANY NAME', left: 20, top: 20, fontSize: 18, fontWeight: 'bold', fill: '#1f2937' },
        { type: 'text', text: 'Your Name', left: 20, top: 50, fontSize: 14, fill: '#374151' },
        { type: 'text', text: 'Job Title', left: 20, top: 70, fontSize: 12, fill: '#6b7280' },
        { type: 'text', text: 'email@company.com', left: 20, top: 95, fontSize: 11, fill: '#6b7280' },
        { type: 'text', text: '+1 (555) 123-4567', left: 20, top: 110, fontSize: 11, fill: '#6b7280' }
      ],
      'tshirts': [
        { type: 'text', text: 'Custom Design', left: width/2, top: height/2 - 30, fontSize: 24, fontWeight: 'bold', textAlign: 'center', width: width - 40 },
        { type: 'text', text: 'Your Text Here', left: width/2, top: height/2 + 10, fontSize: 16, textAlign: 'center', width: width - 40 }
      ],
      'mugs': [
        { type: 'text', text: 'Custom Mug', left: width/2, top: height/2 - 15, fontSize: 20, fontWeight: 'bold', textAlign: 'center', width: width - 40 },
        { type: 'text', text: 'Personal Message', left: width/2, top: height/2 + 15, fontSize: 14, textAlign: 'center', width: width - 40 }
      ],
      'invitations': [
        { type: 'text', text: 'You\'re Invited!', left: width/2, top: 40, fontSize: 28, fontWeight: 'bold', textAlign: 'center', width: width - 40, fill: '#dc2626' },
        { type: 'text', text: 'Event Name', left: width/2, top: 90, fontSize: 20, textAlign: 'center', width: width - 40 },
        { type: 'text', text: 'Date & Time', left: width/2, top: 120, fontSize: 16, textAlign: 'center', width: width - 40 },
        { type: 'text', text: 'Venue Address', left: width/2, top: 150, fontSize: 14, textAlign: 'center', width: width - 40 }
      ]
    };

    return contentMap[template.category] || [
      { type: 'text', text: 'Click to Edit', left: 50, top: 50, fontSize: 16 }
    ];
  };

  // Enhanced text addition with better styling
  const addText = useCallback(() => {
    if (!canvas) {
      toast.error('Canvas not initialized');
      return;
    }

    try {
      const text = new fabric.Textbox('Double-click to edit', {
        left: 50,
        top: 50,
        fontSize: textProperties.fontSize,
        fontFamily: textProperties.fontFamily,
        fill: textProperties.fill,
        fontWeight: textProperties.fontWeight,
        fontStyle: textProperties.fontStyle,
        textAlign: textProperties.textAlign,
        width: 200,
        editable: true,
        splitByGrapheme: true,
        padding: 4,
        borderColor: '#3b82f6',
        cornerColor: '#3b82f6',
        cornerSize: 8,
        transparentCorners: false,
        lockRotation: false,
        hasControls: true,
        hasBorders: true
      });

      canvas.add(text);
      canvas.setActiveObject(text);
      canvas.renderAll();
      
      // Auto-focus for editing
      setTimeout(() => {
        text.enterEditing();
        text.selectAll();
      }, 100);

      toast.success('Text added to canvas');
    } catch (error) {
      console.error('Error adding text:', error);
      toast.error('Failed to add text');
    }
  }, [canvas, textProperties]);

  // Enhanced image upload with validation and error handling
  const handleImageUpload = useCallback((event) => {
    if (!canvas) {
      toast.error('Canvas not initialized');
      return;
    }

    const file = event.target.files[0];
    if (!file) return;

    // Validate file type
    if (!file.type.startsWith('image/')) {
      toast.error('Please select a valid image file');
      event.target.value = '';
      return;
    }

    // Validate file size (max 10MB)
    if (file.size > 10 * 1024 * 1024) {
      toast.error('Image size must be less than 10MB');
      event.target.value = '';
      return;
    }

    try {
      const reader = new FileReader();
      reader.onload = (e) => {
        fabric.Image.fromURL(e.target.result, (img) => {
          if (!img) {
            toast.error('Failed to load image');
            return;
          }

          const maxWidth = canvas.width * 0.6;
          const maxHeight = canvas.height * 0.6;
          const scale = Math.min(maxWidth / img.width, maxHeight / img.height, 1);
          
          img.set({
            left: 50,
            top: 50,
            scaleX: scale,
            scaleY: scale,
            cornerColor: '#3b82f6',
            cornerSize: 8,
            transparentCorners: false,
            borderColor: '#3b82f6',
            hasControls: true,
            hasBorders: true,
            lockUniScaling: false
          });
          
          canvas.add(img);
          canvas.setActiveObject(img);
          canvas.renderAll();
          toast.success('Image added to canvas');
        }, {
          crossOrigin: 'anonymous'
        });
      };

      reader.onerror = () => {
        toast.error('Failed to read image file');
      };

      reader.readAsDataURL(file);
    } catch (error) {
      console.error('Error uploading image:', error);
      toast.error('Failed to upload image');
    }
    
    event.target.value = '';
  }, [canvas]);

  // Enhanced shape tools with more options
  const addShape = useCallback((shapeType) => {
    if (!canvas) {
      toast.error('Canvas not initialized');
      return;
    }

    try {
      let shape;
      const commonProps = {
        cornerColor: '#3b82f6',
        cornerSize: 8,
        transparentCorners: false,
        borderColor: '#3b82f6',
        hasControls: true,
        hasBorders: true,
        lockRotation: false
      };

      switch (shapeType) {
        case 'rectangle':
          shape = new fabric.Rect({
            left: 100,
            top: 100,
            width: 120,
            height: 80,
            fill: 'rgba(59, 130, 246, 0.1)',
            stroke: '#3b82f6',
            strokeWidth: 2,
            ...commonProps
          });
          break;
        case 'circle':
          shape = new fabric.Circle({
            left: 100,
            top: 100,
            radius: 50,
            fill: 'rgba(59, 130, 246, 0.1)',
            stroke: '#3b82f6',
            strokeWidth: 2,
            ...commonProps
          });
          break;
        case 'triangle':
          shape = new fabric.Triangle({
            left: 100,
            top: 100,
            width: 80,
            height: 80,
            fill: 'rgba(59, 130, 246, 0.1)',
            stroke: '#3b82f6',
            strokeWidth: 2,
            ...commonProps
          });
          break;
        case 'line':
          shape = new fabric.Line([50, 50, 150, 50], {
            left: 100,
            top: 100,
            stroke: '#3b82f6',
            strokeWidth: 3,
            ...commonProps
          });
          break;
        default:
          toast.error('Unknown shape type');
          return;
      }

      canvas.add(shape);
      canvas.setActiveObject(shape);
      canvas.renderAll();
      toast.success(`${shapeType.charAt(0).toUpperCase() + shapeType.slice(1)} added to canvas`);
    } catch (error) {
      console.error('Error adding shape:', error);
      toast.error(`Failed to add ${shapeType}`);
    }
  }, [canvas]);

  // Update text properties from selected object
  const updateTextProperties = useCallback((textObj) => {
    if (textObj && (textObj.type === 'text' || textObj.type === 'textbox')) {
      setTextProperties({
        fontFamily: textObj.fontFamily || 'Inter',
        fontSize: textObj.fontSize || 16,
        fontWeight: textObj.fontWeight || 'normal',
        fontStyle: textObj.fontStyle || 'normal',
        fill: textObj.fill || '#000000',
        textAlign: textObj.textAlign || 'left'
      });
    }
  }, []);

  const updateSelectedText = (property, value) => {
    if (!canvas || !selectedObject || (selectedObject.type !== 'text' && selectedObject.type !== 'textbox')) return;

    if (property === 'fontWeight') {
      value = selectedObject.fontWeight === 'bold' ? 'normal' : 'bold';
    } else if (property === 'fontStyle') {
      value = selectedObject.fontStyle === 'italic' ? 'normal' : 'italic';
    }

    selectedObject.set(property, value);
    canvas.renderAll();
    
    setTextProperties(prev => ({ ...prev, [property]: value }));
  };

  // Zoom controls
  const handleZoom = (direction) => {
    if (!canvas) return;
    
    let newZoom = zoom;
    if (direction === 'in' && zoom < 3) {
      newZoom = Math.min(zoom + 0.1, 3);
    } else if (direction === 'out' && zoom > 0.1) {
      newZoom = Math.max(zoom - 0.1, 0.1);
    } else if (direction === 'reset') {
      newZoom = 1;
    }
    
    canvas.setZoom(newZoom);
    setZoom(newZoom);
    canvas.renderAll();
  };

  // Enhanced object operations
  const duplicateObject = useCallback(() => {
    if (!canvas || !selectedObject) {
      toast.error('No object selected to duplicate');
      return;
    }
    
    try {
      selectedObject.clone((cloned) => {
        cloned.set({
          left: selectedObject.left + 15,
          top: selectedObject.top + 15
        });
        canvas.add(cloned);
        canvas.setActiveObject(cloned);
        canvas.renderAll();
        toast.success('Object duplicated');
      });
    } catch (error) {
      console.error('Error duplicating object:', error);
      toast.error('Failed to duplicate object');
    }
  }, [canvas, selectedObject]);

  const deleteObject = useCallback(() => {
    if (!canvas || !selectedObject) {
      toast.error('No object selected to delete');
      return;
    }
    
    try {
      canvas.remove(selectedObject);
      setSelectedObject(null);
      canvas.renderAll();
      toast.success('Object deleted');
    } catch (error) {
      console.error('Error deleting object:', error);
      toast.error('Failed to delete object');
    }
  }, [canvas, selectedObject]);

  const lockObject = useCallback(() => {
    if (!canvas || !selectedObject) {
      toast.error('No object selected to lock/unlock');
      return;
    }
    
    try {
      const isLocked = selectedObject.lockMovementX;
      selectedObject.set({
        lockMovementX: !isLocked,
        lockMovementY: !isLocked,
        lockRotation: !isLocked,
        lockScalingX: !isLocked,
        lockScalingY: !isLocked,
        selectable: isLocked,
        evented: isLocked
      });
      canvas.renderAll();
      toast.success(isLocked ? 'Object unlocked' : 'Object locked');
    } catch (error) {
      console.error('Error locking/unlocking object:', error);
      toast.error('Failed to lock/unlock object');
    }
  }, [canvas, selectedObject]);

  // Layer management
  const bringToFront = useCallback(() => {
    if (!canvas || !selectedObject) {
      toast.error('No object selected');
      return;
    }
    canvas.bringToFront(selectedObject);
    canvas.renderAll();
    toast.success('Brought to front');
  }, [canvas, selectedObject]);

  const sendToBack = useCallback(() => {
    if (!canvas || !selectedObject) {
      toast.error('No object selected');
      return;
    }
    canvas.sendToBack(selectedObject);
    canvas.renderAll();
    toast.success('Sent to back');
  }, [canvas, selectedObject]);

  // Alignment
  const alignObject = (alignment) => {
    if (!canvas || !selectedObject) return;

    const canvasWidth = canvas.width;
    const canvasHeight = canvas.height;
    
    switch (alignment) {
      case 'left':
        selectedObject.set('left', 0);
        break;
      case 'center':
        selectedObject.set('left', (canvasWidth - selectedObject.getScaledWidth()) / 2);
        break;
      case 'right':
        selectedObject.set('left', canvasWidth - selectedObject.getScaledWidth());
        break;
    }
    
    selectedObject.setCoords();
    canvas.renderAll();
  };

  // Save and order
  const saveAndOrder = () => {
    if (!canvas || !product) {
      toast.error('Cannot save design - missing canvas or product data');
      return;
    }

    const designPreview = canvas.toDataURL({
      format: 'png',
      quality: 0.8,
      multiplier: 1
    });

    const designData = {
      template: selectedTemplate,
      canvasData: canvas.toJSON(),
      preview: designPreview,
      timestamp: new Date().toISOString(),
      dimensions: { 
        width: canvas.width, 
        height: canvas.height 
      }
    };

    const customizedProduct = {
      ...product,
      id: `${product.id}_custom_${Date.now()}`,
      name: `Custom ${product.name}`,
      customization: {
        isCustomized: true,
        designData: designData,
        preview: designPreview,
        templateName: selectedTemplate?.name || 'Custom Design'
      },
      price: product.price + (selectedTemplate?.premium ? 5 : 0)
    };

    const savedDesigns = JSON.parse(localStorage.getItem('savedDesigns') || '[]');
    savedDesigns.push({
      id: customizedProduct.id,
      productName: product.name,
      designData: designData,
      createdAt: new Date().toISOString()
    });
    localStorage.setItem('savedDesigns', JSON.stringify(savedDesigns));

    const success = addToCart(customizedProduct, 1);
    
    if (success) {
      toast.success('Design saved and added to cart!');
      onClose();
    } else {
      toast.error('Please sign in to save your design and place order');
    }
  };

  // Export design
  const exportDesign = () => {
    if (!canvas) return;

    const dataURL = canvas.toDataURL({
      format: 'png',
      quality: 1,
      multiplier: 2
    });

    const link = document.createElement('a');
    link.download = `${selectedTemplate?.name || 'design'}_${Date.now()}.png`;
    link.href = dataURL;
    link.click();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center">
      <div className="bg-white w-full h-full max-w-[95vw] max-h-[95vh] rounded-lg overflow-hidden flex flex-col">
        {/* Header */}
        <div className="bg-gray-900 text-white px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <h1 className="text-xl font-semibold">Product Design Editor</h1>
            {product && (
              <span className="text-gray-300">• {product.name}</span>
            )}
          </div>
          
          <div className="flex items-center gap-3">
            {/* Undo/Redo */}
            <div className="flex gap-1">
              <button
                onClick={undo}
                disabled={historyStep <= 0}
                className="p-2 rounded bg-gray-800 hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Undo className="h-4 w-4" />
              </button>
              <button
                onClick={redo}
                disabled={historyStep >= history.length - 1}
                className="p-2 rounded bg-gray-800 hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Redo className="h-4 w-4" />
              </button>
            </div>

            {/* Zoom Controls */}
            <div className="flex gap-1">
              <button
                onClick={() => handleZoom('out')}
                className="p-2 rounded bg-gray-800 hover:bg-gray-700"
              >
                <ZoomOut className="h-4 w-4" />
              </button>
              <span className="px-3 py-2 bg-gray-800 text-sm rounded">
                {Math.round(zoom * 100)}%
              </span>
              <button
                onClick={() => handleZoom('in')}
                className="p-2 rounded bg-gray-800 hover:bg-gray-700"
              >
                <ZoomIn className="h-4 w-4" />
              </button>
            </div>

            {/* Save & Order */}
            <button
              onClick={saveAndOrder}
              className="flex items-center gap-2 bg-green-600 hover:bg-green-700 px-4 py-2 rounded font-medium"
            >
              <ShoppingCart className="h-4 w-4" />
              Save & Order
            </button>

            {/* Export */}
            <button
              onClick={exportDesign}
              className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded"
            >
              <Download className="h-4 w-4" />
              Export
            </button>

            {/* Close */}
            <button
              onClick={onClose}
              className="p-2 rounded bg-gray-800 hover:bg-gray-700"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Toolbar */}
        <div className="bg-gray-100 px-6 py-3 border-b">
          {/* Main Toolbar */}
          <div className="flex items-center gap-3 mb-2">
            {/* Design Tools */}
            <div className="flex items-center gap-2 border-r pr-3 mr-3">
              <button
                onClick={addText}
                className="flex items-center gap-2 px-3 py-2 bg-white hover:bg-gray-50 rounded border transition-colors"
                title="Add Text"
              >
                <Type className="h-4 w-4" />
                Text
              </button>

              <button
                onClick={() => fileInputRef.current?.click()}
                className="flex items-center gap-2 px-3 py-2 bg-white hover:bg-gray-50 rounded border transition-colors"
                title="Add Image"
              >
                <Image className="h-4 w-4" />
                Image
              </button>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="hidden"
              />

              <button
                onClick={() => addShape('rectangle')}
                className="flex items-center gap-2 px-3 py-2 bg-white hover:bg-gray-50 rounded border transition-colors"
                title="Add Rectangle"
              >
                <Square className="h-4 w-4" />
                Rectangle
              </button>

              <button
                onClick={() => addShape('circle')}
                className="flex items-center gap-2 px-3 py-2 bg-white hover:bg-gray-50 rounded border transition-colors"
                title="Add Circle"
              >
                <Circle className="h-4 w-4" />
                Circle
              </button>

              <button
                onClick={() => addShape('triangle')}
                className="flex items-center gap-2 px-3 py-2 bg-white hover:bg-gray-50 rounded border transition-colors"
                title="Add Triangle"
              >
                <Triangle className="h-4 w-4" />
                Triangle
              </button>
            </div>

            {/* Undo/Redo */}
            <div className="flex items-center gap-1 border-r pr-3 mr-3">
              <button
                onClick={() => {
                  try {
                    if (canvas && historyStep > 0) {
                      const previousState = history[historyStep - 1];
                      if (previousState) {
                        setHistoryStep(prev => prev - 1);
                        canvas.loadFromJSON(previousState, () => {
                          canvas.renderAll();
                          toast.success('Undone');
                        });
                      }
                    }
                  } catch (error) {
                    toast.error('Cannot undo');
                  }
                }}
                className="p-2 bg-white hover:bg-gray-50 rounded border transition-colors disabled:opacity-50"
                disabled={historyStep <= 0}
                title="Undo (Ctrl+Z)"
              >
                <Undo className="h-4 w-4" />
              </button>
              <button
                onClick={() => {
                  try {
                    if (canvas && historyStep < history.length - 1) {
                      const nextState = history[historyStep + 1];
                      if (nextState) {
                        setHistoryStep(prev => prev + 1);
                        canvas.loadFromJSON(nextState, () => {
                          canvas.renderAll();
                          toast.success('Redone');
                        });
                      }
                    }
                  } catch (error) {
                    toast.error('Cannot redo');
                  }
                }}
                className="p-2 bg-white hover:bg-gray-50 rounded border transition-colors disabled:opacity-50"
                disabled={historyStep >= history.length - 1}
                title="Redo (Ctrl+Y)"
              >
                <Redo className="h-4 w-4" />
              </button>
            </div>

            {/* Zoom Controls */}
            <div className="flex items-center gap-1 border-r pr-3 mr-3">
              <button
                onClick={() => {
                  if (canvas) {
                    const zoom = canvas.getZoom() * 0.9;
                    canvas.setZoom(zoom);
                    canvas.renderAll();
                    setEditorState(prev => ({ ...prev, zoom }));
                    toast.success(`Zoom: ${Math.round(zoom * 100)}%`);
                  }
                }}
                className="p-2 bg-white hover:bg-gray-50 rounded border transition-colors"
                title="Zoom Out"
              >
                <ZoomOut className="h-4 w-4" />
              </button>
              <span className="text-sm px-2 bg-white rounded border min-w-[60px] text-center">
                {canvas ? `${Math.round(canvas.getZoom() * 100)}%` : '100%'}
              </span>
              <button
                onClick={() => {
                  if (canvas) {
                    const zoom = canvas.getZoom() * 1.1;
                    canvas.setZoom(zoom);
                    canvas.renderAll();
                    setEditorState(prev => ({ ...prev, zoom }));
                    toast.success(`Zoom: ${Math.round(zoom * 100)}%`);
                  }
                }}
                className="p-2 bg-white hover:bg-gray-50 rounded border transition-colors"
                title="Zoom In"
              >
                <ZoomIn className="h-4 w-4" />
              </button>
              <button
                onClick={() => {
                  if (canvas) {
                    canvas.setZoom(1);
                    canvas.setViewportTransform([1, 0, 0, 1, 0, 0]);
                    canvas.renderAll();
                    setEditorState(prev => ({ ...prev, zoom: 1 }));
                    toast.success('Reset zoom');
                  }
                }}
                className="p-2 bg-white hover:bg-gray-50 rounded border transition-colors"
                title="Reset Zoom"
              >
                <RotateCcw className="h-4 w-4" />
              </button>
            </div>

            {/* Layer Controls */}
            {selectedObject && (
              <div className="flex items-center gap-1 border-r pr-3 mr-3">
                <button
                  onClick={bringToFront}
                  className="p-2 bg-white hover:bg-gray-50 rounded border transition-colors"
                  title="Bring to Front"
                >
                  <MoveUp className="h-4 w-4" />
                </button>
                <button
                  onClick={sendToBack}
                  className="p-2 bg-white hover:bg-gray-50 rounded border transition-colors"
                  title="Send to Back"
                >
                  <MoveDown className="h-4 w-4" />
                </button>
              </div>
            )}

            {/* Object Actions */}
            {selectedObject && (
              <div className="flex items-center gap-2">
                <button
                  onClick={duplicateObject}
                  className="p-2 bg-white hover:bg-gray-50 rounded border transition-colors"
                  title="Duplicate (Ctrl+D)"
                >
                  <Copy className="h-4 w-4" />
                </button>
                <button
                  onClick={lockObject}
                  className="p-2 bg-white hover:bg-gray-50 rounded border transition-colors"
                  title={selectedObject?.lockMovementX ? 'Unlock Object' : 'Lock Object'}
                >
                  {selectedObject?.lockMovementX ? <Unlock className="h-4 w-4" /> : <Lock className="h-4 w-4" />}
                </button>
                <button
                  onClick={deleteObject}
                  className="p-2 bg-red-50 hover:bg-red-100 text-red-600 rounded border border-red-200 transition-colors"
                  title="Delete (Del)"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            )}

            <div className="flex-1" />

            {/* Save and Order Actions */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => {
                  try {
                    if (canvas) {
                      const dataURL = canvas.toDataURL({
                        format: 'png',
                        quality: 1,
                        multiplier: 2
                      });
                      const link = document.createElement('a');
                      link.download = `design-${Date.now()}.png`;
                      link.href = dataURL;
                      document.body.appendChild(link);
                      link.click();
                      document.body.removeChild(link);
                      toast.success('Design exported successfully');
                    }
                  } catch (error) {
                    toast.error('Failed to export design');
                  }
                }}
                className="flex items-center gap-2 px-4 py-2 bg-gray-600 hover:bg-gray-700 text-white rounded border transition-colors"
                disabled={!canvas || !selectedTemplate}
              >
                <Download className="h-4 w-4" />
                Export
              </button>

              <button
                onClick={handleAddToCart}
                className="flex items-center gap-2 px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded transition-colors"
                disabled={!selectedTemplate}
              >
                <ShoppingCart className="h-4 w-4" />
                Add to Cart
              </button>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 flex">
          {/* Templates Panel */}
          <div className="w-80 bg-white border-r overflow-y-auto">
            <div className="p-4 border-b">
              <h2 className="font-semibold mb-3">Templates</h2>
              <select 
                value={selectedCategory} 
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full px-3 py-2 border rounded-lg text-sm"
              >
                <option value="all">All Categories</option>
                <option value="business-cards">Business Cards</option>
                <option value="tshirts">T-Shirts</option>
                <option value="mugs">Mugs</option>
                <option value="invitations">Invitations</option>
              </select>
            </div>

            <div className="p-4 space-y-3">
              {filteredTemplates.map((template) => (
                <div
                  key={template.id}
                  onClick={() => selectTemplate(template)}
                  className={`cursor-pointer rounded-lg border-2 p-3 transition-all hover:shadow-md ${
                    selectedTemplate?.id === template.id
                      ? 'border-blue-500 bg-blue-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <h3 className="font-medium text-sm">{template.name}</h3>
                  <p className="text-xs text-gray-500 capitalize">{template.category.replace('-', ' ')}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Main Canvas Area */}
          <div className="flex-1 flex flex-col bg-gray-50">
            <div className="flex-1 flex items-center justify-center p-8">
              {!selectedTemplate ? (
                <div className="text-center">
                  <Settings className="h-16 w-16 mx-auto mb-4 text-gray-400" />
                  <h3 className="text-lg font-medium mb-2">Select a Template</h3>
                  <p className="text-gray-600">Choose a template from the sidebar to start designing</p>
                </div>
              ) : (
                <div className="bg-white p-4 rounded-lg shadow-lg">
                  {isLoading ? (
                    <div className="flex items-center justify-center h-96 w-96">
                      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
                    </div>
                  ) : (
                    <canvas 
                      ref={canvasRef} 
                      className="border border-gray-300 rounded max-w-full max-h-full" 
                    />
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Right Sidebar - Properties */}
          <div className="w-80 bg-white border-l overflow-y-auto">
            <div className="p-4 border-b">
              <h2 className="font-semibold">Properties</h2>
            </div>

            <div className="p-4 space-y-6">
              {/* Object Actions */}
              {selectedObject && (
                <div>
                  <h3 className="font-medium mb-3">Object Actions</h3>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={duplicateObject}
                      className="flex items-center gap-2 px-3 py-2 bg-gray-50 hover:bg-gray-100 rounded text-sm"
                    >
                      <Copy className="h-4 w-4" />
                      Copy
                    </button>
                    <button
                      onClick={deleteObject}
                      className="flex items-center gap-2 px-3 py-2 bg-red-50 hover:bg-red-100 text-red-700 rounded text-sm"
                    >
                      <Trash2 className="h-4 w-4" />
                      Delete
                    </button>
                    <button
                      onClick={lockObject}
                      className="flex items-center gap-2 px-3 py-2 bg-gray-50 hover:bg-gray-100 rounded text-sm"
                    >
                      {selectedObject?.lockMovementX ? <Unlock className="h-4 w-4" /> : <Lock className="h-4 w-4" />}
                      {selectedObject?.lockMovementX ? 'Unlock' : 'Lock'}
                    </button>
                  </div>
                </div>
              )}

              {/* Alignment */}
              {selectedObject && (
                <div>
                  <h3 className="font-medium mb-3">Alignment</h3>
                  <div className="grid grid-cols-3 gap-1">
                    <button onClick={() => alignObject('left')} className="p-2 bg-gray-50 hover:bg-gray-100 rounded">
                      <AlignLeft className="h-4 w-4" />
                    </button>
                    <button onClick={() => alignObject('center')} className="p-2 bg-gray-50 hover:bg-gray-100 rounded">
                      <AlignCenter className="h-4 w-4" />
                    </button>
                    <button onClick={() => alignObject('right')} className="p-2 bg-gray-50 hover:bg-gray-100 rounded">
                      <AlignRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              )}

              {/* Position & Size */}
              {selectedObject && (
                <div>
                  <h3 className="font-medium mb-3">Position & Size</h3>
                  
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-sm font-medium mb-1">X</label>
                      <input
                        type="number"
                        value={Math.round(selectedObject.left || 0)}
                        onChange={(e) => {
                          if (selectedObject) {
                            selectedObject.set('left', parseInt(e.target.value) || 0);
                            canvas.renderAll();
                          }
                        }}
                        className="w-full px-2 py-1 border rounded text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">Y</label>
                      <input
                        type="number"
                        value={Math.round(selectedObject.top || 0)}
                        onChange={(e) => {
                          if (selectedObject) {
                            selectedObject.set('top', parseInt(e.target.value) || 0);
                            canvas.renderAll();
                          }
                        }}
                        className="w-full px-2 py-1 border rounded text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">Width</label>
                      <input
                        type="number"
                        value={Math.round((selectedObject.width * selectedObject.scaleX) || 0)}
                        onChange={(e) => {
                          if (selectedObject) {
                            const newWidth = parseInt(e.target.value) || 0;
                            selectedObject.set('scaleX', newWidth / selectedObject.width);
                            canvas.renderAll();
                          }
                        }}
                        className="w-full px-2 py-1 border rounded text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">Height</label>
                      <input
                        type="number"
                        value={Math.round((selectedObject.height * selectedObject.scaleY) || 0)}
                        onChange={(e) => {
                          if (selectedObject) {
                            const newHeight = parseInt(e.target.value) || 0;
                            selectedObject.set('scaleY', newHeight / selectedObject.height);
                            canvas.renderAll();
                          }
                        }}
                        className="w-full px-2 py-1 border rounded text-sm"
                      />
                    </div>
                  </div>

                  <div className="mt-3">
                    <label className="block text-sm font-medium mb-1">Rotation</label>
                    <input
                      type="range"
                      min="0"
                      max="360"
                      value={selectedObject.angle || 0}
                      onChange={(e) => {
                        if (selectedObject) {
                          selectedObject.set('angle', parseInt(e.target.value));
                          canvas.renderAll();
                        }
                      }}
                      className="w-full"
                    />
                    <div className="text-xs text-gray-500 text-center">{Math.round(selectedObject.angle || 0)}°</div>
                  </div>

                  <div className="mt-3">
                    <label className="block text-sm font-medium mb-1">Opacity</label>
                    <input
                      type="range"
                      min="0"
                      max="1"
                      step="0.1"
                      value={selectedObject.opacity || 1}
                      onChange={(e) => {
                        if (selectedObject) {
                          selectedObject.set('opacity', parseFloat(e.target.value));
                          canvas.renderAll();
                        }
                      }}
                      className="w-full"
                    />
                    <div className="text-xs text-gray-500 text-center">{Math.round((selectedObject.opacity || 1) * 100)}%</div>
                  </div>
                </div>
              )}

              {/* Text Properties */}
              {selectedObject && (selectedObject.type === 'text' || selectedObject.type === 'textbox') && (
                <div>
                  <h3 className="font-medium mb-3">Text Properties</h3>
                  
                  <div className="space-y-3">
                    <div>
                      <label className="block text-sm font-medium mb-1">Font</label>
                      <select
                        value={textProperties.fontFamily}
                        onChange={(e) => updateSelectedText('fontFamily', e.target.value)}
                        className="w-full px-3 py-2 border rounded-lg text-sm"
                      >
                        {modernFonts.map(font => (
                          <option key={font} value={font}>{font}</option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium mb-1">Size</label>
                      <input
                        type="number"
                        min="8"
                        max="200"
                        value={textProperties.fontSize}
                        onChange={(e) => updateSelectedText('fontSize', parseInt(e.target.value))}
                        className="w-full px-3 py-2 border rounded-lg text-sm"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium mb-1">Color</label>
                      <div className="grid grid-cols-6 gap-1">
                        {colorPalette.map(color => (
                          <button
                            key={color}
                            onClick={() => updateSelectedText('fill', color)}
                            className="w-8 h-8 rounded border-2 border-gray-300"
                            style={{ backgroundColor: color }}
                          />
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium mb-1">Style</label>
                      <div className="flex gap-1">
                        <button
                          onClick={() => updateSelectedText('fontWeight', 'bold')}
                          className={`p-2 rounded ${
                            selectedObject.fontWeight === 'bold' ? 'bg-blue-100' : 'bg-gray-100'
                          }`}
                        >
                          <Bold className="h-4 w-4" />
                        </button>
                        <button
                          onClick={() => updateSelectedText('fontStyle', 'italic')}
                          className={`p-2 rounded ${
                            selectedObject.fontStyle === 'italic' ? 'bg-blue-100' : 'bg-gray-100'
                          }`}
                        >
                          <Italic className="h-4 w-4" />
                        </button>
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium mb-1">Line Height</label>
                      <input
                        type="number"
                        min="0.5"
                        max="3"
                        step="0.1"
                        value={selectedObject.lineHeight || 1.16}
                        onChange={(e) => updateSelectedText('lineHeight', parseFloat(e.target.value))}
                        className="w-full px-3 py-2 border rounded-lg text-sm"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium mb-1">Character Spacing</label>
                      <input
                        type="number"
                        min="-50"
                        max="500"
                        value={selectedObject.charSpacing || 0}
                        onChange={(e) => updateSelectedText('charSpacing', parseInt(e.target.value))}
                        className="w-full px-3 py-2 border rounded-lg text-sm"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Shape Properties */}
              {selectedObject && ['rect', 'circle', 'triangle', 'polygon'].includes(selectedObject.type) && (
                <div>
                  <h3 className="font-medium mb-3">Shape Properties</h3>
                  
                  <div className="space-y-3">
                    <div>
                      <label className="block text-sm font-medium mb-1">Fill Color</label>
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
                            className="w-8 h-8 rounded border-2 border-gray-300"
                            style={{ backgroundColor: color }}
                          />
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium mb-1">Stroke Color</label>
                      <div className="grid grid-cols-6 gap-1">
                        {colorPalette.map(color => (
                          <button
                            key={color}
                            onClick={() => {
                              if (selectedObject) {
                                selectedObject.set('stroke', color);
                                canvas.renderAll();
                              }
                            }}
                            className="w-8 h-8 rounded border-2 border-gray-300"
                            style={{ backgroundColor: color }}
                          />
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium mb-1">Stroke Width</label>
                      <input
                        type="number"
                        min="0"
                        max="20"
                        value={selectedObject.strokeWidth || 1}
                        onChange={(e) => {
                          if (selectedObject) {
                            selectedObject.set('strokeWidth', parseInt(e.target.value) || 0);
                            canvas.renderAll();
                          }
                        }}
                        className="w-full px-3 py-2 border rounded-lg text-sm"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium mb-1">Corner Radius</label>
                      <input
                        type="number"
                        min="0"
                        max="50"
                        value={selectedObject.rx || 0}
                        onChange={(e) => {
                          if (selectedObject && selectedObject.type === 'rect') {
                            const radius = parseInt(e.target.value) || 0;
                            selectedObject.set({ rx: radius, ry: radius });
                            canvas.renderAll();
                          }
                        }}
                        className="w-full px-3 py-2 border rounded-lg text-sm"
                        disabled={selectedObject?.type !== 'rect'}
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Canvas Settings */}
              <div>
                <h3 className="font-medium mb-3">Canvas</h3>
                <div className="space-y-3">
                  <div>
                    <label className="block text-sm font-medium mb-1">Background Color</label>
                    <div className="grid grid-cols-6 gap-1">
                      {colorPalette.map(color => (
                        <button
                          key={color}
                          onClick={() => {
                            if (canvas) {
                              canvas.backgroundColor = color;
                              canvas.renderAll();
                              setEditorState(prev => ({ ...prev, backgroundColor: color }));
                            }
                          }}
                          className="w-8 h-8 rounded border-2 border-gray-300"
                          style={{ backgroundColor: color }}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Layers */}
              {canvas && canvas.getObjects().length > 0 && (
                <div>
                  <h3 className="font-medium mb-3">Layers</h3>
                  <div className="space-y-1 max-h-32 overflow-y-auto">
                    {canvas.getObjects().reverse().map((obj, index) => (
                      <div
                        key={obj.id || index}
                        onClick={() => {
                          canvas.setActiveObject(obj);
                          canvas.renderAll();
                          setSelectedObject(obj);
                        }}
                        className={`flex items-center justify-between p-2 rounded cursor-pointer text-sm ${
                          selectedObject === obj ? 'bg-blue-50 border border-blue-200' : 'bg-gray-50 hover:bg-gray-100'
                        }`}
                      >
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 bg-blue-500 rounded-full" />
                          <span className="capitalize">
                            {obj.type === 'textbox' ? 'Text' : obj.type === 'rect' ? 'Rectangle' : obj.type}
                          </span>
                        </div>
                        <div className="flex gap-1">
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              obj.set('visible', !obj.visible);
                              canvas.renderAll();
                            }}
                            className="p-1 hover:bg-gray-200 rounded"
                            title={obj.visible ? 'Hide' : 'Show'}
                          >
                            <Eye className={`h-3 w-3 ${obj.visible ? 'text-gray-600' : 'text-gray-300'}`} />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Quick Help */}
              <div className="border-t pt-4">
                <h3 className="font-medium mb-2">Keyboard Shortcuts</h3>
                <div className="text-xs text-gray-600 space-y-1">
                  <p>• <span className="font-mono">Ctrl+Z</span> - Undo</p>
                  <p>• <span className="font-mono">Ctrl+Y</span> - Redo</p>
                  <p>• <span className="font-mono">Ctrl+D</span> - Duplicate</p>
                  <p>• <span className="font-mono">Ctrl+S</span> - Export</p>
                  <p>• <span className="font-mono">Del/Backspace</span> - Delete</p>
                  <p>• <span className="font-mono">Double-click</span> - Edit text</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ModernProductEditor;