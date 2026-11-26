import React from 'react';

export const DemonstrationNotice = () => (
  <aside
    className="no-print mx-4 mt-4 rounded-lg border border-yellow-300 bg-yellow-50 px-4 py-3 text-forest shadow-sm sm:mx-6 sm:mt-5 sm:px-5"
    role="note"
    aria-label="Demonstration version notice"
  >
    <p className="text-sm font-extrabold tracking-wide sm:text-base">
      DEMONSTRATION VERSION
    </p>
    <p className="mt-1 text-xs leading-relaxed sm:text-sm">
      This application is for demonstration and evaluation purposes only. Please use sample
      information. Invoices generated here are not official company invoices.
    </p>
  </aside>
);
