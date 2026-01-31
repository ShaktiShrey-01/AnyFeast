import React from 'react';
import { Globe } from 'lucide-react';
import SelectionCard from '../ui/SelectionCard';
import StyledSelect from '../ui/StyledSelect';

// Step 1: Collects user's country, gender, and date of birth
// Props:
//   data: current form state
//   update: function to update top-level fields
//   updateNested: function to update nested fields (e.g., dob)
const Step1_Bio = ({ data, update, updateNested }) => (
  <div className="space-y-6 animate-in slide-in-from-right-8 duration-500">
    {/* Title and instructions */}
    <div className="text-center">
      <h2 className="text-2xl font-black text-gray-900">Let's start your journey!</h2>
      <p className="text-gray-500">First, where are you located?</p>
    </div>
    {/* Country selection cards */}
    <div className="grid grid-cols-2 gap-4">
      {/* Select India or UK, update 'country' in state */}
      <SelectionCard title="India" subtitle="Currency: INR" selected={data.country === 'IN'} onClick={() => update('country', 'IN')} icon={Globe} />
      <SelectionCard title="UK" subtitle="Currency: GBP" selected={data.country === 'UK'} onClick={() => update('country', 'UK')} icon={Globe} />
    </div>
    {/* Gender and DOB selection */}
    <div className="bg-gray-50 p-5 rounded-2xl border border-gray-100">
      {/* Gender toggle buttons */}
      <div className="flex bg-white p-1 rounded-xl shadow-sm border border-gray-200 mb-4">
        {/* Map over gender options, highlight selected */}
        {['Male', 'Female'].map(g => (
          <button
            key={g}
            onClick={() => update('gender', g.toLowerCase())}
            className={`flex-1 py-2 rounded-lg text-sm font-bold transition-all ${data.gender === g.toLowerCase() ? 'bg-rose-500 text-white' : 'text-gray-500'}`}
          >
            {g}
          </button>
        ))}
      </div>
      {/* Date of Birth selectors (Day, Month, Year) */}
      <div className="grid grid-cols-3 gap-2">
        {/* Day selector: 1-31 */}
        <StyledSelect
          label="Day"
          placeholder="DD"
          value={data.dob.day}
          onChange={(v) => updateNested('dob', 'day', v)}
          options={[...Array(31)].map((_, i) => ({ label: i + 1, value: i + 1 }))}
        />
        {/* Month selector: Jan, Feb, Mar */}
        <StyledSelect
          label="Month"
          placeholder="MM"
          value={data.dob.month}
          onChange={(v) => updateNested('dob', 'month', v)}
          options={['Jan', 'Feb', 'Mar'].map((m, i) => ({ label: m, value: i + 1 }))}
        />
        {/* Year selector: 2010-1961 */}
        <StyledSelect
          label="Year"
          placeholder="YYYY"
          value={data.dob.year}
          onChange={(v) => updateNested('dob', 'year', v)}
          options={[...Array(50)].map((_, i) => ({ label: 2010 - i, value: 2010 - i }))}
        />
      </div>
    </div>
  </div>
);

export default Step1_Bio;