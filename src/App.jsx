
import React, { useState } from 'react';
import { ChevronRight, ChevronLeft, User, Scale, Flame, ChefHat } from 'lucide-react';
import { Step1_Bio,Step2_Stats,Step3_Activity,PersonaCard, ProgressBar,ContextPill,Step5_Logistics,Step4_Food } from './index.js';
import SuccessPopup from './components/ui/SuccessPopup.jsx';

export default function OnboardingApp() {
  const [step, setStep] = useState(1);
  const totalSteps = 5;

  const [data, setData] = useState({
    country: 'IN',
    gender: 'female',
    dob: { day: '', month: '', year: '' },
    measurements: { h: 170, w: 80, unit: 'Metric' },
    goal: 'lose',
    targetWeight: 65,
    pace: 'moderate',
    activityLevel: 'light',
    activities: [],
    diet: 'non-veg', 
    cuisines: [],
    healthGoals: [], 
    kitchen: 'full', 
    cookingDays: [],
    budget: 1500,
    chefPersona: 'noodles'
  });

  const update = (field, val) => setData(prev => ({ ...prev, [field]: val }));
  const updateNested = (parent, field, val) => setData(prev => ({ ...prev, [parent]: { ...prev[parent], [field]: val }}));
  const toggleArray = (field, item) => {
    setData(prev => {
      const arr = prev[field];
      return { ...prev, [field]: arr.includes(item) ? arr.filter(i => i !== item) : [...arr, item] };
    });
  };

  // Logic to handle the final button click
  // State to control showing the success popup
  const [showSuccess, setShowSuccess] = useState(false);

  const handleNext = () => {
    if (step === totalSteps) {
      // Show the success popup instead of alert
      setShowSuccess(true);
      console.log("Onboarding Finished! Data to submit:", data);
    } else {
      setStep(s => s + 1);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center p-4 font-sans text-gray-800">
      {/* Show SuccessPopup when profile is completed */}
      {showSuccess && <SuccessPopup data={data} />}
      {/* Header */}
      <div className="w-full max-w-lg flex justify-between items-center mb-4">
         <div className="flex items-center gap-2">
           <div className="w-8 h-8 bg-rose-600 rounded-lg flex items-center justify-center text-white font-bold shadow-md">AF</div>
           <span className="font-bold text-xl tracking-tight text-gray-900">AnyFeast</span>
         </div>
         <div className="text-xs font-bold text-gray-400">Step {step}/{totalSteps}</div>
      </div>

      {/* Main Container */}
      <div className="w-full max-w-lg bg-white rounded-[2rem] shadow-xl border border-white flex flex-col relative max-h-[90vh] overflow-hidden">
        {/* ProgressBar Component */}
        <ProgressBar current={step} total={totalSteps} />
        {/* Live Context Bar */}
        <div className="shrink-0 flex gap-2 p-6 pb-2 overflow-x-auto no-scrollbar min-h-[50px]">
          {step > 1 && <ContextPill icon={User} label={data.gender} color="bg-blue-50 text-blue-600 border-blue-200" />}
          {step >= 2 && (
            <>
              <ContextPill icon={Scale} label={`${data.measurements.w} ${data.measurements.unit === 'Metric' ? 'kg' : 'lbs'}`} color="bg-purple-50 text-purple-600 border-purple-200" />
              <ContextPill icon={Flame} label={data.goal} color="bg-rose-50 text-rose-600 border-rose-200" />
            </>
          )}
          {step > 4 && <ContextPill icon={ChefHat} label={data.diet} color="bg-green-50 text-green-600 border-green-200" />}
        </div>
        {/* Content Area */}
        <div className="flex-1 px-8 py-4 overflow-y-auto">
          {step === 1 && <Step1_Bio data={data} update={update} updateNested={updateNested} />}
          {step === 2 && <Step2_Stats data={data} update={update} updateNested={updateNested} />}
          {step === 3 && <Step3_Activity data={data} update={update} toggleArray={toggleArray} />}
          {step === 4 && <Step4_Food data={data} update={update} toggleArray={toggleArray} />}
          {step === 5 && <Step5_Logistics data={data} update={update} />}
        </div>
        {/* Footer */}
        <div className="shrink-0 bg-white border-t border-gray-100 p-6 flex items-center gap-4 rounded-b-[2rem]">
          {step > 1 && (
            <button onClick={() => setStep(s => s - 1)} className="w-12 h-12 rounded-2xl bg-gray-100 flex items-center justify-center text-gray-600 hover:bg-gray-200"><ChevronLeft size={24} /></button>
          )}
          <button onClick={handleNext} className="flex-1 h-12 bg-rose-600 text-white rounded-2xl font-bold text-lg shadow-lg hover:bg-rose-700 flex items-center justify-center gap-2">
            {step === totalSteps ? 'Complete Profile' : 'Continue'} <ChevronRight size={20} />
          </button>
        </div>
      </div>
    </div>
  );
}