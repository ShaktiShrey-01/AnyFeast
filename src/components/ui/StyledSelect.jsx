import React from 'react';

// StyledSelect: Custom styled dropdown select
// Props:
//   label: Field label
//   value: Current value
//   onChange: Handler for value change
//   options: Array of {label, value} for dropdown
//   placeholder: Placeholder text
const StyledSelect = ({ label, value, onChange, options, placeholder }) => (
  <div className="w-full">
    {/* Field label */}
    <label className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-1 block">{label}</label>
    <div className="relative">
      {/* Dropdown select */}
      <select 
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full appearance-none bg-white border-2 border-gray-100 text-gray-800 py-3 px-4 pr-8 rounded-xl focus:outline-none focus:border-rose-500 focus:ring-4 focus:ring-rose-50 font-semibold cursor-pointer transition-all"
      >
        {/* Placeholder option */}
        <option value="" disabled>{placeholder}</option>
        {/* Map options to dropdown */}
        {options.map(opt => (
          <option key={opt.value} value={opt.value}>{opt.label}</option>
        ))}
      </select>
    </div>
  </div>
);

export default StyledSelect;