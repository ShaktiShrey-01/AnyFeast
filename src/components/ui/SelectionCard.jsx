import React from 'react';
import { Check } from 'lucide-react';

// SelectionCard: Card for selecting an option (e.g. country, activity)
// Props:
//   selected: Whether this card is selected
//   onClick: Click handler
//   title: Main title
//   subtitle: Subtitle (optional)
//   icon: Icon component to display (optional)
const SelectionCard = ({ selected, onClick, title, subtitle, icon: Icon }) => (
  <div 
    onClick={onClick}
    className={`relative cursor-pointer p-4 rounded-2xl transition-all duration-200 border-2 flex flex-col items-center text-center gap-2 group
      ${selected 
        ? 'bg-rose-50 border-rose-500 shadow-lg scale-[1.02]' 
        : 'bg-white border-gray-100 shadow-sm hover:border-rose-200 hover:-translate-y-1'}`}
  >
    {/* Show checkmark if selected */}
    {selected && (
      <div className="absolute top-2 right-2 bg-rose-500 text-white rounded-full p-1 shadow-sm">
        <Check size={12} strokeWidth={4} />
      </div>
    )}
    {/* Icon area */}
    <div className={`p-3 rounded-full transition-colors ${selected ? 'bg-rose-100 text-rose-600' : 'bg-gray-50 text-gray-400'}`}>
      {Icon && <Icon size={24} />}
    </div>
    {/* Title and subtitle */}
    <div>
      <h3 className={`font-bold text-sm ${selected ? 'text-rose-900' : 'text-gray-800'}`}>{title}</h3>
      {subtitle && <p className="text-xs text-gray-400 font-medium mt-1 leading-tight">{subtitle}</p>}
    </div>
  </div>
);

export default SelectionCard;