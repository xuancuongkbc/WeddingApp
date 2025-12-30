
import React from 'react';
import Countdown from './Countdown';
import { WEDDING_DATA } from '../config';

const Hero: React.FC = () => {
  return (
    <section className="relative min-h-[85vh] md:min-h-[90vh] w-full flex flex-col items-center pt-6 md:pt-10 pb-4 overflow-hidden bg-stone-50">
      {/* Animated Flowing Lines Background */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-30">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#fda4af" stopOpacity="0" />
              <stop offset="50%" stopColor="#fda4af" stopOpacity="1" />
              <stop offset="100%" stopColor="#fda4af" stopOpacity="0" />
            </linearGradient>
          </defs>
          <line x1="15%" y1="0" x2="15%" y2="100%" stroke="url(#lineGradient)" strokeWidth="1" className="animate-flow-v-1" />
          <line x1="35%" y1="0" x2="35%" y2="100%" stroke="url(#lineGradient)" strokeWidth="1" className="animate-flow-v-2" />
          <line x1="65%" y1="0" x2="65%" y2="100%" stroke="url(#lineGradient)" strokeWidth="1" className="animate-flow-v-3" />
          <line x1="85%" y1="0" x2="85%" y2="100%" stroke="url(#lineGradient)" strokeWidth="1" className="animate-flow-v-1" />
          <line x1="0" y1="20%" x2="100%" y2="20%" stroke="url(#lineGradient)" strokeWidth="1" className="animate-flow-h-1" />
          <line x1="0" y1="50%" x2="100%" y2="50%" stroke="url(#lineGradient)" strokeWidth="1" className="animate-flow-h-2" />
          <line x1="0" y1="80%" x2="100%" y2="80%" stroke="url(#lineGradient)" strokeWidth="1" className="animate-flow-h-3" />
        </svg>
      </div>

      <div className="relative z-10 text-center px-4 flex flex-col items-center w-full max-w-4xl">
        <p className="uppercase tracking-[0.4em] text-[8px] font-bold text-stone-400 mb-3 animate-pulse">Save our date</p>
        
        <div className="relative mb-6 group">
          <div className="absolute inset-0 -m-8 md:-m-12 border border-rose-200/50 rotate-[6deg] rounded-[3rem] transition-all duration-1000 group-hover:rotate-[10deg] group-hover:scale-105"></div>
          <div className="absolute inset-0 -m-4 md:-m-6 border border-stone-300/40 rotate-[-6deg] rounded-[3rem] transition-all duration-1000 group-hover:rotate-[-2deg] group-hover:scale-102"></div>
          
          <div className="relative w-[340px] h-[340px] md:w-[640px] md:h-[640px] rounded-full overflow-hidden border-[10px] border-white shadow-[0_25px_60px_rgba(0,0,0,0.1)] transition-transform duration-700 group-hover:scale-[1.01] z-10">
            <img 
              src={WEDDING_DATA.media.heroImage} 
              alt={`${WEDDING_DATA.names.groom} & ${WEDDING_DATA.names.bride}`} 
              className="w-full h-full object-cover"
            />
          </div>
          
          <div className="absolute bottom-2 right-2 md:bottom-8 md:right-8 bg-white p-5 rounded-3xl shadow-2xl z-20 transform rotate-12 group-hover:rotate-0 transition-transform border border-rose-50">
            <div className="text-rose-500 fill-rose-500">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
              </svg>
            </div>
          </div>
        </div>

        <h1 className="font-serif-elegant text-5xl md:text-7xl text-stone-800 leading-tight">
          {WEDDING_DATA.names.groom} <span className="text-rose-400">&</span> {WEDDING_DATA.names.bride}
        </h1>
        
        <div className="w-12 h-px bg-gradient-to-r from-transparent via-rose-200 to-transparent my-2"></div>
        
        <div className="flex flex-col items-center">
          <p className="text-xl md:text-2xl font-bold tracking-[0.2em] text-stone-700">{WEDDING_DATA.event.displayDate}</p>
          <p className="text-[9px] md:text-[10px] font-black tracking-[0.4em] text-stone-400 uppercase mb-2">
            {WEDDING_DATA.event.location}
          </p>
          
          <div className="scale-90 md:scale-100">
            <Countdown targetDate={`${WEDDING_DATA.event.date}T${WEDDING_DATA.event.time}`} />
          </div>
        </div>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes flowV {
          0% { transform: translateY(-100%); opacity: 0; }
          50% { opacity: 0.5; }
          100% { transform: translateY(100%); opacity: 0; }
        }
        @keyframes flowH {
          0% { transform: translateX(-100%); opacity: 0; }
          50% { opacity: 0.5; }
          100% { transform: translateX(100%); opacity: 0; }
        }
        .animate-flow-v-1 { animation: flowV 8s linear infinite; }
        .animate-flow-v-2 { animation: flowV 12s linear infinite 2s; }
        .animate-flow-v-3 { animation: flowV 10s linear infinite 4s; }
        .animate-flow-h-1 { animation: flowH 15s linear infinite; }
        .animate-flow-h-2 { animation: flowH 18s linear infinite 3s; }
        .animate-flow-h-3 { animation: flowH 12s linear infinite 6s; }
      `}} />
    </section>
  );
};

export default Hero;
