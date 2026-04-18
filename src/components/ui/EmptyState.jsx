import React from 'react';
import { cn } from '../../utils/cn';

export const EmptyState = ({ icon: Icon, title, description, action, className }) => {
  return (
    <div className={cn("flex flex-col items-center justify-center p-8 text-center border-2 border-dashed border-gray-200 rounded-xl bg-gray-50/50", className)}>
      {Icon && (
        <div className="mb-4 rounded-full bg-primary-100 p-4">
          <Icon className="h-8 w-8 text-primary-600" />
        </div>
      )}
      <h3 className="mb-2 text-lg font-semibold text-gray-900">{title}</h3>
      {description && <p className="mb-4 text-sm text-gray-500 max-w-sm">{description}</p>}
      {action && <div>{action}</div>}
    </div>
  );
};
