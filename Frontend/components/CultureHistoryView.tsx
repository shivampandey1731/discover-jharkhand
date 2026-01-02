
import React from 'react';
import { Theme } from '../types';

interface ViewProps {
  theme: Theme;
}

const CultureHistoryView: React.FC<ViewProps> = ({ theme }) => {
  return (
    <div className={`pt-32 pb-24 px-6 md:px-12 transition-colors duration-500 ${theme === 'dark' ? 'bg-[#0a0a0a]' : 'bg-[#fcfbf7]'}`}>
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-32">
          <h2 className="text-emerald-600 uppercase tracking-[0.5em] text-sm mb-6 font-black">Heritage Archives</h2>
          <h1 className={`serif text-7xl md:text-9xl font-medium mb-12 italic text-gradient`}>Ancient Roots.</h1>
          <p className={`text-xl font-light max-w-2xl mx-auto ${theme === 'dark' ? 'text-white/40' : 'text-emerald-950/50'}`}>
            A deep dive into the land that was once the "Jharkhand" or "Jungalkhand" of ancient scriptures.
          </p>
          <div className="w-px h-32 bg-gradient-to-b from-emerald-600 to-transparent mx-auto mt-16" />
        </div>

        <div className="space-y-48">
          <section className="grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
            <div className="order-2 md:order-1">
              <span className="text-emerald-600 font-black text-xs uppercase tracking-widest block mb-4">The Freedom Struggle</span>
              <h3 className={`serif text-5xl mb-8 leading-tight ${theme === 'dark' ? 'text-white' : 'text-emerald-950'}`}>The Ulugulan & Birsa Munda</h3>
              <p className={`leading-relaxed mb-6 text-lg ${theme === 'dark' ? 'text-white/60' : 'text-emerald-950/70'}`}>
                Jharkhand's identity is forged in the "Ulugulan" (Great Tumult) led by Birsa Munda against British agrarian policies and missionary interventions.
              </p>
              <p className={`leading-relaxed text-lg ${theme === 'dark' ? 'text-white/60' : 'text-emerald-950/70'}`}>
                Born in Ulihatu, "Dharti Aba" visualized a sovereign tribal kingdom. His legacy led to the protection of tribal lands even today.
              </p>
            </div>
            <div className={`order-1 md:order-2 aspect-[4/5] rounded-[4rem] overflow-hidden p-6 transition-transform hover:rotate-2 ${theme === 'dark' ? 'bg-white/5' : 'bg-emerald-950/5'}`}>
               <img src="https://images.unsplash.com/photo-1596464716127-f2a82984de30?auto=format&fit=crop&q=80&w=800" className="w-full h-full object-cover rounded-[3rem] grayscale opacity-80" alt="History" />
            </div>
          </section>

          <section className="grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
            <div className={`aspect-[4/5] rounded-[4rem] overflow-hidden p-6 transition-transform hover:-rotate-2 ${theme === 'dark' ? 'bg-white/5' : 'bg-emerald-950/5'}`}>
               <img src="https://images.unsplash.com/photo-1505672678657-cc7037095e60?auto=format&fit=crop&q=80&w=800" className="w-full h-full object-cover rounded-[3rem] grayscale opacity-80" alt="Art" />
            </div>
            <div>
              <span className="text-emerald-600 font-black text-xs uppercase tracking-widest block mb-4">Primitive Arts</span>
              <h3 className={`serif text-5xl mb-8 leading-tight ${theme === 'dark' ? 'text-white' : 'text-emerald-950'}`}>Sohrai, Khovar & Paitkar</h3>
              <p className={`leading-relaxed mb-6 text-lg ${theme === 'dark' ? 'text-white/60' : 'text-emerald-950/70'}`}>
                Dating back to the Mesolithic age, Jharkhand's rock art heritage is mirrored in modern Sohrai paintings. These murals use natural pigments found in the soil.
              </p>
              <p className={`leading-relaxed text-lg ${theme === 'dark' ? 'text-white/60' : 'text-emerald-950/70'}`}>
                Khovar art, literal "Cave Room", is painted for marriages, while Paitkar (scroll painting) is one of the oldest storytelling mediums in India.
              </p>
            </div>
          </section>

          <section className={`p-16 md:p-32 rounded-[5rem] text-center shadow-2xl relative overflow-hidden ${theme === 'dark' ? 'bg-[#1a1a1a]' : 'bg-white border border-emerald-900/5'}`}>
            <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-600/10 blur-[100px] rounded-full" />
            <div className="relative z-10">
              <h3 className={`serif text-6xl md:text-8xl mb-12 ${theme === 'dark' ? 'text-white' : 'text-emerald-950'}`}>The Spirit of <span className="italic text-emerald-600">Johar</span></h3>
              <p className={`text-2xl md:text-3xl font-light leading-relaxed max-w-4xl mx-auto italic ${theme === 'dark' ? 'text-white/50' : 'text-emerald-950/60'}`}>
                "Johar is not just a word. It is the vibration of the forest greeting the spirit within you. It acknowledges the oneness of man and nature."
              </p>
              <button className="mt-16 px-12 py-5 bg-emerald-700 text-white font-bold uppercase tracking-widest rounded-full hover:bg-emerald-600 transition-all shadow-lg">
                Explore The History
              </button>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default CultureHistoryView;
