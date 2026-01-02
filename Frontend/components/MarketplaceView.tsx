
import React, { useState } from 'react';
import { COMMERCIAL_PLACES } from '../constants';
import { Theme } from '../types';

interface ViewProps {
  theme: Theme;
}

const MarketplaceView: React.FC<ViewProps> = ({ theme }) => {
  const [filter, setFilter] = useState<'All' | 'Cafe' | 'Restaurant' | 'Handicrafts' | 'Market'>('All');

  const filtered = filter === 'All' 
    ? COMMERCIAL_PLACES 
    : COMMERCIAL_PLACES.filter(p => p.category === filter);

  return (
    <div className={`pt-32 pb-24 px-6 md:px-12 max-w-7xl mx-auto transition-colors duration-500 ${theme === 'dark' ? 'bg-[#0a0a0a]' : 'bg-[#fcfbf7]'}`}>
      <div className="flex flex-col md:flex-row items-end justify-between mb-20 gap-8">
        <div>
          <h2 className="text-emerald-600 uppercase tracking-widest text-sm mb-4 font-black">Native Bazaar</h2>
          <h1 className={`serif text-6xl md:text-8xl font-medium leading-[0.9] ${theme === 'dark' ? 'text-white' : 'text-emerald-950'}`}>
            Local <br /> <span className="italic text-gradient">Haunts</span>
          </h1>
        </div>
        <div className="flex gap-2 flex-wrap justify-end">
          {['All', 'Cafe', 'Restaurant', 'Handicrafts', 'Market'].map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f as any)}
              className={`px-6 py-3 rounded-full text-[10px] font-bold uppercase tracking-widest transition-all ${
                filter === f 
                  ? 'bg-emerald-700 text-white shadow-xl' 
                  : theme === 'dark' ? 'bg-white/5 text-white/50 hover:bg-white/10' : 'bg-emerald-950/5 text-emerald-950/50 hover:bg-emerald-950/10'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
        {filtered.map((place) => (
          <div key={place.id} className={`group relative rounded-[2.5rem] overflow-hidden border transition-all duration-500 hover:-translate-y-3 ${theme === 'dark' ? 'bg-[#121212] border-white/5 shadow-2xl' : 'bg-white border-emerald-950/5 shadow-xl'}`}>
            <div className="h-72 overflow-hidden relative">
              <img src={place.image} alt={place.name} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" />
              <div className="absolute top-6 left-6 px-4 py-1.5 bg-emerald-700 rounded-full">
                <span className="text-[10px] font-black uppercase text-white tracking-widest">{place.category}</span>
              </div>
            </div>
            <div className="p-10">
              <div className="flex justify-between items-center mb-4">
                <div className="flex items-center gap-1.5">
                  <svg className="w-4 h-4 text-emerald-500" fill="currentColor" viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
                  <span className={`text-sm font-black ${theme === 'dark' ? 'text-white' : 'text-emerald-950'}`}>{place.rating}</span>
                </div>
                <p className={`text-[11px] font-bold uppercase tracking-widest ${theme === 'dark' ? 'text-white/30' : 'text-emerald-950/40'}`}>{place.location}</p>
              </div>
              <h3 className={`serif text-3xl mb-6 ${theme === 'dark' ? 'text-white' : 'text-emerald-950'}`}>{place.name}</h3>
              
              <div className="flex flex-wrap gap-2 mb-10">
                {place.tags.map(tag => (
                  <span key={tag} className={`px-4 py-1.5 rounded-full text-[10px] uppercase tracking-tighter font-bold ${theme === 'dark' ? 'bg-white/5 text-white/50' : 'bg-emerald-950/5 text-emerald-950/60'}`}>{tag}</span>
                ))}
              </div>

              <button className={`w-full py-5 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all ${theme === 'dark' ? 'bg-white/5 text-white hover:bg-emerald-700 hover:text-white' : 'bg-emerald-950/5 text-emerald-950 hover:bg-emerald-700 hover:text-white'}`}>
                Explore Catalog
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MarketplaceView;
