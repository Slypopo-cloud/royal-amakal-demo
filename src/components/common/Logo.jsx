import React from 'react';
import officialLogo from '../../assets/logo.png';

/**
 * Official Royal Amakal Travel and Tour Logo.
 * Displays the definitive company logo without stretching or distortion.
 */
export const Logo = ({ className = "h-16", showText = true, layout = "horizontal" }) => {
  return (
    <div className={`flex items-center ${layout === 'vertical' ? 'flex-col text-center space-y-2' : 'space-x-3.5'} ${className}`}>
      <img
        src={officialLogo}
        alt="Royal Amakal Travel and Tour"
        className="h-16 w-16 object-contain rounded shrink-0"
      />
      {showText && (
        <div className="flex flex-col text-left">
          <span className="font-extrabold text-forest tracking-tight leading-tight text-lg uppercase">
            Royal Amakal
          </span>
          <span className="text-[11px] font-bold text-slate-700 uppercase tracking-widest">
            Travel and Tour
          </span>
          <span className="text-[9px] text-forest/80 italic font-medium">
            Experience travel beyond your expectation.
          </span>
        </div>
      )}
    </div>
  );
};
