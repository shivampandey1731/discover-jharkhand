
import React, { useState, useRef, useEffect } from 'react';
import { getGeminiResponse } from '../services/geminiService';
import { ChatMessage, Theme } from '../types';

interface AIProps {
  theme: Theme;
}

const AIConcierge: React.FC<AIProps> = ({ theme }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'model', text: 'Johar! I am Aranya. Ask me anything about the hidden gems of Jharkhand.' }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleSend = async (customInput?: string) => {
    const textToSend = customInput || input;
    if (!textToSend.trim()) return;

    const userMsg: ChatMessage = { role: 'user', text: textToSend };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    try {
      const response = await getGeminiResponse(textToSend);
      setIsTyping(false);
      setMessages(prev => [...prev, { role: 'model', text: response || 'The forest spirits are quiet. Try again.' }]);
    } catch (err) {
      setIsTyping(false);
      setMessages(prev => [...prev, { role: 'model', text: 'Connection failed. Please check your network.' }]);
    }
  };

  return (
    <section id="ai-guide" className={`py-32 ${theme === 'dark' ? 'bg-[#0a0a0a]' : 'bg-[#fcfbf7]'}`}>
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
        <div>
          <h2 className="text-emerald-600 uppercase tracking-widest text-sm mb-6 font-black">AI Spirit Guide</h2>
          <h3 className={`serif text-6xl md:text-7xl font-medium mb-10 leading-tight ${theme === 'dark' ? 'text-white' : 'text-emerald-950'}`}>Meet <span className="italic text-gradient">Aranya</span>.</h3>
          <p className={`text-xl mb-12 leading-relaxed font-light ${theme === 'dark' ? 'text-white/50' : 'text-emerald-950/70'}`}>
            Built on the Artifical intelligence, Aranya acts as your personal cultural attaché. Ask for itineraries, historical facts, or local dining secrets.
          </p>
          
          <div className="flex flex-wrap gap-4">
             {['Waterfalls near Ranchi?', 'History of Birsa Munda?', 'Traditional Oraon food?'].map((q) => (
               <button 
                key={q}
                onClick={() => handleSend(q)}
                className={`px-6 py-3 rounded-full border text-[10px] font-black uppercase tracking-widest transition-all ${
                  theme === 'dark' 
                  ? 'border-white/10 text-white/60 hover:border-emerald-600 hover:text-emerald-500' 
                  : 'border-emerald-950/10 text-emerald-950/60 hover:border-emerald-700 hover:text-emerald-700'
                }`}
               >
                 {q}
               </button>
             ))}
          </div>
        </div>

        <div className={`rounded-[3rem] overflow-hidden border h-[650px] flex flex-col shadow-2xl transition-colors duration-500 ${theme === 'dark' ? 'bg-[#121212] border-white/10' : 'bg-white border-emerald-950/10'}`}>
          <div className={`p-8 border-b flex items-center justify-between ${theme === 'dark' ? 'border-white/5 bg-white/5' : 'border-emerald-950/5 bg-emerald-950/5'}`}>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-emerald-700 flex items-center justify-center text-white font-black shadow-lg">
                A
              </div>
              <div>
                <p className={`font-black text-sm uppercase tracking-widest ${theme === 'dark' ? 'text-white' : 'text-emerald-950'}`}>Aranya AI</p>
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                  <span className={`text-[10px] uppercase tracking-widest font-black ${theme === 'dark' ? 'text-white/30' : 'text-emerald-950/40'}`}>Awake</span>
                </div>
              </div>
            </div>
          </div>

          <div ref={scrollRef} className="flex-1 overflow-y-auto p-8 space-y-8 scroll-smooth no-scrollbar">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] px-8 py-5 rounded-[2rem] text-sm leading-relaxed shadow-md ${
                  m.role === 'user' 
                    ? 'bg-emerald-700 text-white font-medium rounded-tr-none' 
                    : theme === 'dark' 
                      ? 'bg-white/5 text-white/80 border border-white/5 rounded-tl-none' 
                      : 'bg-emerald-950/5 text-emerald-950 border border-emerald-950/10 rounded-tl-none'
                }`}>
                  {m.text}
                </div>
              </div>
            ))}
            {isTyping && (
              <div className="flex justify-start">
                <div className={`px-8 py-5 rounded-[2rem] rounded-tl-none flex gap-1.5 ${theme === 'dark' ? 'bg-white/5' : 'bg-emerald-950/5'}`}>
                  <span className="w-2 h-2 rounded-full bg-emerald-600 animate-bounce"></span>
                  <span className="w-2 h-2 rounded-full bg-emerald-600 animate-bounce delay-100"></span>
                  <span className="w-2 h-2 rounded-full bg-emerald-600 animate-bounce delay-200"></span>
                </div>
              </div>
            )}
          </div>

          <div className={`p-6 border-t ${theme === 'dark' ? 'bg-white/5 border-white/5' : 'bg-emerald-950/5 border-emerald-950/10'}`}>
            <div className="relative">
              <input 
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                type="text" 
                placeholder="Ask Aranya about the forests..."
                className={`w-full rounded-2xl px-8 py-5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600/50 transition-all pr-16 ${
                  theme === 'dark' ? 'bg-black/40 border-white/10 text-white placeholder:text-white/20' : 'bg-white border-emerald-950/10 text-emerald-950 placeholder:text-emerald-950/30'
                }`}
              />
              <button 
                onClick={() => handleSend()}
                className="absolute right-3 top-3 w-12 h-12 bg-emerald-700 rounded-xl flex items-center justify-center text-white hover:bg-emerald-600 hover:scale-105 active:scale-95 transition-all shadow-lg"
              >
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" /></svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AIConcierge;
