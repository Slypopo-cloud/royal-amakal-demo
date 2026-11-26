import React from 'react';

export const Card = ({ children, className = '', title, headerAction, icon: Icon }) => {
  return (
    <div className={`bg-white rounded-lg border border-slate-200 shadow-sm overflow-hidden ${className}`}>
      {title && (
        <div className="bg-forest px-4 py-2.5 flex items-center justify-between text-white">
          <div className="flex items-center space-x-2 text-sm font-semibold tracking-wide">
            {Icon && <Icon className="w-4 h-4 text-yellow-brand" />}
            <span>{title}</span>
          </div>
          {headerAction && <div>{headerAction}</div>}
        </div>
      )}
      <div className="p-4 sm:p-5">
        {children}
      </div>
    </div>
  );
};
