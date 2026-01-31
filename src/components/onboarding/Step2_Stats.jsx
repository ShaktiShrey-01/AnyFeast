import React from 'react';
import StyledSelect from '../ui/StyledSelect';

// Step2_Stats: Collects user's height, weight, goal, and pace
// Props:
//   data: current form state
//   update: function to update top-level fields
//   updateNested: function to update nested fields (e.g., measurements)
const Step2_Stats = ({ data, update, updateNested }) => (
  <div className="space-y-6 animate-in slide-in-from-right-8 duration-500">
    {/* Title */}
    <div className="text-center"><h2 className="text-2xl font-black text-gray-900">Body Metrics</h2></div>
    
    {/* Unit toggle (Metric/Imperial) */}
    <div className="flex justify-center">
       <div className="bg-gray-100 p-1 rounded-lg flex">
          {/* Map over unit options, highlight selected */}
          {['Metric', 'Imperial'].map(u => (
            <button 
              key={u}
              onClick={() => updateNested('measurements', 'unit', u)}
              className={`px-4 py-1 text-xs font-bold rounded-md transition-all ${data.measurements.unit === u ? 'bg-white shadow text-rose-600' : 'text-gray-400'}`}
            >
              {u}
            </button>
          ))}
       </div>
    </div>

    {/* Height and Weight inputs */}
    <div className="bg-white p-6 rounded-3xl border-2 border-gray-100 shadow-sm relative">
      <div className="grid grid-cols-2 gap-6">
        {/* Height input */}
        <div>
          <label className="text-xs font-bold text-gray-400">HEIGHT</label>
          <div className="flex items-end border-b-2">
              <input className="text-3xl font-black w-full outline-none" value={data.measurements.h} onChange={(e) => updateNested('measurements', 'h', e.target.value)} />
              <span className="text-sm font-bold text-gray-400 mb-2">{data.measurements.unit === 'Metric' ? 'cm' : 'ft'}</span>
          </div>
        </div>
        {/* Weight input */}
        <div>
          <label className="text-xs font-bold text-gray-400">WEIGHT</label>
          <div className="flex items-end border-b-2">
              <input className="text-3xl font-black w-full outline-none" value={data.measurements.w} onChange={(e) => updateNested('measurements', 'w', e.target.value)} />
              <span className="text-sm font-bold text-gray-400 mb-2">{data.measurements.unit === 'Metric' ? 'kg' : 'lbs'}</span>
          </div>
        </div>
      </div>
    </div>
    
    {/* Goal selection (Lose, Maintain, Gain) */}
    <div className="grid grid-cols-3 gap-2">
      {[{id:'lose', l:'Lose'}, {id:'maintain', l:'Maintain'}, {id:'gain', l:'Gain'}].map(g => (
        <button
          key={g.id}
          onClick={() => update('goal', g.id)}
          className={`py-3 rounded-xl border-2 font-bold text-sm ${data.goal === g.id ? 'border-rose-500 bg-rose-50 text-rose-700' : 'border-gray-100 bg-white'}`}
        >
          {g.l}
        </button>
      ))}
    </div>
    
    {/* Pace selection (Slow, Moderate, Fast) */}
    <div className="space-y-2">
      <label className="text-xs font-bold text-gray-400 uppercase">Pace</label>
      <div className="flex gap-2">
          {['Slow', 'Moderate', 'Fast'].map(p => (
               <button
                 key={p}
                 onClick={() => update('pace', p.toLowerCase())}
                 className={`flex-1 py-2 rounded-lg text-xs font-bold border ${data.pace === p.toLowerCase() ? 'bg-rose-50 border-rose-500 text-rose-700' : 'bg-white border-gray-200'}`}
               >
                 {p}
               </button>
          ))}
      </div>
    </div>
  </div>
);

export default Step2_Stats;