
import React, { useState, useRef } from 'react';
import { Disc, Pause, Play } from 'lucide-react';
import { WEDDING_DATA } from '../config';

const MusicPlayer: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play().catch(err => console.log("Audio play blocked by browser", err));
      }
      setIsPlaying(!isPlaying);
    }
  };

  return (
    <div className="flex flex-col items-center mt-4">
      <audio 
        ref={audioRef} 
        src={WEDDING_DATA.media.audioUrl} 
        loop 
      />
      
      <button 
        onClick={togglePlay}
        className="relative group focus:outline-none"
        aria-label={isPlaying ? "Tạm dừng nhạc" : "Phát nhạc"}
      >
        <div className={`relative w-16 h-16 bg-stone-900 rounded-full flex items-center justify-center shadow-xl border-4 border-stone-800 transition-all duration-500 ${isPlaying ? 'animate-[spin_4s_linear_infinite]' : 'rotate-0'}`}>
          <div className="absolute inset-2 border border-white/10 rounded-full"></div>
          <div className="absolute inset-4 border border-white/5 rounded-full"></div>
          <div className="w-6 h-6 bg-rose-500 rounded-full flex items-center justify-center border-2 border-stone-900">
            <div className="w-1 h-1 bg-stone-900 rounded-full"></div>
          </div>
          <Disc className="absolute text-white/20 w-8 h-8" />
        </div>
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/20 rounded-full">
          {isPlaying ? <Pause className="text-white" size={20} /> : <Play className="text-white" size={20} />}
        </div>
      </button>

      <p className="mt-3 text-[9px] uppercase tracking-[0.2em] text-stone-400 font-bold">
        {isPlaying ? "Đang phát nhạc" : "Nhấn để nghe nhạc"}
      </p>

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}} />
    </div>
  );
};

export default MusicPlayer;
