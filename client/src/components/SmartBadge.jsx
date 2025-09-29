import React from 'react';
import { Zap } from 'lucide-react';

const SmartBadge = ({ 
  text = "AI Powered", 
  icon: Icon = Zap, 
  variant = "primary",
  size = "sm",
  className = "" 
}) => {
  const variants = {
    primary: "bg-gradient-to-r from-blue-500 to-purple-600 text-white",
    secondary: "bg-gradient-to-r from-green-500 to-blue-500 text-white",
    accent: "bg-gradient-to-r from-purple-500 to-pink-500 text-white",
    warning: "bg-gradient-to-r from-orange-500 to-red-500 text-white",
    success: "bg-gradient-to-r from-green-400 to-blue-500 text-white"
  };

  const sizes = {
    xs: "text-xs px-2 py-1",
    sm: "text-sm px-3 py-1.5",
    md: "text-base px-4 py-2",
    lg: "text-lg px-5 py-2.5"
  };

  const iconSizes = {
    xs: "w-3 h-3",
    sm: "w-4 h-4",
    md: "w-5 h-5",
    lg: "w-6 h-6"
  };

  return (
    <span className={`
      inline-flex items-center gap-1.5 
      ${variants[variant]} 
      ${sizes[size]} 
      rounded-full font-medium shadow-lg
      hover:shadow-xl transition-all duration-300
      hover:scale-105 animate-pulse
      ${className}
    `}>
      <Icon className={iconSizes[size]} />
      {text}
    </span>
  );
};

export default SmartBadge;