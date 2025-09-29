import React, { useState, useEffect, useRef } from 'react';
import { useParams, useLocation, useNavigate } from 'react-router-dom';
import { fabric } from 'fabric';
import { useCartStore } from '../../store/cartStore';
import './BillbookEditor.css';

const BillbookEditor = () => {
  const { templateId } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const canvasRef = useRef(null);
  const fabricCanvasRef = useRef(null);
  const { addItem } = useCartStore();

  const [template, setTemplate] = useState(location.state?.template || null);
  const [isLoading, setIsLoading] = useState(false);
  const [activeTab, setActiveTab] = useState('company');
  const [selectedElement, setSelectedElement] = useState(null);
  const [elementProperties, setElementProperties] = useState({
    fontSize: 12,
    fontFamily: 'Arial',
    textColor: '#000000',
    backgroundColor: '#ffffff',
    borderColor: '#000000',
    borderWidth: 1,
    opacity: 1
  });
  const [designData, setDesignData] = useState({
    companyName: 'Company Name',
    companyMessage: 'Company Message',
    companyAddress: 'Company Address',
    phone: '+1 (555) 123-4567',
    email: 'info@company.com',
    website: 'www.company.com',
    logoUrl: '',
    invoiceNumber: 'INV-001',
    taxRate: 10,
    currency: '$',
    headerColor: '#1e40af',
    backgroundColor: '#ffffff',
    textColor: '#000000',
    accentColor: '#3b82f6',
    fontSize: 12,
    fontFamily: 'Arial'
  });

  useEffect(() => {
    console.log('BillbookEditor useEffect - template:', template);
    console.log('BillbookEditor useEffect - location.state:', location.state);
    
    if (!template) {
      console.log('No template found, redirecting...');
      // If no template is provided, redirect back to templates page
      navigate('/billbook-templates');
      return;
    }

    initializeCanvas();
    return () => {
      if (fabricCanvasRef.current) {
        fabricCanvasRef.current.dispose();
      }
    };
  }, [template]);

  const initializeCanvas = () => {
    console.log('initializeCanvas called');
    console.log('canvasRef.current:', canvasRef.current);
    
    if (!canvasRef.current) {
      console.error('Canvas ref not available');
      return;
    }

    try {
      console.log('Creating Fabric.js canvas...');
      const canvas = new fabric.Canvas(canvasRef.current, {
        width: 800,
        height: 1000,
        backgroundColor: '#ffffff',
        selection: true,
        preserveObjectStacking: true,
        allowTouchScrolling: true,
        interactive: true,
        moveCursor: 'move',
        hoverCursor: 'move',
        defaultCursor: 'default',
        freeDrawingCursor: 'crosshair',
        rotationCursor: 'crosshair'
      });
      
      // Ensure canvas dimensions are set properly
      canvas.setDimensions({
        width: 800,
        height: 1000
      });
      
      // Set the viewport transform to ensure proper scaling
      canvas.setViewportTransform([1, 0, 0, 1, 0, 0]);

      fabricCanvasRef.current = canvas;
      
      // Add event listeners for element selection
      canvas.on('selection:created', (e) => {
        const selected = e.target;
        setSelectedElement(selected);
        updateElementProperties(selected);
      });
      
      canvas.on('selection:updated', (e) => {
        const selected = e.target;
        setSelectedElement(selected);
        updateElementProperties(selected);
      });
      
      canvas.on('selection:cleared', () => {
        setSelectedElement(null);
      });

      // Add event listener for object modification
      canvas.on('object:modified', (e) => {
        const obj = e.target;
        if (obj) {
          updateElementProperties(obj);
        }
      });

      console.log('Canvas initialized successfully:', canvas);

      console.log('Canvas ready for template loading');
      
      // Load template after test
      setTimeout(() => {
        loadTemplateDesign();
      }, 500);
    } catch (error) {
      console.error('Error initializing canvas:', error);
    }
  };

  const loadTemplateDesign = () => {
    const canvas = fabricCanvasRef.current;
    if (!canvas) {
      console.error('Canvas not initialized');
      return;
    }

    console.log('Loading template design for:', template);
    canvas.clear();

    // Set canvas background
    canvas.setBackgroundColor('#ffffff', canvas.renderAll.bind(canvas));

    // Create billbook template based on the selected template
    try {
      switch (template?.layout || 'classic') {
        case 'classic':
          createClassicTemplate();
          break;
        case 'modern':
          createModernTemplate();
          break;
        case 'minimal':
          createMinimalTemplate();
          break;
        case 'corporate':
          createCorporateTemplate();
          break;
        case 'creative':
          createCreativeTemplate();
          break;
        default:
          createClassicTemplate();
      }
    } catch (error) {
      console.error('Error creating template:', error);
      // Add fallback simple template
      const fallbackRect = new fabric.Rect({
        left: 50,
        top: 50,
        width: 700,
        height: 100,
        fill: '#3b82f6',
        selectable: false
      });
      canvas.add(fallbackRect);
      
      const fallbackText = new fabric.Text('BILLBOOK TEMPLATE', {
        left: 200,
        top: 80,
        fontSize: 28,
        fill: '#ffffff',
        fontFamily: 'Arial'
      });
      canvas.add(fallbackText);
    }

    canvas.renderAll();
  };

  const createClassicTemplate = () => {
    const canvas = fabricCanvasRef.current;
    console.log('Creating classic template...');

    try {
      // Main border - centered in canvas
      const mainBorder = new fabric.Rect({
        left: 50,
        top: 20,
        width: 700,
        height: 950,
        fill: 'transparent',
        stroke: '#1e40af',
        strokeWidth: 3,
        selectable: false
      });
      canvas.add(mainBorder);

      // Header section with blue gradient background
      const headerBg = new fabric.Rect({
        left: 55,
        top: 25,
        width: 690,
        height: 70,
        fill: designData.headerColor,
        selectable: false
      });
      canvas.add(headerBg);

      // Company name (left side)
      const companyNameText = new fabric.Text(designData.companyName, {
        left: 70,
        top: 40,
        fontSize: 22,
        fontWeight: 'bold',
        fill: '#ffffff',
        fontFamily: 'Arial',
        selectable: true,
        editable: true
      });
      canvas.add(companyNameText);

      // Company message (below company name)
      const companyMessage = new fabric.Text(designData.companyMessage, {
        left: 70,
        top: 65,
        fontSize: 12,
        fill: '#ffffff',
        fontFamily: 'Arial',
        selectable: true,
        editable: true
      });
      canvas.add(companyMessage);

      // INVOICE title (right side)
      const invoiceTitle = new fabric.Text('INVOICE', {
        left: 600,
        top: 45,
        fontSize: 26,
        fontWeight: 'bold',
        fill: '#ffffff',
        fontFamily: 'Arial',
        selectable: true,
        editable: true
      });
      canvas.add(invoiceTitle);

      // Invoice details (right side under INVOICE)
      const invoiceNo = new fabric.Text('Invoice No.: INV-001', {
        left: 550,
        top: 110,
        fontSize: 12,
        fontWeight: 'bold',
        fill: '#000000',
        fontFamily: 'Arial',
        selectable: true,
        editable: true
      });
      canvas.add(invoiceNo);

      const invoiceDate = new fabric.Text(`Invoice Date: ${new Date().toLocaleDateString()}`, {
        left: 550,
        top: 130,
        fontSize: 12,
        fontWeight: 'bold',
        fill: '#000000',
        fontFamily: 'Arial',
        selectable: true,
        editable: true
      });
      canvas.add(invoiceDate);

      // Bill To section
      const billToTitle = new fabric.Text('Name', {
        left: 70,
        top: 110,
        fontSize: 12,
        fontWeight: 'bold',
        fill: '#000000',
        fontFamily: 'Arial'
      });
      canvas.add(billToTitle);

      // Name line
      const nameLine = new fabric.Line([70, 130, 520, 130], {
        stroke: '#000000',
        strokeWidth: 1,
        selectable: false
      });
      canvas.add(nameLine);

      const addressTitle = new fabric.Text('Address', {
        left: 70,
        top: 145,
        fontSize: 12,
        fontWeight: 'bold',
        fill: '#000000',
        fontFamily: 'Arial'
      });
      canvas.add(addressTitle);

      // Address line
      const addressLine = new fabric.Line([70, 165, 520, 165], {
        stroke: '#000000',
        strokeWidth: 1,
        selectable: false
      });
      canvas.add(addressLine);

      // Items table
      createItemsTable(canvas);
      
      // Footer sections
      createFooterSections(canvas);
      
      console.log('Classic template created successfully');
    } catch (error) {
      console.error('Error creating classic template:', error);
    }
  };

  const createItemsTable = (canvas) => {
    // Table header background
    const tableHeaderBg = new fabric.Rect({
      left: 70,
      top: 185,
      width: 660,
      height: 30,
      fill: '#e5e7eb',
      stroke: '#000000',
      strokeWidth: 1,
      selectable: false
    });
    canvas.add(tableHeaderBg);

    // Table headers
    const headers = [
      { text: 'S.No.', x: 80, width: 70 },
      { text: 'Description', x: 150, width: 280 },
      { text: 'Qty.', x: 430, width: 70 },
      { text: 'Rate', x: 500, width: 90 },
      { text: 'Amount', x: 590, width: 130 }
    ];

    headers.forEach((header, index) => {
      const headerText = new fabric.Text(header.text, {
        left: header.x,
        top: 195,
        fontSize: 12,
        fontWeight: 'bold',
        fill: '#000000',
        fontFamily: 'Arial'
      });
      canvas.add(headerText);

      // Vertical lines between columns
      if (index < headers.length - 1) {
        const verticalLine = new fabric.Line([header.x + header.width, 185, header.x + header.width, 610], {
          stroke: '#000000',
          strokeWidth: 1,
          selectable: false
        });
        canvas.add(verticalLine);
      }
    });

    // Table rows background
    const tableBodyBg = new fabric.Rect({
      left: 70,
      top: 215,
      width: 660,
      height: 395,
      fill: '#ffffff',
      stroke: '#000000',
      strokeWidth: 1,
      selectable: false
    });
    canvas.add(tableBodyBg);

    // Horizontal lines for rows
    for (let i = 1; i <= 15; i++) {
      const rowLine = new fabric.Line([70, 215 + (i * 26), 730, 215 + (i * 26)], {
        stroke: '#e5e7eb',
        strokeWidth: 1,
        selectable: false
      });
      canvas.add(rowLine);
    }

    // Total section
    const totalBg = new fabric.Rect({
      left: 590,
      top: 620,
      width: 140,
      height: 30,
      fill: '#f3f4f6',
      stroke: '#000000',
      strokeWidth: 1,
      selectable: false
    });
    canvas.add(totalBg);

    const totalText = new fabric.Text('Total', {
      left: 640,
      top: 630,
      fontSize: 12,
      fontWeight: 'bold',
      fill: '#000000',
      fontFamily: 'Arial'
    });
    canvas.add(totalText);
  };

  const createFooterSections = (canvas) => {
    // Rupees in words section
    const rupeesText = new fabric.Text('Rupees in words:', {
      left: 70,
      top: 670,
      fontSize: 12,
      fontWeight: 'bold',
      fill: '#000000',
      fontFamily: 'Arial',
      selectable: true,
      editable: true
    });
    canvas.add(rupeesText);

    const rupeesLine = new fabric.Line([70, 690, 450, 690], {
      stroke: '#000000',
      strokeWidth: 1,
      selectable: false
    });
    canvas.add(rupeesLine);

    // Terms & Conditions
    const termsText = new fabric.Text('Terms & Conditions', {
      left: 70,
      top: 720,
      fontSize: 12,
      fontWeight: 'bold',
      fill: '#000000',
      fontFamily: 'Arial',
      selectable: true,
      editable: true
    });
    canvas.add(termsText);

    // Signature section
    const signatureText = new fabric.Text('Signature', {
      left: 600,
      top: 720,
      fontSize: 12,
      fontWeight: 'bold',
      fill: '#000000',
      fontFamily: 'Arial',
      selectable: true,
      editable: true
    });
    canvas.add(signatureText);

    // Bottom border sections (colored strips)
    const leftStrip = new fabric.Rect({
      left: 55,
      top: 945,
      width: 230,
      height: 18,
      fill: designData.headerColor,
      selectable: false
    });
    canvas.add(leftStrip);

    const middleStrip = new fabric.Rect({
      left: 285,
      top: 945,
      width: 230,
      height: 18,
      fill: '#87ceeb',
      selectable: false
    });
    canvas.add(middleStrip);

    const rightStrip = new fabric.Rect({
      left: 515,
      top: 945,
      width: 230,
      height: 18,
      fill: designData.accentColor,
      selectable: false
    });
    canvas.add(rightStrip);
  };

  const createModernTemplate = () => {
    const canvas = fabricCanvasRef.current;

    // Gradient header background
    const headerBg = new fabric.Rect({
      left: 0,
      top: 0,
      width: 800,
      height: 120,
      fill: new fabric.Gradient({
        type: 'linear',
        coords: { x1: 0, y1: 0, x2: 800, y2: 0 },
        colorStops: [
          { offset: 0, color: designData.headerColor },
          { offset: 1, color: designData.accentColor }
        ]
      }),
      selectable: false
    });
    canvas.add(headerBg);

    // Company name with modern styling
    const companyNameText = new fabric.Text(designData.companyName, {
      left: 50,
      top: 40,
      fontSize: 36,
      fontWeight: 'bold',
      fill: '#ffffff',
      fontFamily: 'Helvetica'
    });
    canvas.add(companyNameText);

    // Modern invoice label
    const invoiceLabel = new fabric.Text('INVOICE', {
      left: 650,
      top: 50,
      fontSize: 24,
      fill: '#ffffff',
      fontFamily: 'Helvetica',
      textAlign: 'right'
    });
    canvas.add(invoiceLabel);

    addCompanyDetails(canvas, 50, 150);
    addInvoiceDetails(canvas, 450, 150);
    addBillToSection(canvas, 50, 270);
    addItemsTable(canvas, 50, 390);
    addFooter(canvas, 50, 840);
  };

  const createMinimalTemplate = () => {
    const canvas = fabricCanvasRef.current;

    // Simple header line
    const headerLine = new fabric.Rect({
      left: 50,
      top: 80,
      width: 700,
      height: 3,
      fill: designData.headerColor,
      selectable: false
    });
    canvas.add(headerLine);

    // Minimal company name
    const companyNameText = new fabric.Text(designData.companyName, {
      left: 50,
      top: 40,
      fontSize: 28,
      fontWeight: '300',
      fill: designData.textColor,
      fontFamily: 'Helvetica'
    });
    canvas.add(companyNameText);

    // Simple invoice text
    const invoiceText = new fabric.Text('Invoice', {
      left: 650,
      top: 40,
      fontSize: 24,
      fill: designData.textColor,
      fontFamily: 'Helvetica'
    });
    canvas.add(invoiceText);

    addCompanyDetails(canvas, 50, 120);
    addInvoiceDetails(canvas, 450, 120);
    addBillToSection(canvas, 50, 240);
    addItemsTable(canvas, 50, 360);
    addFooter(canvas, 50, 810);
  };

  const createCorporateTemplate = () => {
    const canvas = fabricCanvasRef.current;

    // Corporate header with border
    const headerBorder = new fabric.Rect({
      left: 30,
      top: 30,
      width: 740,
      height: 100,
      fill: 'transparent',
      stroke: designData.headerColor,
      strokeWidth: 3,
      selectable: false
    });
    canvas.add(headerBorder);

    const headerBg = new fabric.Rect({
      left: 35,
      top: 35,
      width: 730,
      height: 90,
      fill: designData.headerColor,
      selectable: false
    });
    canvas.add(headerBg);

    // Corporate company name
    const companyNameText = new fabric.Text(designData.companyName, {
      left: 50,
      top: 60,
      fontSize: 30,
      fontWeight: 'bold',
      fill: '#ffffff',
      fontFamily: 'Times New Roman'
    });
    canvas.add(companyNameText);

    addCompanyDetails(canvas, 50, 160);
    addInvoiceDetails(canvas, 450, 160);
    addBillToSection(canvas, 50, 280);
    addItemsTable(canvas, 50, 400);
    addFooter(canvas, 50, 850);
  };

  const createCreativeTemplate = () => {
    const canvas = fabricCanvasRef.current;

    // Creative colored blocks
    const block1 = new fabric.Rect({
      left: 0,
      top: 0,
      width: 200,
      height: 120,
      fill: designData.headerColor,
      selectable: false
    });
    canvas.add(block1);

    const block2 = new fabric.Rect({
      left: 200,
      top: 0,
      width: 400,
      height: 120,
      fill: designData.accentColor,
      selectable: false
    });
    canvas.add(block2);

    const block3 = new fabric.Rect({
      left: 600,
      top: 0,
      width: 200,
      height: 120,
      fill: designData.headerColor,
      selectable: false
    });
    canvas.add(block3);

    // Creative company name
    const companyNameText = new fabric.Text(designData.companyName, {
      left: 220,
      top: 50,
      fontSize: 32,
      fontWeight: 'bold',
      fill: '#ffffff',
      fontFamily: 'Arial',
      textAlign: 'center'
    });
    canvas.add(companyNameText);

    addCompanyDetails(canvas, 50, 150);
    addInvoiceDetails(canvas, 450, 150);
    addBillToSection(canvas, 50, 270);
    addItemsTable(canvas, 50, 390);
    addFooter(canvas, 50, 840);
  };

  const addCompanyDetails = (canvas, x, y) => {
    const details = [
      designData.companyAddress,
      `Phone: ${designData.phone}`,
      `Email: ${designData.email}`,
      `Website: ${designData.website}`
    ];

    details.forEach((detail, index) => {
      const text = new fabric.Text(detail, {
        left: x,
        top: y + (index * 20),
        fontSize: 12,
        fill: designData.textColor,
        fontFamily: 'Arial'
      });
      canvas.add(text);
    });
  };

  const addInvoiceDetails = (canvas, x, y) => {
    const invoiceDetails = [
      'Invoice No.: INV-001',
      `Invoice Date: ${new Date().toLocaleDateString()}`,
      `Due Date: ${new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toLocaleDateString()}`
    ];

    invoiceDetails.forEach((detail, index) => {
      const text = new fabric.Text(detail, {
        left: x,
        top: y + (index * 20),
        fontSize: 12,
        fill: designData.textColor,
        fontFamily: 'Arial'
      });
      canvas.add(text);
    });
  };

  const addBillToSection = (canvas, x, y) => {
    const billToTitle = new fabric.Text('Bill To:', {
      left: x,
      top: y,
      fontSize: 14,
      fontWeight: 'bold',
      fill: designData.textColor,
      fontFamily: 'Arial'
    });
    canvas.add(billToTitle);

    const clientDetails = [
      'Client Name',
      'Client Address',
      'City, State ZIP',
      'Phone: (555) 123-4567'
    ];

    clientDetails.forEach((detail, index) => {
      const text = new fabric.Text(detail, {
        left: x,
        top: y + 25 + (index * 18),
        fontSize: 12,
        fill: designData.textColor,
        fontFamily: 'Arial'
      });
      canvas.add(text);
    });
  };

  const addItemsTable = (canvas, x, y) => {
    // Table header
    const headerBg = new fabric.Rect({
      left: x,
      top: y,
      width: 700,
      height: 30,
      fill: designData.headerColor,
      selectable: false
    });
    canvas.add(headerBg);

    const headers = ['S.No.', 'Description', 'Qty', 'Rate', 'Amount'];
    const headerWidths = [60, 350, 80, 100, 110];
    let currentX = x + 10;

    headers.forEach((header, index) => {
      const headerText = new fabric.Text(header, {
        left: currentX,
        top: y + 8,
        fontSize: 12,
        fontWeight: 'bold',
        fill: '#ffffff',
        fontFamily: 'Arial'
      });
      canvas.add(headerText);
      currentX += headerWidths[index];
    });

    // Sample rows
    for (let i = 0; i < 5; i++) {
      const rowY = y + 30 + (i * 30);
      
      // Row background (alternating)
      if (i % 2 === 1) {
        const rowBg = new fabric.Rect({
          left: x,
          top: rowY,
          width: 700,
          height: 30,
          fill: '#f8f9fa',
          selectable: false
        });
        canvas.add(rowBg);
      }

      const rowData = [`${i + 1}`, 'Item Description', '1', '$100.00', '$100.00'];
      currentX = x + 10;

      rowData.forEach((data, index) => {
        const cellText = new fabric.Text(data, {
          left: currentX,
          top: rowY + 8,
          fontSize: 11,
          fill: designData.textColor,
          fontFamily: 'Arial'
        });
        canvas.add(cellText);
        currentX += headerWidths[index];
      });
    }

    // Total section
    const totalY = y + 200;
    const totalBg = new fabric.Rect({
      left: x + 500,
      top: totalY,
      width: 200,
      height: 80,
      fill: designData.accentColor,
      selectable: false
    });
    canvas.add(totalBg);

    const totalLabels = ['Subtotal:', 'Tax (10%):', 'Total:'];
    const totalValues = ['$500.00', '$50.00', '$550.00'];

    totalLabels.forEach((label, index) => {
      const labelText = new fabric.Text(label, {
        left: x + 510,
        top: totalY + 10 + (index * 20),
        fontSize: 12,
        fontWeight: index === 2 ? 'bold' : 'normal',
        fill: '#ffffff',
        fontFamily: 'Arial'
      });
      canvas.add(labelText);

      const valueText = new fabric.Text(totalValues[index], {
        left: x + 650,
        top: totalY + 10 + (index * 20),
        fontSize: 12,
        fontWeight: index === 2 ? 'bold' : 'normal',
        fill: '#ffffff',
        fontFamily: 'Arial',
        textAlign: 'right'
      });
      canvas.add(valueText);
    });
  };

  const addFooter = (canvas, x, y) => {
    const footerText = new fabric.Text('Terms & Conditions:', {
      left: x,
      top: y,
      fontSize: 12,
      fontWeight: 'bold',
      fill: designData.textColor,
      fontFamily: 'Arial'
    });
    canvas.add(footerText);

    const termsText = new fabric.Text(
      'Payment is due within 30 days of invoice date. Late payments may incur additional charges.',
      {
        left: x,
        top: y + 20,
        fontSize: 10,
        fill: designData.textColor,
        fontFamily: 'Arial',
        width: 600
      }
    );
    canvas.add(termsText);

    // Signature area
    const signatureText = new fabric.Text('Signature:', {
      left: x + 500,
      top: y + 50,
      fontSize: 12,
      fontWeight: 'bold',
      fill: designData.textColor,
      fontFamily: 'Arial'
    });
    canvas.add(signatureText);

    const signatureLine = new fabric.Line([x + 500, y + 80, x + 680, y + 80], {
      stroke: designData.textColor,
      strokeWidth: 1,
      selectable: false
    });
    canvas.add(signatureLine);
  };

  const handleInputChange = (field, value) => {
    setDesignData(prev => ({
      ...prev,
      [field]: value
    }));
    // Reload template with new data
    setTimeout(() => {
      loadTemplateDesign();
    }, 100);
  };

  const handleColorChange = (field, color) => {
    setDesignData(prev => ({
      ...prev,
      [field]: color
    }));
    // Reload template with new colors
    setTimeout(() => {
      loadTemplateDesign();
    }, 100);
  };

  const handleSaveDesign = () => {
    const canvas = fabricCanvasRef.current;
    if (!canvas) return;

    const designJSON = canvas.toJSON();
    const imageDataUrl = canvas.toDataURL({
      format: 'png',
      quality: 1
    });

    // Save design data (you can implement actual saving to backend here)
    console.log('Saving design:', {
      templateId,
      designData,
      designJSON,
      imageDataUrl
    });

    alert('Design saved successfully!');
  };

  const handleLogoUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setDesignData(prev => ({
          ...prev,
          logoUrl: event.target.result
        }));
        setTimeout(() => {
          loadTemplateDesign();
        }, 100);
      };
      reader.readAsDataURL(file);
    }
  };

  const updateElementProperties = (element) => {
    if (!element) return;
    
    const props = {
      fontSize: element.fontSize || 12,
      fontFamily: element.fontFamily || 'Arial',
      textColor: element.fill || '#000000',
      backgroundColor: element.backgroundColor || 'transparent',
      borderColor: element.stroke || '#000000',
      borderWidth: element.strokeWidth || 0,
      opacity: element.opacity || 1
    };
    
    setElementProperties(props);
  };

  const applyElementProperties = () => {
    const canvas = fabricCanvasRef.current;
    const activeObject = canvas?.getActiveObject();
    
    if (!activeObject) return;

    // Apply properties based on element type
    if (activeObject.type === 'i-text' || activeObject.type === 'text') {
      activeObject.set({
        fontSize: elementProperties.fontSize,
        fontFamily: elementProperties.fontFamily,
        fill: elementProperties.textColor,
        opacity: elementProperties.opacity
      });
    } else if (activeObject.type === 'rect' || activeObject.type === 'circle') {
      activeObject.set({
        fill: elementProperties.backgroundColor,
        stroke: elementProperties.borderColor,
        strokeWidth: elementProperties.borderWidth,
        opacity: elementProperties.opacity
      });
    } else if (activeObject.type === 'line') {
      activeObject.set({
        stroke: elementProperties.borderColor,
        strokeWidth: elementProperties.borderWidth,
        opacity: elementProperties.opacity
      });
    }

    canvas.renderAll();
    setSelectedElement(activeObject);
  };

  const deleteSelectedElement = () => {
    const canvas = fabricCanvasRef.current;
    const activeObject = canvas?.getActiveObject();
    
    if (activeObject) {
      canvas.remove(activeObject);
      canvas.renderAll();
      setSelectedElement(null);
    }
  };

  const bringToFront = () => {
    const canvas = fabricCanvasRef.current;
    const activeObject = canvas?.getActiveObject();
    
    if (activeObject) {
      canvas.bringToFront(activeObject);
      canvas.renderAll();
    }
  };

  const sendToBack = () => {
    const canvas = fabricCanvasRef.current;
    const activeObject = canvas?.getActiveObject();
    
    if (activeObject) {
      canvas.sendToBack(activeObject);
      canvas.renderAll();
    }
  };

  const addTextElement = () => {
    const canvas = fabricCanvasRef.current;
    if (!canvas) return;

    // Create a proper text input dialog
    const textInput = prompt('Enter text:', 'New Text');
    if (!textInput) return; // User cancelled

    const text = new fabric.IText(textInput, {
      left: Math.random() * 200 + 100, // Random position
      top: Math.random() * 200 + 100,
      fontSize: designData.fontSize,
      fill: designData.textColor,
      fontFamily: designData.fontFamily,
      selectable: true,
      editable: true,
      moveCursor: 'move',
      hoverCursor: 'move',
      cornerColor: '#3b82f6',
      cornerSize: 10,
      transparentCorners: false,
      cornerStyle: 'circle',
      hasControls: true,
      hasBorders: true,
      hasRotatingPoint: true,
      lockUniScaling: false
    });
    
    canvas.add(text);
    canvas.setActiveObject(text);
    canvas.renderAll();

    // Auto-focus the text for immediate editing
    setTimeout(() => {
      text.enterEditing();
      text.selectAll();
    }, 100);
  };

  const addRectangle = () => {
    const canvas = fabricCanvasRef.current;
    if (!canvas) return;

    const rect = new fabric.Rect({
      left: Math.random() * 200 + 100,
      top: Math.random() * 200 + 100,
      width: 120,
      height: 60,
      fill: designData.accentColor,
      stroke: designData.textColor,
      strokeWidth: 1,
      selectable: true,
      moveCursor: 'move',
      hoverCursor: 'move',
      cornerColor: '#3b82f6',
      cornerSize: 10,
      transparentCorners: false,
      cornerStyle: 'circle',
      hasControls: true,
      hasBorders: true,
      hasRotatingPoint: true,
      lockUniScaling: false
    });
    canvas.add(rect);
    canvas.setActiveObject(rect);
    canvas.renderAll();
  };

  const addCircle = () => {
    const canvas = fabricCanvasRef.current;
    if (!canvas) return;

    const circle = new fabric.Circle({
      left: Math.random() * 200 + 100,
      top: Math.random() * 200 + 100,
      radius: 40,
      fill: designData.accentColor,
      stroke: designData.textColor,
      strokeWidth: 1,
      selectable: true,
      moveCursor: 'move',
      hoverCursor: 'move',
      cornerColor: '#3b82f6',
      cornerSize: 10,
      transparentCorners: false,
      cornerStyle: 'circle',
      hasControls: true,
      hasBorders: true,
      hasRotatingPoint: true,
      lockUniScaling: false
    });
    canvas.add(circle);
    canvas.setActiveObject(circle);
    canvas.renderAll();
  };

  const addLine = () => {
    const canvas = fabricCanvasRef.current;
    if (!canvas) return;

    const startX = Math.random() * 200 + 100;
    const startY = Math.random() * 200 + 100;
    
    const line = new fabric.Line([startX, startY, startX + 100, startY], {
      stroke: designData.textColor,
      strokeWidth: 3,
      selectable: true,
      moveCursor: 'move',
      hoverCursor: 'move',
      cornerColor: '#3b82f6',
      cornerSize: 10,
      transparentCorners: false,
      cornerStyle: 'circle',
      hasControls: true,
      hasBorders: true,
      hasRotatingPoint: true,
      lockUniScaling: false
    });
    canvas.add(line);
    canvas.setActiveObject(line);
    canvas.renderAll();
  };

  const duplicateSelected = () => {
    const canvas = fabricCanvasRef.current;
    if (!canvas) return;

    const activeObject = canvas.getActiveObject();
    if (activeObject) {
      activeObject.clone((cloned) => {
        cloned.set({
          left: activeObject.left + 10,
          top: activeObject.top + 10
        });
        canvas.add(cloned);
        canvas.setActiveObject(cloned);
        canvas.renderAll();
      });
    }
  };

  const handleAddToCart = () => {
    if (!template) return;

    try {
      const canvas = fabricCanvasRef.current;
      if (!canvas) {
        alert('Canvas not ready. Please try again.');
        return;
      }

      const customizedProduct = {
        id: `${template.id}-${Date.now()}`, // Unique ID for customized product
        name: `${template.name} - Customized`,
        price: template.price || 29.99,
        image: canvas.toDataURL('image/png', 0.8), // Thumbnail of customized design
        category: 'Billbook Templates',
        description: `Customized ${template.name} with your design preferences`,
        customization: {
          designData,
          designJSON: canvas.toJSON(),
          originalTemplate: template,
          createdAt: new Date().toISOString()
        },
        quantity: 1
      };

      // Add to cart using the store
      const success = addItem(customizedProduct);
      
      if (success !== false) {
        // Show success message and redirect to cart
        alert('Billbook template added to cart successfully!');
        
        // Automatically navigate to cart after 1 second
        setTimeout(() => {
          navigate('/cart');
        }, 1000);
      } else {
        alert('Failed to add item to cart. Please try again.');
      }
    } catch (error) {
      console.error('Error adding to cart:', error);
      alert('Failed to add to cart. Please try again.');
    }
  };

  const handleExportDesign = () => {
    const canvas = fabricCanvasRef.current;
    if (!canvas) return;

    // Export as PNG
    const link = document.createElement('a');
    link.download = `billbook-${template.name}-design.png`;
    link.href = canvas.toDataURL();
    link.click();
  };

  if (!template) {
    return <div>Loading...</div>;
  }

  return (
    <div className="billbook-editor">
      <div className="editor-container">
        {/* Header */}
        <div className="editor-header">
          <button className="btn-back" onClick={() => navigate('/billbook-templates')}>
            ← Back to Templates
          </button>
          <h1>Customize {template.name}</h1>
          <div className="header-actions">
            <button onClick={handleSaveDesign} className="btn-save">
              Save Design
            </button>
            <button onClick={handleExportDesign} className="btn-export">
              Export PNG
            </button>
            <button onClick={handleAddToCart} className="btn-add-cart">
              Add to Cart - ${template.price}
            </button>
          </div>
        </div>

        <div className="editor-content">
          {/* Sidebar */}
          <div className="editor-sidebar">
            <div className="sidebar-tabs">
              <button 
                className={`tab ${activeTab === 'company' ? 'active' : ''}`}
                onClick={() => setActiveTab('company')}
              >
                Company
              </button>
              <button 
                className={`tab ${activeTab === 'colors' ? 'active' : ''}`}
                onClick={() => setActiveTab('colors')}
              >
                Colors
              </button>
              <button 
                className={`tab ${activeTab === 'layout' ? 'active' : ''}`}
                onClick={() => setActiveTab('layout')}
              >
                Layout
              </button>
              <button 
                className={`tab ${activeTab === 'tools' ? 'active' : ''}`}
                onClick={() => setActiveTab('tools')}
              >
                Tools
              </button>
            </div>

            <div className="sidebar-content">
              {activeTab === 'company' && (
                <div className="company-settings">
                  <h3>Company Information</h3>
                  
                  <div className="form-group">
                    <label>Company Name</label>
                    <input
                      type="text"
                      value={designData.companyName}
                      onChange={(e) => handleInputChange('companyName', e.target.value)}
                      onBlur={loadTemplateDesign}
                    />
                  </div>

                  <div className="form-group">
                    <label>Company Message</label>
                    <input
                      type="text"
                      value={designData.companyMessage}
                      onChange={(e) => handleInputChange('companyMessage', e.target.value)}
                      onBlur={loadTemplateDesign}
                    />
                  </div>

                  <div className="form-group">
                    <label>Address</label>
                    <textarea
                      value={designData.companyAddress}
                      onChange={(e) => handleInputChange('companyAddress', e.target.value)}
                      onBlur={loadTemplateDesign}
                      rows="3"
                    />
                  </div>

                  <div className="form-group">
                    <label>Phone</label>
                    <input
                      type="text"
                      value={designData.phone}
                      onChange={(e) => handleInputChange('phone', e.target.value)}
                      onBlur={loadTemplateDesign}
                    />
                  </div>

                  <div className="form-group">
                    <label>Email</label>
                    <input
                      type="email"
                      value={designData.email}
                      onChange={(e) => handleInputChange('email', e.target.value)}
                      onBlur={loadTemplateDesign}
                    />
                  </div>

                  <div className="form-group">
                    <label>Website</label>
                    <input
                      type="text"
                      value={designData.website}
                      onChange={(e) => handleInputChange('website', e.target.value)}
                      onBlur={loadTemplateDesign}
                    />
                  </div>
                </div>
              )}

              {activeTab === 'colors' && (
                <div className="color-settings">
                  <h3>Color Scheme</h3>
                  
                  <div className="form-group">
                    <label>Header Color</label>
                    <input
                      type="color"
                      value={designData.headerColor}
                      onChange={(e) => handleColorChange('headerColor', e.target.value)}
                    />
                  </div>

                  <div className="form-group">
                    <label>Accent Color</label>
                    <input
                      type="color"
                      value={designData.accentColor}
                      onChange={(e) => handleColorChange('accentColor', e.target.value)}
                    />
                  </div>

                  <div className="form-group">
                    <label>Text Color</label>
                    <input
                      type="color"
                      value={designData.textColor}
                      onChange={(e) => handleColorChange('textColor', e.target.value)}
                    />
                  </div>

                  <div className="form-group">
                    <label>Background Color</label>
                    <input
                      type="color"
                      value={designData.backgroundColor}
                      onChange={(e) => handleColorChange('backgroundColor', e.target.value)}
                    />
                  </div>

                  <div className="preset-colors">
                    <h4>Preset Color Schemes</h4>
                    <div className="color-presets">
                      <div className="preset" onClick={() => {
                        handleColorChange('headerColor', '#1e40af');
                        handleColorChange('accentColor', '#3b82f6');
                      }}>
                        <div style={{backgroundColor: '#1e40af'}}></div>
                        <div style={{backgroundColor: '#3b82f6'}}></div>
                        <span>Blue</span>
                      </div>
                      <div className="preset" onClick={() => {
                        handleColorChange('headerColor', '#059669');
                        handleColorChange('accentColor', '#10b981');
                      }}>
                        <div style={{backgroundColor: '#059669'}}></div>
                        <div style={{backgroundColor: '#10b981'}}></div>
                        <span>Green</span>
                      </div>
                      <div className="preset" onClick={() => {
                        handleColorChange('headerColor', '#7c3aed');
                        handleColorChange('accentColor', '#a855f7');
                      }}>
                        <div style={{backgroundColor: '#7c3aed'}}></div>
                        <div style={{backgroundColor: '#a855f7'}}></div>
                        <span>Purple</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'layout' && (
                <div className="layout-settings">
                  <h3>Layout Options</h3>
                  
                  <div className="form-group">
                    <label>Template Style</label>
                    <select 
                      value={template.layout}
                      onChange={(e) => {
                        setTemplate(prev => ({...prev, layout: e.target.value}));
                        loadTemplateDesign();
                      }}
                    >
                      <option value="classic">Classic</option>
                      <option value="modern">Modern</option>
                      <option value="minimal">Minimal</option>
                      <option value="corporate">Corporate</option>
                      <option value="creative">Creative</option>
                    </select>
                  </div>

                  <div className="layout-info">
                    <h4>Current Layout: {template.layout}</h4>
                    <p>{template.description}</p>
                  </div>
                </div>
              )}

              {activeTab === 'tools' && (
                <div className="tools-settings">
                  <h3>Advanced Tools</h3>
                  
                  <div className="tool-section">
                    <h4>Logo Upload</h4>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleLogoUpload}
                      className="file-input"
                      style={{ marginBottom: '10px' }}
                    />
                    <button 
                      onClick={() => {
                        const activeObject = fabricCanvasRef.current?.getActiveObject();
                        if (activeObject) {
                          fabricCanvasRef.current.remove(activeObject);
                          fabricCanvasRef.current.renderAll();
                        }
                      }}
                      className="btn-danger"
                      style={{ width: '100%', padding: '8px', backgroundColor: '#dc2626', color: 'white', border: 'none', borderRadius: '4px' }}
                    >
                      Remove Selected
                    </button>
                  </div>
                  
                  <div className="tool-section">
                    <h4>Add Elements</h4>
                    <div style={{ display: 'grid', gap: '8px', gridTemplateColumns: '1fr 1fr' }}>
                      <button onClick={addTextElement} className="tool-btn">
                        📝 Text
                      </button>
                      <button onClick={addRectangle} className="tool-btn">
                        ⬜ Rectangle
                      </button>
                      <button onClick={addCircle} className="tool-btn">
                        ⭕ Circle
                      </button>
                      <button onClick={addLine} className="tool-btn">
                        📏 Line
                      </button>
                    </div>
                  </div>

                  {selectedElement && (
                    <div className="tool-section">
                      <h4>Selected Element Controls</h4>
                      <div style={{ marginBottom: '10px', padding: '8px', background: '#f0f9ff', borderRadius: '4px', fontSize: '12px' }}>
                        Selected: {selectedElement.type === 'i-text' ? 'Text' : selectedElement.type}
                      </div>
                      
                      {(selectedElement.type === 'i-text' || selectedElement.type === 'text') && (
                        <div>
                          <div className="form-group">
                            <label>Font Size: {elementProperties.fontSize}px</label>
                            <input
                              type="range"
                              min="8"
                              max="72"
                              value={elementProperties.fontSize}
                              onChange={(e) => {
                                setElementProperties({...elementProperties, fontSize: parseInt(e.target.value)});
                                applyElementProperties();
                              }}
                              style={{ width: '100%' }}
                            />
                          </div>
                          
                          <div className="form-group">
                            <label>Font Family</label>
                            <select 
                              value={elementProperties.fontFamily} 
                              onChange={(e) => {
                                setElementProperties({...elementProperties, fontFamily: e.target.value});
                                applyElementProperties();
                              }}
                            >
                              <option value="Arial">Arial</option>
                              <option value="Times New Roman">Times New Roman</option>
                              <option value="Helvetica">Helvetica</option>
                              <option value="Georgia">Georgia</option>
                              <option value="Courier New">Courier New</option>
                            </select>
                          </div>
                          
                          <div className="form-group">
                            <label>Text Color</label>
                            <input
                              type="color"
                              value={elementProperties.textColor}
                              onChange={(e) => {
                                setElementProperties({...elementProperties, textColor: e.target.value});
                                applyElementProperties();
                              }}
                            />
                          </div>
                        </div>
                      )}

                      {(selectedElement.type === 'rect' || selectedElement.type === 'circle') && (
                        <div>
                          <div className="form-group">
                            <label>Fill Color</label>
                            <input
                              type="color"
                              value={elementProperties.backgroundColor}
                              onChange={(e) => {
                                setElementProperties({...elementProperties, backgroundColor: e.target.value});
                                applyElementProperties();
                              }}
                            />
                          </div>
                          
                          <div className="form-group">
                            <label>Border Color</label>
                            <input
                              type="color"
                              value={elementProperties.borderColor}
                              onChange={(e) => {
                                setElementProperties({...elementProperties, borderColor: e.target.value});
                                applyElementProperties();
                              }}
                            />
                          </div>
                          
                          <div className="form-group">
                            <label>Border Width: {elementProperties.borderWidth}px</label>
                            <input
                              type="range"
                              min="0"
                              max="10"
                              value={elementProperties.borderWidth}
                              onChange={(e) => {
                                setElementProperties({...elementProperties, borderWidth: parseInt(e.target.value)});
                                applyElementProperties();
                              }}
                              style={{ width: '100%' }}
                            />
                          </div>
                        </div>
                      )}

                      <div className="form-group">
                        <label>Opacity: {Math.round(elementProperties.opacity * 100)}%</label>
                        <input
                          type="range"
                          min="0"
                          max="1"
                          step="0.1"
                          value={elementProperties.opacity}
                          onChange={(e) => {
                            setElementProperties({...elementProperties, opacity: parseFloat(e.target.value)});
                            applyElementProperties();
                          }}
                          style={{ width: '100%' }}
                        />
                      </div>

                      <div style={{ display: 'grid', gap: '4px', gridTemplateColumns: '1fr 1fr', marginTop: '10px' }}>
                        <button onClick={bringToFront} className="tool-btn" style={{ fontSize: '11px', padding: '6px' }}>
                          ⬆️ Front
                        </button>
                        <button onClick={sendToBack} className="tool-btn" style={{ fontSize: '11px', padding: '6px' }}>
                          ⬇️ Back
                        </button>
                        <button onClick={duplicateSelected} className="tool-btn" style={{ fontSize: '11px', padding: '6px' }}>
                          📋 Copy
                        </button>
                        <button onClick={deleteSelectedElement} className="tool-btn btn-danger" style={{ fontSize: '11px', padding: '6px' }}>
                          🗑️ Delete
                        </button>
                      </div>
                    </div>
                  )}

                  <div className="tool-section">
                    <h4>Font Settings</h4>
                    <div className="form-group">
                      <label>Font Size: {designData.fontSize}px</label>
                      <input
                        type="range"
                        min="8"
                        max="72"
                        value={designData.fontSize}
                        onChange={(e) => setDesignData({...designData, fontSize: parseInt(e.target.value)})}
                        style={{ width: '100%' }}
                      />
                    </div>
                    
                    <div className="form-group">
                      <label>Font Family</label>
                      <select 
                        value={designData.fontFamily} 
                        onChange={(e) => setDesignData({...designData, fontFamily: e.target.value})}
                      >
                        <option value="Arial">Arial</option>
                        <option value="Times New Roman">Times New Roman</option>
                        <option value="Helvetica">Helvetica</option>
                        <option value="Georgia">Georgia</option>
                        <option value="Courier New">Courier New</option>
                      </select>
                    </div>
                  </div>

                  <div className="tool-section">
                    <h4>Invoice Settings</h4>
                    <div className="form-group">
                      <label>Invoice Number</label>
                      <input
                        type="text"
                        value={designData.invoiceNumber}
                        onChange={(e) => setDesignData({...designData, invoiceNumber: e.target.value})}
                        placeholder="INV-001"
                      />
                    </div>
                    
                    <div className="form-group">
                      <label>Tax Rate (%)</label>
                      <input
                        type="number"
                        min="0"
                        max="100"
                        step="0.1"
                        value={designData.taxRate}
                        onChange={(e) => setDesignData({...designData, taxRate: parseFloat(e.target.value)})}
                      />
                    </div>
                    
                    <div className="form-group">
                      <label>Currency</label>
                      <select 
                        value={designData.currency} 
                        onChange={(e) => setDesignData({...designData, currency: e.target.value})}
                      >
                        <option value="$">USD ($)</option>
                        <option value="€">EUR (€)</option>
                        <option value="£">GBP (£)</option>
                        <option value="₹">INR (₹)</option>
                        <option value="¥">JPY (¥)</option>
                      </select>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Canvas */}
          <div className="editor-canvas">
            <div className="canvas-container">
              <div className="canvas-wrapper">
                <canvas 
                  ref={canvasRef} 
                  width="800" 
                  height="1000"
                  style={{
                    border: '1px solid #d1d5db',
                    backgroundColor: '#ffffff',
                    display: 'block',
                    width: '100%',
                    height: 'auto',
                    maxWidth: '800px',
                    maxHeight: '1000px'
                  }}
                />
              </div>
            </div>
            <div className="canvas-tools">
              <div className="tool-group">
                <button 
                  className="canvas-btn canvas-btn-secondary"
                  onClick={() => {
                    fabricCanvasRef.current?.clear();
                    loadTemplateDesign();
                  }}
                  title="Reset to original template"
                >
                  🔄 Reset
                </button>
                <button 
                  className="canvas-btn canvas-btn-danger"
                  onClick={() => {
                    const activeObject = fabricCanvasRef.current?.getActiveObject();
                    if (activeObject) {
                      fabricCanvasRef.current.remove(activeObject);
                      fabricCanvasRef.current.renderAll();
                    }
                  }}
                  disabled={!fabricCanvasRef.current?.getActiveObject()}
                  title="Delete selected element"
                >
                  🗑️ Delete
                </button>
              </div>
              
              <div className="tool-group">
                <button 
                  className="canvas-btn canvas-btn-primary"
                  onClick={() => {
                    const canvas = fabricCanvasRef.current;
                    if (canvas) {
                      const objects = canvas.getObjects();
                      objects.forEach(obj => {
                        if (obj.type === 'textbox' || obj.type === 'i-text') {
                          obj.set({ fontSize: designData.fontSize, fontFamily: designData.fontFamily });
                        }
                      });
                      canvas.renderAll();
                    }
                  }}
                  title="Apply font settings to all text"
                >
                  📝 Apply Font
                </button>
                <button 
                  className="canvas-btn canvas-btn-primary"
                  onClick={() => {
                    const canvas = fabricCanvasRef.current;
                    if (canvas) {
                      const zoom = canvas.getZoom();
                      canvas.setZoom(zoom === 1 ? 0.8 : 1);
                      canvas.renderAll();
                    }
                  }}
                  title="Toggle zoom level"
                >
                  🔍 Zoom
                </button>
              </div>
              
              <div className="tool-group">
                <button 
                  className="canvas-btn canvas-btn-success"
                  onClick={() => {
                    const canvas = fabricCanvasRef.current;
                    if (canvas) {
                      const dataURL = canvas.toDataURL({
                        format: 'png',
                        quality: 1,
                        multiplier: 2
                      });
                      const link = document.createElement('a');
                      link.download = `${designData.companyName || 'billbook'}-preview.png`;
                      link.href = dataURL;
                      link.click();
                    }
                  }}
                  title="Download as PNG"
                >
                  💾 Export PNG
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BillbookEditor;