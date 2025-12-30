
import React, { useState } from 'react';
import { WeddingWish } from '../types';
import { WEDDING_DATA } from '../config';
import { Send, MessageSquareHeart, User, Heart } from 'lucide-react';

interface WishBoardProps {
  wishes: WeddingWish[];
  onAddWish: (wish: WeddingWish) => void;
}

const AVATAR_COLORS = [
  'bg-rose-100 text-rose-600', 
  'bg-blue-100 text-blue-600', 
  'bg-emerald-100 text-emerald-600', 
  'bg-amber-100 text-amber-600', 
  'bg-purple-100 text-purple-600', 
  'bg-orange-100 text-orange-600'
];

const WishBoard: React.FC<WishBoardProps> = ({ wishes, onAddWish }) => {
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) return;

    setIsSubmitting(true);
    
    // Giả lập hiệu ứng gửi
    setTimeout(() => {
      const newWish: WeddingWish = {
        id: Math.random().toString(36).substr(2, 9),
        name: name.trim(),
        message: message.trim(),
        timestamp: Date.now(),
        avatarColor: AVATAR_COLORS[Math.floor(Math.random() * AVATAR_COLORS.length)]
      };

      onAddWish(newWish);
      setName('');
      setMessage('');
      setIsSubmitting(false);
    }, 600);
  };

  return (
    <div className="space-y-16 pb-20">
      {/* Form Gửi Lời Chúc */}
      <div className="bg-white rounded-[2.5rem] p-8 md:p-10 shadow-xl shadow-rose-100/50 border border-rose-50 max-w-lg mx-auto transform hover:-translate-y-1 transition-all duration-500">
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-rose-50 rounded-full flex items-center justify-center mx-auto mb-4">
            <MessageSquareHeart className="text-rose-500" size={30} />
          </div>
          <h2 className="font-serif-elegant text-4xl text-rose-800 mb-2">Gửi lời chúc</h2>
          <p className="text-stone-400 text-sm italic font-light px-4">
            Mỗi lời chúc là một món quà vô giá dành cho {WEDDING_DATA.names.shortGroom} & {WEDDING_DATA.names.shortBride}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="group">
            <label className="block text-[10px] font-black text-stone-400 uppercase tracking-[0.2em] mb-2 ml-2 group-focus-within:text-rose-400 transition-colors">Tên của bạn</label>
            <input 
              type="text" 
              required
              className="w-full bg-stone-50 border-transparent border-b-2 border-b-stone-100 rounded-2xl py-4 px-5 focus:border-b-rose-300 focus:bg-white focus:outline-none transition-all duration-300 shadow-sm"
              placeholder="Ví dụ: Anh Tú, Bạn thân..."
              value={name}
              onChange={e => setName(e.target.value)}
            />
          </div>
          <div className="group">
            <label className="block text-[10px] font-black text-stone-400 uppercase tracking-[0.2em] mb-2 ml-2 group-focus-within:text-rose-400 transition-colors">Lời chúc ngọt ngào</label>
            <textarea 
              rows={4}
              required
              className="w-full bg-stone-50 border-transparent border-b-2 border-b-stone-100 rounded-2xl py-4 px-5 focus:border-b-rose-300 focus:bg-white focus:outline-none transition-all duration-300 shadow-sm resize-none"
              placeholder="Chúc hai bạn trăm năm hạnh phúc..."
              value={message}
              onChange={e => setMessage(e.target.value)}
            />
          </div>
          <button 
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-stone-900 hover:bg-rose-600 text-white font-bold py-5 rounded-2xl shadow-lg hover:shadow-rose-200 transition-all duration-300 active:scale-95 flex items-center justify-center space-x-3 disabled:bg-stone-300"
          >
            <span className="tracking-widest uppercase text-xs">{isSubmitting ? 'Đang gửi...' : 'Gửi lời chúc'}</span>
            {!isSubmitting && <Send size={16} />}
          </button>
        </form>
      </div>

      {/* Danh Sách Lời Chúc */}
      <div className="max-w-5xl mx-auto px-4">
        <div className="flex flex-col items-center mb-12">
          <h3 className="font-serif-elegant text-5xl text-stone-800 mb-2">
            Lời chúc từ mọi người
          </h3>
          <div className="flex items-center space-x-2">
            <div className="w-12 h-px bg-rose-200"></div>
            <Heart size={14} className="text-rose-300 fill-rose-300" />
            <div className="w-12 h-px bg-rose-200"></div>
          </div>
        </div>
        
        {wishes.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-[3rem] border border-dashed border-stone-200">
            <p className="text-stone-400 italic">Chưa có lời chúc nào. Hãy là người đầu tiên!</p>
          </div>
        ) : (
          <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
            {wishes.map((wish, idx) => (
              <div 
                key={wish.id} 
                className="break-inside-avoid bg-white p-6 md:p-8 rounded-[2rem] shadow-sm border border-stone-50 hover:shadow-xl hover:border-rose-100 transition-all duration-500 animate-in fade-in slide-in-from-bottom-4"
                style={{ animationDelay: `${idx * 100}ms`, animationFillMode: 'both' }}
              >
                <div className="flex items-center space-x-4 mb-5">
                  <div className={`w-12 h-12 ${wish.avatarColor} rounded-full flex items-center justify-center shadow-inner`}>
                    <User size={20} />
                  </div>
                  <div>
                    <h4 className="font-bold text-stone-800 text-sm tracking-tight">{wish.name}</h4>
                    <span className="text-[10px] text-stone-300 uppercase font-black tracking-widest">
                      {new Date(wish.timestamp).toLocaleDateString('vi-VN')}
                    </span>
                  </div>
                </div>
                <div className="relative">
                  <span className="absolute -top-4 -left-2 text-rose-100 text-6xl font-serif leading-none opacity-50">“</span>
                  <p className="text-stone-600 text-[15px] leading-relaxed relative z-10 italic pl-2">
                    {wish.message}
                  </p>
                  <span className="absolute -bottom-10 -right-2 text-rose-100 text-6xl font-serif leading-none opacity-50 rotate-180">“</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-in {
          animation: fade-in 0.8s cubic-bezier(0.16, 1, 0.3, 1);
        }
      `}} />
    </div>
  );
};

export default WishBoard;
