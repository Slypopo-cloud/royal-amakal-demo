import React from 'react';
import { FileSpreadsheet } from 'lucide-react';
import officialLogo from '../../assets/logo.png';
import { OFFICIAL_COMPANY_INFO } from '../../config/companyDefaults';

export const Sidebar = ({ currentScreen, onNavigate }) => {
  return (
    <aside className="w-16 sm:w-64 bg-forest min-h-screen text-white flex flex-col justify-between shrink-0 select-none relative overflow-hidden">
      {/* Subtle geometric background glow */}
      <div className="absolute inset-0 opacity-10 pointer-events-none flex items-center justify-center">
        <svg viewBox="0 0 400 300" className="w-full h-full fill-white">
          <circle cx="200" cy="150" r="120" stroke="white" strokeWidth="1" fill="none" />
          <path d="M 80 150 Q 200 80 320 150 Q 200 220 80 150" stroke="white" strokeWidth="1" fill="none" />
        </svg>
      </div>

      <div className="relative z-10">
        {/* Brand Header with Definitive Official Logo */}
        <div className="p-3 sm:p-6 border-b border-forest-light/40">
          <div className="flex items-center justify-center sm:justify-start sm:space-x-3 mb-2">
            <div className="bg-white p-1 rounded-md shadow-sm shrink-0 flex items-center justify-center">
              <img
                src={officialLogo}
                alt="Royal Amakal Logo"
                className="w-10 h-10 object-contain rounded"
              />
            </div>
            <div className="hidden sm:block">
              <h1 className="text-sm font-extrabold tracking-tight text-white leading-tight uppercase">
                {OFFICIAL_COMPANY_INFO.name}
              </h1>
              <p className="text-[10px] font-bold text-yellow-brand uppercase tracking-wider">
                Travel and Tour
              </p>
            </div>
          </div>
          <p className="hidden sm:block text-[10px] text-emerald-100/80 italic mt-2">
            "{OFFICIAL_COMPANY_INFO.tagline}"
          </p>
        </div>

        {/* Navigation Items (Only Create Invoice) */}
        <nav className="p-2 sm:p-4 space-y-2">
          <button
            onClick={() => onNavigate('create')}
            aria-label="Create Invoice"
            className={`w-full flex items-center justify-center sm:justify-start space-x-3 px-2 sm:px-3.5 py-2.5 rounded-md text-sm font-semibold transition-all ${
              currentScreen === 'create' || currentScreen === 'preview'
                ? 'bg-yellow-brand text-forest shadow-md font-bold'
                : 'text-emerald-100 hover:bg-forest-light hover:text-white'
            }`}
          >
            <FileSpreadsheet className="w-4 h-4 shrink-0" />
            <span className="hidden sm:inline">Create Invoice</span>
          </button>
        </nav>
      </div>

      {/* Footer Branding */}
      <div className="relative z-10 p-3 sm:p-6 border-t border-forest-light/30">
        <div className="hidden sm:flex items-center justify-between text-emerald-200/60 text-xs">
          <span>Official System</span>
          <span className="text-[10px] font-semibold text-yellow-brand">v1.0.0</span>
        </div>
      </div>
    </aside>
  );
};
