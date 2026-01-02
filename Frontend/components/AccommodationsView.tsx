
import React from 'react';
import { ACCOMMODATIONS } from '../constants';
import { Theme } from '../types';

interface ViewProps {
  theme: Theme;
}

const AccommodationsView: React.FC<ViewProps> = ({ theme }) => {
  return (
    <div className={`pt-32 pb-24 px-6 md:px-12 max-w-7xl mx-auto transition-colors duration-500 ${theme === 'dark' ? 'bg-[#0a0a0a]' : 'bg-[#fcfbf7]'}`}>
      <div className="mb-20">
        <h2 className="text-emerald-600 uppercase tracking-widest text-sm mb-4 font-black">Residences</h2>
        <h1 className={`serif text-6xl md:text-8xl font-medium leading-[0.9] mb-8 ${theme === 'dark' ? 'text-white' : 'text-emerald-950'}`}>
          Forest <br /> <span className="italic text-gradient">Retreats</span>
        </h1>
        <p className={`max-w-xl text-lg ${theme === 'dark' ? 'text-white/40' : 'text-emerald-950/60'}`}>
          Hand-selected stays ranging from luxury urban hotels to authentic eco-lodges deep in the heart of the plateau.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        {ACCOMMODATIONS.map((stay) => (
          <div key={stay.id} className={`group relative rounded-[3.5rem] overflow-hidden border flex flex-col md:flex-row transition-all duration-700 ${theme === 'dark' ? 'bg-[#121212] border-white/5 shadow-2xl hover:bg-[#181818]' : 'bg-white border-emerald-950/10 shadow-xl hover:shadow-2xl'}`}>
            <div className="w-full md:w-2/5 overflow-hidden h-72 md:h-full">
              <img src={stay.image} alt={stay.name} className="w-full h-full object-cover transition-all duration-1000 group-hover:scale-110" />
            </div>
            <div className="w-full md:w-3/5 p-10 flex flex-col justify-between">
              <div>
                <span className="text-[10px] uppercase tracking-[0.3em] font-black text-emerald-600 mb-6 block">{stay.type}</span>
                <h3 className={`serif text-4xl leading-tight mb-4 ${theme === 'dark' ? 'text-white' : 'text-emerald-950'}`}>{stay.name}</h3>
                <div className="flex items-center gap-2 mb-6">
                  <svg className="w-3.5 h-3.5 text-emerald-600" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"/></svg>
                  <p className={`text-[11px] font-bold uppercase tracking-widest ${theme === 'dark' ? 'text-white/30' : 'text-emerald-950/40'}`}>{stay.location}</p>
                </div>
                <div className={`text-3xl font-light mb-8 ${theme === 'dark' ? 'text-emerald-400' : 'text-emerald-700'}`}>{stay.price}</div>
              </div>
              
              <a 
                href={stay.link} 
                target="_blank" 
                rel="noopener noreferrer"
                className={`group/btn flex items-center justify-between py-6 border-t transition-all ${theme === 'dark' ? 'border-white/10 text-white hover:text-emerald-500' : 'border-emerald-950/10 text-emerald-950 hover:text-emerald-700'}`}
              >
                <span className="text-xs font-black uppercase tracking-[0.2em]">Check Availability</span>
                <div className="w-10 h-10 rounded-full bg-emerald-600/10 flex items-center justify-center group-hover/btn:bg-emerald-700 group-hover/btn:text-white transition-all">
                  <svg className="w-5 h-5 -rotate-45 group-hover/btn:rotate-0 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
                </div>
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AccommodationsView;
