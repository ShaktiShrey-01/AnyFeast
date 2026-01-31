import React from 'react';

// BubbleOption: Pill-shaped toggle button for options
// Props:
//   label: Text to display
//   active: Whether this option is selected
//   onClick: Click handler
const BubbleOption = ({ label, active, onClick }) => (
  <button
    onClick={onClick}
    className={`px-4 py-2 rounded-full text-sm font-bold border transition-all ${
      active 
        ? 'bg-rose-500 text-white border-rose-500 shadow-md' 
        : 'bg-white text-gray-600 border-gray-200 hover:border-gray-400'
    }`}
  >
    {label}
  </button>
);

export default BubbleOption;