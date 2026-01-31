import React from 'react';

// ProgressBar: Shows progress as a filled bar
// Props:
//   current: Current step or value
//   total: Total steps or max value
const ProgressBar = ({ current, total }) => {
  // Calculate percentage, clamp to 100%
  const percentage = Math.min((current / total) * 100, 100);

  return (
    <div className="px-8 pt-8 shrink-0">
      <div className="h-2 bg-gray-100 w-full rounded-full overflow-hidden relative">
        {/* Filled bar with animated width */}
        <div 
          className="h-full bg-rose-500 transition-all duration-700 ease-out rounded-full relative" 
          style={{ width: `${percentage}%` }}
        >
          {/* Shine effect for polish */}
          <div className="absolute top-0 right-0 bottom-0 w-full bg-gradient-to-l from-white/30 to-transparent"></div>
        </div>
      </div>
    </div>
  );
};

export default ProgressBar;