
import React, { useState, useRef, useEffect } from 'react';
import { Send, Sparkles, User, Bot } from 'lucide-react';
import { getGeminiResponse } from '../services/geminiService';
import { WEDDING_DATA } from '../config';
import { ChatMessage } from '../types';

const WeddingAssistant: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'model', text: `Chào bạn! Tôi là trợ lý ảo đám cưới của ${WEDDING_DATA.names.shortGroom} & ${WEDDING_DATA.names.shortBride}. Bạn cần biết thêm thông tin gì về buổi tiệc không?` }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMessage }]);
    setIsLoading(true);

    const response = await getGeminiResponse(userMessage);
    setMessages(prev => [...prev, { role: 'model', text: response }]);
    setIsLoading(false);
  };

  return (
    <div className="h-full flex flex-col bg-white rounded-3xl shadow-2xl border border-stone-100 overflow-hidden ring-1 ring-black/5">
      <div className="bg-rose-500 p-5 text-white flex items-center justify-between shadow-lg">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
            <Sparkles size={20} className="text-white" />
          </div>
          <div>
            <p className="font-bold text-sm tracking-wide">Trợ lý Đám Cưới</p>
            <p className="text-[10px] text-rose-100 uppercase font-bold tracking-widest">Powered by Gemini</p>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-stone-50/50">
        {messages.map((msg, idx) => (
          <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[90%] p-3 rounded-2xl shadow-sm flex items-start space-x-2 ${
              msg.role === 'user' ? 'bg-rose-500 text-white rounded-tr-none' : 'bg-white text-stone-800 rounded-tl-none border border-stone-100'
            }`}>
              <div className="mt-1 flex-shrink-0 opacity-50">
                {msg.role === 'user' ? <User size={12} /> : <Bot size={12} />}
              </div>
              <p className="text-sm leading-relaxed whitespace-pre-wrap">{msg.text}</p>
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex justify-start">
            <div className="bg-white p-4 rounded-2xl rounded-tl-none flex space-x-2 border border-stone-100 shadow-sm">
              <div className="w-1.5 h-1.5 bg-rose-300 rounded-full animate-bounce"></div>
              <div className="w-1.5 h-1.5 bg-rose-300 rounded-full animate-bounce [animation-delay:0.2s]"></div>
              <div className="w-1.5 h-1.5 bg-rose-300 rounded-full animate-bounce [animation-delay:0.4s]"></div>
            </div>
          </div>
        )}
        <div ref={chatEndRef} />
      </div>

      <div className="p-4 bg-white border-t border-stone-100">
        <div className="flex space-x-2">
          <input
            type="text"
            className="flex-1 bg-stone-50 border border-stone-200 rounded-2xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-rose-200 focus:bg-white transition-all"
            placeholder="Ví dụ: Dresscode là gì?"
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyPress={e => e.key === 'Enter' && handleSend()}
          />
          <button
            onClick={handleSend}
            disabled={isLoading}
            className="w-12 h-12 bg-rose-500 text-white rounded-2xl flex items-center justify-center disabled:bg-stone-300 shadow-md hover:bg-rose-600 transition-colors active:scale-95"
          >
            <Send size={20} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default WeddingAssistant;
