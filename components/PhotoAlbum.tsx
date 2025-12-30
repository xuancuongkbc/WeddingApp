
import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Camera, X, Maximize2 } from 'lucide-react';
import { ASSETS } from '../config';

const PhotoAlbum: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [isZoomed, setIsZoomed] = useState(false);

  const images = ASSETS.album;

  // Handle keyboard navigation for accessibility
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isZoomed) return;
      if (e.key === 'ArrowRight') handleNext();
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === 'Escape') setIsZoomed(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isZoomed, currentIndex]);

  const handleNext = () => {
    if (isTransitioning || images.length === 0) return;
    setIsTransitioning(true);
    setTimeout(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
      setIsTransitioning(false);
    }, 400);
  };

  const handlePrev = () => {
    if (isTransitioning || images.length === 0) return;
    setIsTransitioning(true);
    setTimeout(() => {
      setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
      setIsTransitioning(false);
    }, 400);
  };

  if (images.length === 0) return null;

  return (
    <div className="space-y-10 pb-20 px-2 md:px-0">
      <div className="text-center">
        <h2 className="font-serif-elegant text-6xl text-rose-800">Album Kỷ Niệm</h2>
        <div className="w-24 h-1 bg-rose-200 mx-auto mt-4 rounded-full"></div>
      </div>

      <div className="relative max-w-4xl mx-auto w-full group px-2 md:px-4">
        {/* Main Image Container */}
        <div 
          onClick={() => setIsZoomed(true)}
          className="relative aspect-square w-full bg-stone-100 rounded-[3rem] md:rounded-[4rem] overflow-hidden shadow-[0_35px_60px_-15px_rgba(0,0,0,0.3)] border-[12px] md:border-[16px] border-white cursor-zoom-in group/container"
        >
          <div className={`w-full h-full transition-all duration-700 ease-in-out ${isTransitioning ? 'opacity-30 scale-95 blur-md' : 'opacity-100 scale-100 blur-0'}`}>
            <img 
              src={images[currentIndex].url} 
              alt={`Ảnh cưới ${currentIndex + 1}`}
              className="w-full h-full object-cover transition-transform duration-700 group-hover/container:scale-110"
            />
          </div>
          
          {/* Zoom Overlay Hint */}
          <div className="absolute inset-0 bg-black/20 opacity-0 group-hover/container:opacity-100 transition-opacity flex items-center justify-center">
            <div className="bg-white/20 backdrop-blur-md p-4 rounded-full text-white border border-white/30">
              <Maximize2 size={32} />
            </div>
          </div>
        </div>

        {/* Navigation Control Bar Below Image */}
        <div className="mt-10 flex flex-col items-center space-y-10">
          
          {/* Navigation Controls Row */}
          <div className="flex items-center justify-between w-full max-w-lg px-4">
            <button 
              onClick={handlePrev}
              className="w-12 h-12 flex items-center justify-center rounded-full bg-white border border-rose-100 text-rose-400 shadow-sm hover:bg-rose-500 hover:text-white transition-all active:scale-90"
              aria-label="Ảnh trước"
            >
              <ChevronLeft size={24} />
            </button>

            {/* Dot Indicators */}
            <div className="flex justify-center flex-wrap gap-1.5 max-w-[200px] md:max-w-md mx-4">
              {images.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    if (idx === currentIndex) return;
                    setIsTransitioning(true);
                    setTimeout(() => {
                      setCurrentIndex(idx);
                      setIsTransitioning(false);
                    }, 300);
                  }}
                  className={`h-1.5 transition-all duration-500 rounded-full ${idx === currentIndex ? 'w-6 bg-rose-500' : 'w-1.5 bg-stone-200 hover:bg-rose-200'}`}
                  title={`Ảnh ${idx + 1}`}
                />
              ))}
            </div>

            <button 
              onClick={handleNext}
              className="w-12 h-12 flex items-center justify-center rounded-full bg-white border border-rose-100 text-rose-400 shadow-sm hover:bg-rose-500 hover:text-white transition-all active:scale-90"
              aria-label="Ảnh sau"
            >
              <ChevronRight size={24} />
            </button>
          </div>

          {/* Camera Info Footer */}
          <div className="flex flex-col items-center">
            <div className="w-14 h-14 bg-white shadow-md rounded-full flex items-center justify-center text-rose-400 mb-3 border border-rose-50">
              <Camera size={24} />
            </div>
            <p className="text-stone-500 italic text-lg font-medium">
              {images.length} khoảnh khắc - Một tình yêu vĩnh cửu
            </p>
            <p className="text-stone-300 text-[10px] uppercase tracking-[0.3em] font-bold mt-1">
              Captured with love
            </p>
          </div>
        </div>
      </div>

      <div className="bg-white p-10 md:p-12 rounded-[3.5rem] text-center max-w-2xl mx-auto shadow-xl border border-rose-50 transform hover:-translate-y-1 transition-transform duration-500">
        <p className="font-serif-elegant text-3xl text-rose-700 mb-4">"Nơi nào có tình yêu, nơi đó có điều kỳ diệu."</p>
        <div className="w-8 h-px bg-rose-100 mx-auto mb-4"></div>
        <p className="text-stone-400 text-[10px] tracking-[0.4em] uppercase font-bold">Forever & Always</p>
      </div>

      {/* Lightbox Modal (Full-screen zoom) */}
      {isZoomed && (
        <div className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-black overflow-hidden animate-in fade-in duration-300">
          
          {/* Dynamic Blurred Background Layer */}
          <div className="absolute inset-0 z-0">
            <img 
              src={images[currentIndex].url} 
              alt="Background blur"
              className={`w-full h-full object-cover scale-110 blur-[60px] opacity-40 transition-all duration-700 ease-in-out ${isTransitioning ? 'scale-125 brightness-50' : 'scale-110 brightness-100'}`}
            />
            {/* Subtle dark overlay for better contrast */}
            <div className="absolute inset-0 bg-black/40"></div>
          </div>

          {/* Close Button */}
          <button 
            onClick={() => setIsZoomed(false)}
            className="absolute top-6 right-6 text-white/70 hover:text-white transition-colors p-3 z-[110] bg-white/10 hover:bg-white/20 rounded-full backdrop-blur-md"
          >
            <X size={32} strokeWidth={2} />
          </button>

          {/* Lightbox Controls */}
          <button 
            onClick={(e) => { e.stopPropagation(); handlePrev(); }}
            className="absolute left-4 top-1/2 -translate-y-1/2 w-14 h-14 md:w-20 md:h-20 flex items-center justify-center text-white/50 hover:text-white hover:bg-white/10 rounded-full transition-all z-[110]"
          >
            <ChevronLeft className="w-10 h-10 md:w-16 md:h-16" strokeWidth={1} />
          </button>

          <button 
            onClick={(e) => { e.stopPropagation(); handleNext(); }}
            className="absolute right-4 top-1/2 -translate-y-1/2 w-14 h-14 md:w-20 md:h-20 flex items-center justify-center text-white/50 hover:text-white hover:bg-white/10 rounded-full transition-all z-[110]"
          >
            <ChevronRight className="w-10 h-10 md:w-16 md:h-16" strokeWidth={1} />
          </button>

          {/* Image Content Container */}
          <div 
            className="relative z-10 w-full h-full flex flex-col items-center justify-center p-4 md:p-12 pointer-events-none"
            onClick={(e) => e.stopPropagation()}
          >
            {/* The Main Image */}
            <div className="relative max-w-full max-h-[75vh] md:max-h-[85vh] flex items-center justify-center pointer-events-auto">
              <img 
                src={images[currentIndex].url} 
                alt={`Ảnh cưới phóng to ${currentIndex + 1}`}
                className={`max-w-full max-h-full object-contain rounded-lg shadow-[0_0_100px_rgba(0,0,0,0.5)] transition-all duration-500 ease-out ${isTransitioning ? 'opacity-0 scale-90 blur-sm' : 'opacity-100 scale-100 blur-0'}`}
              />
            </div>
            
            {/* Counter in Lightbox (Caption removed) */}
            <div className={`mt-8 text-center pointer-events-auto transition-all duration-500 ${isTransitioning ? 'opacity-0 translate-y-4' : 'opacity-100 translate-y-0'}`}>
              <p className="text-white/60 text-sm md:text-base tracking-[0.5em] font-black uppercase drop-shadow-lg">
                {currentIndex + 1} / {images.length}
              </p>
            </div>
          </div>

          {/* Background area click to close */}
          <div 
            className="absolute inset-0 z-[5]" 
            onClick={() => setIsZoomed(false)}
          ></div>
        </div>
      )}

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        .animate-in {
          animation: fade-in 0.4s ease-out forwards;
        }
      `}} />
    </div>
  );
};

export default PhotoAlbum;
