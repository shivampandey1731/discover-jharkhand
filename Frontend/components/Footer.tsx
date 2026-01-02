import React from 'react';
import { Theme } from '../types';

interface FooterProps {
  theme: Theme;
}

const Footer: React.FC<FooterProps> = ({ theme }) => {
  return (
    <footer
      className={`py-20 px-6 border-t transition-colors duration-500 ${
        theme === 'dark'
          ? 'bg-[#050505] border-white/5'
          : 'bg-[#fcfbf7] border-emerald-950/5'
      }`}
    >
      <div className="max-w-7xl mx-auto">

        {/* Main Content */}
        <div className="text-center mb-16">
          <h3 className="serif text-4xl md:text-5xl font-medium mb-6 italic text-gradient">
            Discover Jharkhand
          </h3>
          <p
            className={`text-lg font-light leading-relaxed max-w-3xl mx-auto ${
              theme === 'dark'
                ? 'text-white/50'
                : 'text-emerald-950/60'
            }`}
          >
            A visionary AI-led initiative to uplift the "Land of Forests".
            Bridging the digital divide for artisans while offering world-class
            discovery for travelers.
          </p>
        </div>

        {/* Project Info */}
        <div
          className={`max-w-4xl mx-auto mb-16 p-8 rounded-2xl border ${
            theme === 'dark'
              ? 'bg-white/5 border-white/10'
              : 'bg-emerald-50/50 border-emerald-200/50'
          }`}
        >
          <div className="text-center mb-10">
            <h4 className="text-sm uppercase tracking-[0.2em] font-black text-emerald-600 mb-2">
              Academic Project
            </h4>
            <p
              className={`text-xl font-semibold ${
                theme === 'dark'
                  ? 'text-white/90'
                  : 'text-emerald-950'
              }`}
            >
              MCA Semester 1 - Division B
            </p>
          </div>

          {/* Mentor + Team Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

            {/* Mentor Card */}
            <div
              className={`p-4 rounded-lg border transition-all ${
                theme === 'dark'
                  ? 'bg-white/10 border-emerald-500/40 hover:border-emerald-500'
                  : 'bg-white border-emerald-400/50 hover:border-emerald-500'
              }`}
            >
              <p
                className={`font-semibold mb-1 ${
                  theme === 'dark'
                    ? 'text-white/95'
                    : 'text-emerald-950'
                }`}
              >
                Dr. Ruchi Gupta
              </p>
              <p
                className={`text-sm font-mono ${
                  theme === 'dark'
                    ? 'text-emerald-400'
                    : 'text-emerald-600'
                }`}
              >
                Project Mentor
              </p>
            </div>

            {/* Team Members */}
            {[
              { name: 'Shivam Anil Pandey', roll: 'C25080' },
              { name: 'Raghvendra Manoj Kumar Singh', roll: 'C25114' },
              { name: 'Harsh Sunil Kumar Singh', roll: 'C25113' },
              { name: 'Abhishek Anil Tiwari', roll: 'C25123' }
            ].map((member, index) => (
              <div
                key={index}
                className={`p-4 rounded-lg border transition-all ${
                  theme === 'dark'
                    ? 'bg-white/5 border-white/10 hover:border-emerald-500/50'
                    : 'bg-white border-emerald-200/50 hover:border-emerald-500/50'
                }`}
              >
                <p
                  className={`font-semibold mb-1 ${
                    theme === 'dark'
                      ? 'text-white/90'
                      : 'text-emerald-950'
                  }`}
                >
                  {member.name}
                </p>
                <p
                  className={`text-sm font-mono ${
                    theme === 'dark'
                      ? 'text-emerald-400'
                      : 'text-emerald-600'
                  }`}
                >
                  Roll No: {member.roll}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Bar */}
        <div
          className={`pt-8 border-t flex flex-col md:flex-row justify-between items-center gap-4 text-xs ${
            theme === 'dark'
              ? 'border-white/5 text-white/30'
              : 'border-emerald-950/10 text-emerald-950/40'
          }`}
        >
          <p className="uppercase tracking-wider font-semibold">
            © 2025 Discover Jharkhand - Mini Project
          </p>
          <p className="flex items-center gap-2">
            Built with <span className="text-red-500">❤️</span> for the Land of Forests
          </p>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
