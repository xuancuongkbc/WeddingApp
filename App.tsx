
import React, { useState } from 'react';
import Hero from './components/Hero';
import Timeline from './components/Timeline';
import WishBoard from './components/WishBoard';
import StorySlider from './components/StorySlider';
import PhotoAlbum from './components/PhotoAlbum';
import WeddingAssistant from './components/WeddingAssistant';
import { WeddingWish } from './types';
import { WEDDING_DATA } from './config';
import { Heart, MapPin, Info, MessageSquareHeart, Images, Sparkles, X } from 'lucide-react';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'home' | 'info' | 'album' | 'wishes'>('home');
  const [isAssistantOpen, setIsAssistantOpen] = useState(false);
  const [wishes, setWishes] = useState<WeddingWish[]>([
    {
      id: '1',
      name: 'Gia đình chú rể',
      message: 'Chúc hai con trăm năm hạnh phúc, đầu bạc răng long!',
      timestamp: Date.now() - 86400000,
      avatarColor: 'bg-rose-200'
    },
    {
      id: '2',
      name: 'Bạn thân cô dâu',
      message: `Mãi xinh đẹp và hạnh phúc như ngày hôm nay nhé ${WEDDING_DATA.names.shortBride} ơi!`,
      timestamp: Date.now() - 43200000,
      avatarColor: 'bg-emerald-200'
    }
  ]);

  const handleAddWish = (newWish: WeddingWish) => {
    setWishes(prev => [newWish, ...prev]);
  };

  return (
    <div className="min-h-screen bg-stone-50 pb-24 relative">
      {/* Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white/95 backdrop-blur-md border-t border-stone-200 z-40 px-4 py-4 flex justify-around items-center md:top-0 md:bottom-auto md:border-b md:border-t-0 shadow-sm">
        <button 
          onClick={() => setActiveTab('home')}
          className={`flex flex-col items-center space-y-1 transition-colors ${activeTab === 'home' ? 'text-rose-500' : 'text-stone-400'}`}
        >
          <Heart size={20} fill={activeTab === 'home' ? 'currentColor' : 'none'} />
          <span className="text-[9px] font-bold uppercase tracking-widest">Trang chủ</span>
        </button>
        <button 
          onClick={() => setActiveTab('info')}
          className={`flex flex-col items-center space-y-1 transition-colors ${activeTab === 'info' ? 'text-rose-500' : 'text-stone-400'}`}
        >
          <Info size={20} />
          <span className="text-[9px] font-bold uppercase tracking-widest">Thông tin</span>
        </button>
        <button 
          onClick={() => setActiveTab('album')}
          className={`flex flex-col items-center space-y-1 transition-colors ${activeTab === 'album' ? 'text-rose-500' : 'text-stone-400'}`}
        >
          <Images size={20} fill={activeTab === 'album' ? 'currentColor' : 'none'} />
          <span className="text-[9px] font-bold uppercase tracking-widest">Album</span>
        </button>
        <button 
          onClick={() => setActiveTab('wishes')}
          className={`flex flex-col items-center space-y-1 transition-colors ${activeTab === 'wishes' ? 'text-rose-500' : 'text-stone-400'}`}
        >
          <MessageSquareHeart size={20} fill={activeTab === 'wishes' ? 'currentColor' : 'none'} />
          <span className="text-[9px] font-bold uppercase tracking-widest">Lời chúc</span>
        </button>
      </nav>

      {/* Floating AI Assistant Button */}
      <div className="fixed bottom-24 right-6 z-50 md:bottom-10">
        <button 
          onClick={() => setIsAssistantOpen(!isAssistantOpen)}
          className={`w-14 h-14 rounded-full flex items-center justify-center shadow-2xl transition-all duration-500 active:scale-90 ${isAssistantOpen ? 'bg-stone-800 text-white' : 'bg-rose-500 text-white'}`}
        >
          {isAssistantOpen ? <X size={24} /> : <Sparkles size={24} className="animate-pulse" />}
        </button>
        
        {isAssistantOpen && (
          <div className="absolute bottom-20 right-0 w-[320px] h-[500px] md:w-[380px] shadow-2xl animate-assistant-in">
            <WeddingAssistant />
          </div>
        )}
      </div>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto md:pt-20">
        {activeTab === 'home' && (
          <div className="animate-fade-in">
            <Hero />
            
            <section className="px-6 py-16 md:py-24 overflow-hidden">
              <div className="text-center mb-16 md:mb-28">
                <h2 className="font-serif-elegant text-6xl md:text-8xl text-rose-800 mb-8">{WEDDING_DATA.story.title}</h2>
                <div className="w-24 h-1 bg-rose-200 mx-auto mb-10 rounded-full"></div>
                <p className="text-stone-600 leading-relaxed max-w-4xl mx-auto italic text-lg md:text-xl px-4 whitespace-pre-line text-center">
                  {WEDDING_DATA.story.intro}
                </p>
              </div>
              
              <div className="space-y-32 md:space-y-48">
                {WEDDING_DATA.story.parts.map((part, idx) => (
                  <div 
                    key={idx} 
                    className={`flex flex-col ${idx % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} items-center gap-12 md:gap-24`}
                  >
                    <div className="w-full md:w-1/2 relative">
                      <StorySlider 
                        images={part.images} 
                        interval={5000 + (idx * 1000)} 
                        delay={idx * 500} 
                        variant="square" 
                        className="z-10"
                      />
                      <div className={`absolute -inset-6 border border-rose-100 rounded-[2rem] -z-10 ${idx % 2 === 0 ? 'rotate-3' : '-rotate-3'}`}></div>
                    </div>
                    
                    <div className={`w-full md:w-1/2 flex flex-col ${idx % 2 === 0 ? 'md:items-start' : 'md:items-end'} text-center md:text-left`}>
                      <span className="text-rose-300 font-serif-elegant text-4xl mb-4 italic opacity-60">Chương {idx + 1}</span>
                      <h3 className="font-serif-elegant text-4xl md:text-6xl text-stone-800 mb-8 tracking-wide">
                        {part.title}
                      </h3>
                      <div className={`w-16 h-px bg-stone-300 mb-8 ${idx % 2 === 0 ? '' : 'md:ml-auto'}`}></div>
                      <p className={`text-stone-500 leading-loose text-base md:text-lg font-light whitespace-pre-line ${idx % 2 === 0 ? '' : 'md:text-right'}`}>
                        {part.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="mt-40 flex justify-center">
                <div className="flex flex-col items-center">
                  <div className="w-px h-32 bg-gradient-to-b from-rose-200 to-transparent rounded-full"></div>
                  <Heart size={32} className="text-rose-200 mt-6 fill-rose-200 animate-pulse" />
                </div>
              </div>
            </section>
          </div>
        )}

        <div className="max-w-4xl mx-auto">
          {activeTab === 'info' && (
            <div className="p-6 space-y-12 animate-fade-in">
              <div className="text-center mt-4">
                <h2 className="font-serif-elegant text-5xl text-rose-800">Thông tin tiệc cưới</h2>
                <div className="w-12 h-1 bg-rose-200 mx-auto mt-4 rounded-full"></div>
              </div>
              <div className="bg-white p-10 rounded-[3rem] shadow-sm border border-stone-100 flex flex-col items-center text-center">
                <div className="w-16 h-16 bg-rose-50 rounded-full flex items-center justify-center mb-6">
                  <MapPin className="text-rose-500" size={32} />
                </div>
                <h3 className="text-2xl font-bold mb-3 text-stone-800 tracking-tight">Địa điểm tổ chức</h3>
                <p className="text-stone-600 mb-8 text-lg">{WEDDING_DATA.event.location}<br />{WEDDING_DATA.event.address}</p>
                <a 
                  href={WEDDING_DATA.event.mapUrl} 
                  target="_blank" 
                  rel="noreferrer"
                  className="bg-stone-900 text-white px-10 py-4 rounded-2xl font-bold hover:bg-stone-800 transition-all shadow-lg hover:shadow-stone-200 active:scale-95"
                >
                  Xem đường đi
                </a>
              </div>
              <Timeline />
            </div>
          )}

          {activeTab === 'album' && (
            <div className="p-6 animate-fade-in">
              <PhotoAlbum />
            </div>
          )}

          {activeTab === 'wishes' && (
            <div className="p-6 animate-fade-in">
              <WishBoard wishes={wishes} onAddWish={handleAddWish} />
            </div>
          )}
        </div>
      </main>

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes assistant-in {
          from { opacity: 0; transform: scale(0.9) translateY(20px); }
          to { opacity: 1; transform: scale(1) translateY(0); }
        }
        .animate-fade-in {
          animation: fade-in 1s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .animate-assistant-in {
          animation: assistant-in 0.4s cubic-bezier(0.16, 1, 0.3, 1);
          transform-origin: bottom right;
        }
      `}} />
    </div>
  );
};

export default App;
