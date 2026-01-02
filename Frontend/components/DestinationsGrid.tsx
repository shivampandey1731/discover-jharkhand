import React, { useState } from 'react';
import { DESTINATIONS } from '../constants';
import { Destination, Theme } from '../types';

interface GridProps {
  theme: Theme;
}

const DestinationsGrid: React.FC<GridProps> = ({ theme }) => {
  const [selectedDest, setSelectedDest] = useState<Destination | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = (dest: Destination) => {
    setSelectedDest(dest);
    setTimeout(() => setIsModalOpen(true), 10);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setTimeout(() => setSelectedDest(null), 300);
  };

  return (
    <section id="destinations" className={`py-24 px-6 md:px-12 ${theme === 'dark' ? 'bg-[#0a0a0a]' : 'bg-[#fcfbf7]'}`}>
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-8">
          <div className="max-w-xl">
            <h2 className="text-emerald-600 uppercase tracking-widest text-sm mb-4 font-black">The Great Vistas</h2>
            <h3 className={`serif text-5xl md:text-7xl font-medium leading-tight ${theme === 'dark' ? 'text-white' : 'text-emerald-950'}`}>Emerald Landscapes Waiting for <span className="italic">You</span>.</h3>
          </div>
          <p className={`text-lg max-w-sm ${theme === 'dark' ? 'text-white/40' : 'text-emerald-900/50'}`}>
            Explore the ancient Pat geography, from roaring falls to spiritual heights that define the soul of Chotanagpur.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 auto-rows-[400px]">
          {DESTINATIONS.map((dest, idx) => (
            <div 
              key={dest.id}
              onClick={() => openModal(dest)}
              className={`group relative overflow-hidden rounded-3xl cursor-pointer shadow-2xl transition-all hover:ring-4 ring-emerald-600/20 ${
                idx === 0 ? 'md:col-span-8' : idx === 1 ? 'md:col-span-4' : idx === 2 ? 'md:col-span-4' : idx === 3 ? 'md:col-span-8' : 'md:col-span-6'
              }`}
            >
              <img 
                src={dest.image} 
                alt={dest.name} 
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-emerald-950/95 via-emerald-950/30 to-transparent p-8 flex flex-col justify-end">
                <span className="text-xs uppercase tracking-[0.3em] text-emerald-400 font-bold mb-2">{dest.category}</span>
                <h4 className="serif text-3xl font-medium mb-2 text-white">{dest.name}</h4>
                <p className="text-white/70 text-sm max-w-md transform translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                  {dest.description}
                </p>
                <div className="mt-4 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <svg className="w-4 h-4 text-emerald-400" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"/></svg>
                    <span className="text-xs uppercase tracking-widest font-bold text-white/80">{dest.location}</span>
                  </div>
                  <span className="text-[10px] uppercase tracking-widest font-bold text-emerald-400 border border-emerald-400/50 px-2 py-1 rounded">Details</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Redesigned Modal */}
      {selectedDest && (
  <div className="fixed inset-0 z-[100] flex items-end md:items-center justify-center">
    
    {/* Backdrop */}
    <div
      onClick={closeModal}
      className={`absolute inset-0 bg-black/90 backdrop-blur-xl transition-opacity duration-300 ${
        isModalOpen ? 'opacity-100' : 'opacity-0'
      }`}
    />

    {/* Modal Container */}
    <div
      className={`relative w-full md:max-w-6xl h-[90vh] md:h-[85vh]
      bg-black text-white rounded-t-3xl md:rounded-3xl overflow-hidden
      transition-all duration-500 ease-out
      ${isModalOpen ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}
    >

      {/* Image Header */}
      <div className="relative h-[35vh] md:h-[45%] w-full">
        <img
          src={selectedDest.image}
          alt={selectedDest.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/70 to-transparent" />

        {/* Close Button */}
        <button
          onClick={closeModal}
          className="absolute top-4 right-4 md:top-6 md:right-6
          w-12 h-12 rounded-full bg-black/40 backdrop-blur
          flex items-center justify-center hover:bg-black/60 transition"
        >
          ✕
        </button>

        {/* Category */}
        <div className="absolute bottom-4 left-4 md:left-8
          px-4 py-2 rounded-full bg-emerald-600/20 backdrop-blur
          border border-emerald-400/30 text-xs uppercase tracking-widest text-emerald-300">
          {selectedDest.category}
        </div>
      </div>

      {/* Content */}
      <div className="h-[55vh] md:h-[55%] overflow-y-auto px-6 md:px-10 py-8">

        {/* Title */}
        <h1 className="serif text-4xl md:text-6xl font-bold mb-3">
          {selectedDest.name}
        </h1>

        {/* Location */}
        <p className="text-white/60 uppercase tracking-widest text-sm mb-6">
          {selectedDest.location}, Jharkhand
        </p>

        {/* Description */}
        <p className="text-white/80 text-base md:text-lg leading-relaxed max-w-3xl mb-10">
          {selectedDest.fullHistory}
        </p>

        {/* Info Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">

          <div className="rounded-xl bg-white/5 border border-white/10 p-5">
            <h4 className="text-xs uppercase tracking-widest text-emerald-400 mb-2">
              Location
            </h4>
            <p className="text-sm text-white/70">
              {selectedDest.location}, India
            </p>
          </div>

          <div className="rounded-xl bg-white/5 border border-white/10 p-5">
            <h4 className="text-xs uppercase tracking-widest text-emerald-400 mb-2">
              Best Time
            </h4>
            <p className="text-sm text-white/70">
              October – March
            </p>
          </div>

          <div className="rounded-xl bg-white/5 border border-white/10 p-5">
            <h4 className="text-xs uppercase tracking-widest text-emerald-400 mb-2">
              Accessibility
            </h4>
            <p className="text-sm text-white/70">
              Road Access Available
            </p>
          </div>

        </div>
      </div>
    </div>
  </div>
)}

    </section>
  );
};

export default DestinationsGrid;