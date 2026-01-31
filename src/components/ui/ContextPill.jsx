import React from 'react';

// ContextPill: Small pill-shaped UI element for showing live context (e.g. gender, goal)
// Props:
//   icon: Icon component to display (optional)
//   label: Text to show inside the pill
//   color: Tailwind color classes for background/text/border
const ContextPill = ({ icon: Icon, label, color }) => (
  <div
    className={`flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold border ${color} animate-in fade-in zoom-in whitespace-nowrap`}
  >
    {/* Render icon if provided */}
    {Icon && <Icon size={12} />}
    {/* Render label, capitalized */}
    <span className="capitalize">{label}</span>
  </div>
);

export default ContextPill;