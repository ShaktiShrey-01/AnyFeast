import React from 'react';
import { Activity } from 'lucide-react';
import SelectionCard from '../ui/SelectionCard';
import BubbleOption from '../ui/BubbleOption';

const Step3_Activity = ({ data, update, toggleArray }) => (
  <div className="space-y-6 animate-in slide-in-from-right-8 duration-500">
    <div className="text-center"><h2 className="text-2xl font-black text-gray-900">Activity Level</h2></div>
    <div className="grid grid-cols-2 gap-4">
      {[{id: 'sedentary', t: 'Sedentary', s: 'Desk job'}, {id: 'light', t: 'Light', s: '1-3 days/wk'}, {id: 'moderate', t: 'Moderate', s: '3-5 days/wk'}, {id: 'intense', t: 'Intense', s: '6-7 days/wk'}].map(a => (
        <SelectionCard key={a.id} title={a.t} subtitle={a.s} selected={data.activityLevel === a.id} onClick={() => update('activityLevel', a.id)} icon={Activity} />
      ))}
    </div>
    <div>
      <label className="text-sm font-bold text-gray-700 mb-3 block">Main activities</label>
      <div className="flex flex-wrap gap-2">
        {['Running', 'Swimming', 'Cycling', 'Yoga', 'Weights'].map(act => (
          <BubbleOption key={act} label={act} active={data.activities.includes(act)} onClick={() => toggleArray('activities', act)} />
        ))}
      </div>
    </div>
  </div>
);
export default Step3_Activity;