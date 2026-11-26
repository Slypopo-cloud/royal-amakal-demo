import React from 'react';

export const Header = ({ title, subtitle, icon: Icon, actions }) => {
  return (
    <header className="bg-white border-b border-slate-200 px-6 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
      <div className="flex items-center space-x-3">
        {Icon && (
          <div className="w-9 h-9 rounded-lg bg-emerald-50 text-forest flex items-center justify-center shrink-0 border border-emerald-100">
            <Icon className="w-5 h-5 text-forest" />
          </div>
        )}
        <div>
          <h2 className="text-xl font-bold text-slate-900 tracking-tight leading-tight">
            {title}
          </h2>
          {subtitle && (
            <p className="text-xs text-slate-500 mt-0.5">
              {subtitle}
            </p>
          )}
        </div>
      </div>
      {actions && (
        <div className="flex items-center space-x-2">
          {actions}
        </div>
      )}
    </header>
  );
};
