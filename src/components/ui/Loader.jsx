import React from 'react';
import { Loader2 } from 'lucide-react';
import { cn } from '../../utils/cn';

export const Loader = ({ className, size = 'default', text }) => {
  const sizes = {
    sm: 'h-4 w-4',
    default: 'h-8 w-8',
    lg: 'h-12 w-12',
    xl: 'h-16 w-16'
  };

  return (
    <div className={cn("flex flex-col items-center justify-center p-4", className)}>
      <Loader2 className={cn("animate-spin text-primary-600", sizes[size])} />
      {text && <p className="mt-2 text-sm text-gray-500 font-medium">{text}</p>}
    </div>
  );
};
