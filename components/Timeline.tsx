
import React from 'react';
import { Clock, Wine, Music, Camera } from 'lucide-react';
import { WEDDING_DATA } from '../config';

const iconMap: Record<string, React.ElementType> = {
  clock: Clock,
  wine: Wine,
  music: Music,
  camera: Camera,
};

const Timeline: React.FC = () => {
  return (
    <div className="relative py-8">
      <div className="absolute left-1/2 top-0 bottom-0 w-px bg-stone-200 -translate-x-1/2"></div>
      <div className="space-y-12">
        {WEDDING_DATA.timeline.map((event, idx) => {
          const Icon = iconMap[event.icon] || Clock;
          const isLeft = idx % 2 === 0;
          return (
            <div key={idx} className={`relative flex items-center ${isLeft ? 'justify-start' : 'justify-end'}`}>
              <div className="absolute left-1/2 -translate-x-1/2 w-10 h-10 bg-white border-4 border-rose-50 rounded-full flex items-center justify-center z-10 shadow-sm">
                <Icon size={16} className="text-rose-500" />
              </div>
              <div className={`w-[42%] p-4 rounded-2xl bg-white shadow-sm border border-stone-100 ${isLeft ? 'mr-auto text-right' : 'ml-auto text-left'}`}>
                <span className="text-rose-500 font-bold text-sm block mb-1">{event.time}</span>
                <h4 className="font-bold text-stone-800">{event.title}</h4>
                <p className="text-stone-500 text-xs mt-1">{event.desc}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Timeline;
