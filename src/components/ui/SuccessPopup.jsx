import React, { useEffect, useState } from 'react';
import { Trophy, Activity, Flame, Calendar, Check } from 'lucide-react';

const SuccessPopup = ({ data }) => {
  // Simple "AI" Calculation Simulation
  const calculateStats = () => {
    // Harris-Benedict Equation
    const s = data.measurements.unit === 'Imperial' ? -5 : 5; // Simple offset for demo
    const weight = data.measurements.unit === 'Imperial' ? data.measurements.w * 0.453 : data.measurements.w;
    const height = data.measurements.unit === 'Imperial' ? data.measurements.h * 30.48 : data.measurements.h;
    
    // BMR Base
    let bmr = (10 * weight) + (6.25 * height) - (5 * 26) + (data.gender === 'male' ? 5 : -161);
    bmr = Math.round(bmr);

    // TDEE Multiplier
    const multipliers = { sedentary: 1.2, light: 1.375, moderate: 1.55, intense: 1.725 };
    const tdee = Math.round(bmr * (multipliers[data.activityLevel] || 1.2));

    // Time to Goal
    const diff = Math.abs(weight - data.targetWeight);
    const weeks = Math.round(diff / 0.5); // Assuming 0.5kg/week

    return { bmr, tdee, weeks };
  };

  const stats = calculateStats();
  const [showConfetti, setShowConfetti] = useState(false);

  useEffect(() => {
    setShowConfetti(true);
  }, []);

  return (
    <div className="absolute inset-0 z-50 flex items-center justify-center p-4 bg-white/90 backdrop-blur-sm animate-in fade-in duration-500 rounded-[2rem]">
      
      {/* Success Card */}
      <div className="bg-white w-full h-full max-h-[600px] overflow-y-auto flex flex-col items-center text-center p-6 animate-in zoom-in duration-500">
        
        {/* Confetti (CSS only simple representation) */}
        {showConfetti && (
          <div className="absolute top-10 left-1/2 -translate-x-1/2 w-full h-full pointer-events-none overflow-hidden">
            {/* Confetti would go here (use a library for real confetti) */}
          </div>
        )}

        <div className="w-24 h-24 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-6 shadow-green-200 shadow-xl ring-8 ring-green-50 animate-bounce">
          <Trophy size={48} strokeWidth={2} />
        </div>

        <h2 className="text-3xl font-black text-gray-900 mb-2">100% Complete!</h2>
        <p className="text-gray-500 mb-8 max-w-xs">AMAZING! You did it! We've analyzed your metabolism and preferences.</p>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-4 w-full mb-8">
          <div className="bg-orange-50 p-4 rounded-2xl border border-orange-100">
            <div className="flex items-center justify-center gap-2 text-orange-600 mb-1">
              <Flame size={16} />
              <span className="text-xs font-bold uppercase">BMR</span>
            </div>
            <div className="text-2xl font-black text-gray-800">{stats.bmr}</div>
            <div className="text-[10px] text-gray-400">kcal/day</div>
          </div>

          <div className="bg-blue-50 p-4 rounded-2xl border border-blue-100">
            <div className="flex items-center justify-center gap-2 text-blue-600 mb-1">
              <Activity size={16} />
              <span className="text-xs font-bold uppercase">TDEE</span>
            </div>
            <div className="text-2xl font-black text-gray-800">{stats.tdee}</div>
            <div className="text-[10px] text-gray-400">Energy Exp.</div>
          </div>
        </div>

        {/* Goal Summary */}
        <div className="w-full bg-gray-50 p-5 rounded-2xl border border-gray-100 flex items-center gap-4 text-left mb-8">
          <div className="bg-white p-3 rounded-full text-rose-500 shadow-sm">
            <Calendar size={24} />
          </div>
          <div>
             <h4 className="font-bold text-gray-900">Estimated Time</h4>
             <p className="text-sm text-gray-500">
               <span className="font-bold text-rose-600">{stats.weeks} Weeks </span> 
               to reach {data.targetWeight}kg
             </p>
          </div>
        </div>

        <button className="w-full py-4 bg-green-500 hover:bg-green-600 text-white rounded-2xl font-bold text-lg shadow-lg shadow-green-200 transition-all active:scale-95">
          View My Meal Plan
        </button>

      </div>
    </div>
  );
};

export default SuccessPopup;