
import React from 'react';
import { Theme } from '../types';

interface HeroProps {
  theme: Theme;
}

const Hero: React.FC<HeroProps> = ({ theme }) => {
  return (
    <section className="relative h-[110vh] w-full flex flex-col items-center justify-center overflow-hidden">
      {/* Background with overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1596464716127-f2a82984de30?auto=format&fit=crop&q=80&w=1920" 
          alt="Jharkhand Landscape" 
          className={`w-full h-full object-cover transition-all duration-[20s] ${theme === 'dark' ? 'opacity-50 scale-105 blur-[1px]' : 'opacity-60 scale-100'}`}
        />
        <div className={`absolute inset-0 transition-colors duration-700 ${
          theme === 'dark' 
            ? 'bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/40 to-[#0a0a0a]/70' 
            : 'bg-gradient-to-t from-[#fcfbf7] via-[#fcfbf7]/10 to-[#fcfbf7]/40'
        }`} />
      </div>

      <div className="relative z-10 text-center px-4 max-w-6xl">
        <h2 className={`text-sm md:text-base uppercase tracking-[0.5em] mb-8 font-black ${theme === 'dark' ? 'text-emerald-500' : 'text-emerald-700'}`}>
          The Land of Forests & Falling Waters
        </h2>
        
        <div className="flex flex-col items-center mb-8">
          <h1 className={`serif text-7xl md:text-[10rem] font-medium leading-[0.8] transition-colors duration-500 ${theme === 'dark' ? 'text-white' : 'text-emerald-950'}`}>
            Jharkhand
          </h1>
          <span className={`serif text-4xl md:text-[5rem] italic font-light mt-4 ${theme === 'dark' ? 'text-emerald-400' : 'text-emerald-800'}`}>
            Unexplored & Eternal
          </span>
        </div>

        <p className={`text-lg md:text-2xl max-w-3xl mx-auto font-light leading-relaxed mb-14 transition-colors duration-500 ${theme === 'dark' ? 'text-white/60' : 'text-emerald-950/80'}`}>
          Journey into the primal plateau of the Chotanagpur, where ancient tribal traditions breathe amidst emerald valleys and towering roaring cascades.
        </p>
        
        <div className="flex flex-col md:flex-row items-center justify-center gap-6">
          <button className={`group relative px-12 py-5 font-bold uppercase tracking-widest rounded-full overflow-hidden transition-all shadow-2xl ${
            theme === 'dark' 
              ? 'bg-emerald-600 text-white shadow-emerald-600/20 hover:shadow-emerald-600/40' 
              : 'bg-emerald-700 text-white shadow-emerald-700/30 hover:shadow-emerald-700/50'
          }`}>
            <span className="relative z-10">Begin Discovery</span>
            <div className={`absolute inset-0 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ${theme === 'dark' ? 'bg-emerald-700' : 'bg-emerald-800'}`} />
          </button>
          
          <button className={`px-10 py-5 border transition-all uppercase tracking-widest text-xs font-bold flex items-center gap-3 rounded-full glass-card ${
            theme === 'dark' 
              ? 'border-white/10 hover:border-emerald-500/50 text-white' 
              : 'border-emerald-950/20 hover:border-emerald-700/50 text-emerald-950'
          }`}>
             <svg className={`w-5 h-5 ${theme === 'dark' ? 'text-emerald-500' : 'text-emerald-700'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
             </svg>
             Explore Map
          </button>
        </div>
      </div>

      {/* Floating badge */}
      <div className="absolute bottom-24 right-12 hidden lg:block">
        <div className={`glass-card p-6 rounded-[2rem] flex flex-col gap-2 border animate-float shadow-2xl ${theme === 'dark' ? 'border-white/10 text-white' : 'border-emerald-900/10 text-emerald-950'}`}>
          <p className={`text-[10px] uppercase tracking-widest font-black ${theme === 'dark' ? 'text-emerald-500' : 'text-emerald-700'}`}>Native Spirit</p>
          <p className="text-xl serif italic font-medium">"Johar" - Saluting the <br/>Divine in Nature</p>
        </div>
      </div>
    </section>
  );
};

export default Hero;
