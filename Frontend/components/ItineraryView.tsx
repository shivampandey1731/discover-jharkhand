
import React, { useState } from 'react';
import { ITINERARIES } from '../constants';
import { Theme } from '../types';

interface ViewProps {
  theme: Theme;
}

const ItineraryView: React.FC<ViewProps> = ({ theme }) => {
  const [activePlan, setActivePlan] = useState(ITINERARIES[1]);

  const handleBooking = () => {
    const url = `https://www.makemytrip.com/hotels/hotels-in-ranchi.html`;
    window.open(url, '_blank');
  };

  return (
    <div className={`pt-32 pb-24 px-6 md:px-12 max-w-7xl mx-auto transition-colors duration-500 ${theme === 'dark' ? 'bg-[#0a0a0a]' : 'bg-[#fcfbf7]'}`}>
      <div className="mb-16">
        <h2 className="text-emerald-600 uppercase tracking-widest text-sm mb-4 font-black">Pathfinders</h2>
        <h1 className={`serif text-6xl md:text-8xl font-medium leading-[0.9] mb-8 ${theme === 'dark' ? 'text-white' : 'text-emerald-950'}`}>
          Expert <br /> <span className="italic text-gradient">Planners</span>
        </h1>
        <p className={`max-w-xl text-lg ${theme === 'dark' ? 'text-white/40' : 'text-emerald-950/60'}`}>
          Curated journeys that take you beyond the paved roads. Each itinerary is designed to maximize cultural immersion and natural beauty.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-4 space-y-4">
          {ITINERARIES.map((plan) => (
            <button
              key={plan.id}
              onClick={() => setActivePlan(plan)}
              className={`w-full text-left p-8 rounded-3xl border transition-all duration-500 transform ${
                activePlan.id === plan.id 
                  ? 'bg-emerald-700 border-emerald-700 text-white shadow-2xl scale-105 z-10' 
                  : theme === 'dark' 
                    ? 'bg-white/5 border-white/5 text-white/50 hover:border-white/20' 
                    : 'bg-emerald-950/5 border-emerald-950/5 text-emerald-950/50 hover:border-emerald-950/20'
              }`}
            >
              <span className={`text-[10px] uppercase tracking-[0.2em] font-black block mb-2 ${activePlan.id === plan.id ? 'text-white/80' : 'text-emerald-500'}`}>{plan.duration} Days Journey</span>
              <h3 className="serif text-3xl font-medium">{plan.title}</h3>
            </button>
          ))}
        </div>

        <div className={`lg:col-span-8 rounded-[3rem] p-8 md:p-16 border ${theme === 'dark' ? 'bg-white/5 border-white/5 shadow-2xl' : 'bg-white border-emerald-950/10 shadow-xl'}`}>
          <div className="flex items-center justify-between mb-16">
            <div>
              <h2 className={`serif text-4xl mb-2 ${theme === 'dark' ? 'text-white' : 'text-emerald-950'}`}>{activePlan.title}</h2>
              <p className="text-emerald-600 text-xs font-bold uppercase tracking-widest">{activePlan.description}</p>
            </div>
            <div className={`w-14 h-14 rounded-full border flex items-center justify-center ${theme === 'dark' ? 'border-white/10 text-white' : 'border-emerald-950/20 text-emerald-950'}`}>
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
            </div>
          </div>

          <div className={`space-y-16 relative before:absolute before:left-[11px] before:top-4 before:bottom-4 before:w-[2px] ${theme === 'dark' ? 'before:bg-white/10' : 'before:bg-emerald-950/10'}`}>
            {activePlan.schedule.map((item) => (
              <div key={item.day} className="relative pl-12">
                <div className="absolute left-0 top-1 w-6 h-6 rounded-full bg-emerald-600 border-4 shadow-md" style={{ borderColor: theme === 'dark' ? '#141414' : '#fff' }} />
                <span className="text-[10px] uppercase tracking-[0.3em] text-emerald-600 font-black mb-4 block">Day {item.day}</span>
                <h4 className={`serif text-3xl font-medium mb-4 ${theme === 'dark' ? 'text-white' : 'text-emerald-950'}`}>{item.activity}</h4>
                <div className={`max-w-2xl text-base leading-relaxed p-6 rounded-2xl ${theme === 'dark' ? 'bg-white/5 text-white/60' : 'bg-emerald-950/5 text-emerald-950/70'}`}>
                  {item.details}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ItineraryView;
