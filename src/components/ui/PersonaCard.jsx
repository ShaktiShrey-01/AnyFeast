import React from 'react';

// PersonaCard: Card for selecting a persona/skill level in onboarding
// Props:
//   title: Main title
//   desc: Short description
//   sub: Subtext
//   selected: Whether this card is selected
//   onClick: Click handler
//   icon: Icon component to display
const PersonaCard = ({ title, desc, sub, selected, onClick, icon: Icon }) => (
  <div 
    onClick={onClick}
    className={`w-full p-4 rounded-2xl border-2 cursor-pointer transition-all duration-200 flex flex-col gap-2 text-left relative overflow-hidden
      ${selected 
        ? 'border-rose-500 bg-rose-50' 
        : 'border-gray-100 bg-white hover:border-rose-200'}`}
  >
    {/* Icon and selection indicator */}
    <div className="flex justify-between items-start">
      <div className={`p-2 rounded-xl ${selected ? 'bg-rose-200 text-rose-700' : 'bg-gray-100 text-gray-500'}`}>
        <Icon size={20} />
      </div>
      {/* Show dot if selected */}
      {selected && <div className="w-4 h-4 bg-rose-500 rounded-full border-2 border-white shadow-sm" />}
    </div>
    {/* Title, description, and subtext */}
    <div>
      <h4 className="font-bold text-gray-900 text-base">{title}</h4>
      <p className="text-xs font-semibold text-rose-600 mb-1">{desc}</p>
      <p className="text-xs text-gray-400 leading-relaxed">{sub}</p>
    </div>
  </div>
);

export default PersonaCard;