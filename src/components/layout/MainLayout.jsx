import React from 'react';
import { Sidebar } from './Sidebar';

export const MainLayout = ({ currentScreen, onNavigate, children }) => {
  const urlParams = typeof window !== 'undefined' ? new URLSearchParams(window.location.search) : null;
  const isPrintMode = urlParams?.get('mode') === 'print';

  if (isPrintMode) {
    return <main className="bg-white min-h-screen p-0 m-0">{children}</main>;
  }

  return (
    <div className="flex min-h-screen bg-slate-100 font-sans">
      {/* Approved Left Sidebar */}
      <Sidebar currentScreen={currentScreen} onNavigate={onNavigate} />

      {/* Main Content Workspace */}
      <div className="flex-1 flex flex-col min-w-0 overflow-y-auto">
        <main className="flex-1">
          {children}
        </main>
      </div>
    </div>
  );
};
