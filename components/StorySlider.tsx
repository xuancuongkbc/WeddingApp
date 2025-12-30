
import React, { useState, useEffect } from 'react';

interface StorySliderProps {
  images: string[];
  interval?: number;
  className?: string;
  delay?: number;
  variant?: 'square' | 'circle';
}

const StorySlider: React.FC<StorySliderProps> = ({ 
  images, 
  interval = 4000, 
  className = "", 
  delay = 0,
  variant = 'square'
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const startTimeout = setTimeout(() => {
      const timer = setInterval(() => {
        setCurrentIndex((prev) => (prev + 1) % images.length);
      }, interval);
      return () => clearInterval(timer);
    }, delay);

    return () => clearTimeout(startTimeout);
  }, [images.length, interval, delay]);

  const borderRadiusClass = variant === 'circle' ? 'rounded-full' : 'rounded-3xl';

  return (
    <div className={`relative aspect-square w-full ${className}`}>
      {/* Decorative Backgrounds */}
      <div className={`absolute inset-0 -m-4 border-2 border-rose-100 rotate-3 ${borderRadiusClass} -z-10 opacity-60`}></div>
      <div className={`absolute inset-0 -m-2 border border-stone-200 -rotate-2 ${borderRadiusClass} -z-10 opacity-40`}></div>
      
      {/* Images with Fade Transition */}
      <div className={`relative w-full h-full ${borderRadiusClass} overflow-hidden shadow-2xl bg-stone-200 border-8 border-white`}>
        {images.map((img, index) => (
          <img
            key={img}
            src={img}
            alt={`Story image ${index + 1}`}
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ease-in-out ${
              index === currentIndex ? 'opacity-100 scale-100' : 'opacity-0 scale-110'
            }`}
          />
        ))}
      </div>
      
      {/* Corner Accent */}
      <div className={`absolute ${variant === 'circle' ? 'bottom-8 right-8' : '-bottom-2 -right-2'} w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center z-20`}>
        <div className="w-5 h-5 text-rose-500 fill-rose-500">
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
          </svg>
        </div>
      </div>
    </div>
  );
};

export default StorySlider;
