import React from 'react';
import BubbleOption from '../ui/BubbleOption';

const Step4_Food = ({ data, update, toggleArray }) => (
  <div className="space-y-6 animate-in slide-in-from-right-8 duration-500">
    <div className="text-center"><h2 className="text-2xl font-black text-gray-900">Preferences</h2></div>
    <div className="grid grid-cols-3 gap-2">
      {['Veg', 'Non-Veg', 'Vegan', 'Keto', 'Paleo', 'Jain'].map(d => (
        <button key={d} onClick={() => update('diet', d.toLowerCase())} className={`p-3 rounded-xl border-2 text-xs font-bold ${data.diet === d.toLowerCase() ? 'border-green-500 bg-green-50 text-green-700' : 'border-gray-100 bg-white'}`}>{d}</button>
      ))}
    </div>
    <div>
      <label className="text-sm font-bold text-gray-700 mb-2 block">Health Goals</label>
      <div className="flex flex-wrap gap-2">
        {['Muscle Gain', 'Heart Health', 'Brain Health', 'Sleep', 'Skin', 'Energy'].map(h => (
          <BubbleOption key={h} label={h} active={data.healthGoals.includes(h)} onClick={() => toggleArray('healthGoals', h)} />
        ))}
      </div>
    </div>
  </div>
);
export default Step4_Food;