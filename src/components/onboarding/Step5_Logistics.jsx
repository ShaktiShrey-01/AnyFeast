import React from 'react';
import { UtensilsCrossed, Soup, ChefHat, Award } from 'lucide-react';
import PersonaCard from '../ui/PersonaCard';

const Step5_Logistics = ({ data, update }) => {
  const currency = data.country === 'IN' ? '₹' : '£';
  
  return (
    <div className="space-y-8 animate-in slide-in-from-right-8 duration-500">
      <div className="text-center">
        <h2 className="text-2xl font-black text-gray-900">Kitchen & Skill</h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <PersonaCard title="Me No Cooking" desc="I can boil water..." sub="Toast, Instant noodles" icon={UtensilsCrossed} selected={data.chefPersona === 'nocook'} onClick={() => update('chefPersona', 'nocook')} />
        <PersonaCard title="Me Makes Noodles" desc="I follow recipes" sub="Pasta, Stir-fries" icon={Soup} selected={data.chefPersona === 'noodles'} onClick={() => update('chefPersona', 'noodles')} />
        <PersonaCard title="Me Cooks Edible" desc="I experiment" sub="Multi-course meals" icon={ChefHat} selected={data.chefPersona === 'edible'} onClick={() => update('chefPersona', 'edible')} />
        <PersonaCard title="Me Gordon Ramsay" desc="LAMB SAUCE?!" sub="Michelin techniques" icon={Award} selected={data.chefPersona === 'ramsay'} onClick={() => update('chefPersona', 'ramsay')} />
      </div>

      <div className="bg-white p-5 rounded-3xl shadow-lg border border-gray-100 text-center">
        <div className="text-3xl font-black text-gray-900 mb-4">{currency}{data.budget} <span className="text-sm text-gray-400 font-medium">/week</span></div>
        <input type="range" min="500" max="5000" step="100" value={data.budget} onChange={(e) => update('budget', e.target.value)} className="w-full h-3 bg-gray-200 rounded-full appearance-none cursor-pointer accent-green-500" />
      </div>
    </div>
  );
};
export default Step5_Logistics;