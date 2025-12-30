
import React, { useState } from 'react';
import { GuestRSVP } from '../types';
import { WEDDING_DATA } from '../config';
import { CheckCircle2, Users, MessageSquareText, UserPlus } from 'lucide-react';

interface RSVPFormProps {
  onSubmit: (rsvp: GuestRSVP) => void;
}

const RSVPForm: React.FC<RSVPFormProps> = ({ onSubmit }) => {
  const [formData, setFormData] = useState({
    name: '',
    attending: 'true',
    guestsCount: 1,
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name) return;

    const rsvp: GuestRSVP = {
      id: Math.random().toString(36).substr(2, 9),
      name: formData.name,
      attending: formData.attending === 'true',
      guestsCount: Number(formData.guestsCount),
      message: formData.message,
      timestamp: Date.now()
    };
    onSubmit(rsvp);
  };

  return (
    <div className="bg-white rounded-3xl p-8 shadow-sm border border-stone-100 max-w-md mx-auto">
      <div className="text-center mb-8">
        <h2 className="font-serif-elegant text-4xl text-rose-800 mb-2">Đăng ký tham dự</h2>
        <p className="text-stone-500 text-sm italic">Quý khách vui lòng gửi phản hồi trước ngày {WEDDING_DATA.event.rsvpDeadline}</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-sm font-semibold text-stone-700 mb-2">Tên của bạn</label>
          <div className="relative">
            <UserPlus className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400" size={18} />
            <input 
              type="text" 
              required
              className="w-full bg-stone-50 border-stone-100 rounded-xl py-3 pl-10 pr-4 focus:ring-2 focus:ring-rose-200 focus:outline-none transition-all"
              placeholder="Họ và tên..."
              value={formData.name}
              onChange={e => setFormData({...formData, name: e.target.value})}
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-semibold text-stone-700 mb-2">Bạn sẽ đến chứ?</label>
          <div className="grid grid-cols-2 gap-4">
            <button
              type="button"
              onClick={() => setFormData({...formData, attending: 'true'})}
              className={`py-3 rounded-xl border-2 flex items-center justify-center space-x-2 transition-all ${formData.attending === 'true' ? 'border-rose-500 bg-rose-50 text-rose-700' : 'border-stone-100 text-stone-400'}`}
            >
              <CheckCircle2 size={18} />
              <span className="font-medium">Sẽ đến</span>
            </button>
            <button
              type="button"
              onClick={() => setFormData({...formData, attending: 'false'})}
              className={`py-3 rounded-xl border-2 flex items-center justify-center space-x-2 transition-all ${formData.attending === 'false' ? 'border-stone-500 bg-stone-50 text-stone-700' : 'border-stone-100 text-stone-400'}`}
            >
              <span className="font-medium">Tiếc quá, tôi không thể</span>
            </button>
          </div>
        </div>

        {formData.attending === 'true' && (
          <div>
            <label className="block text-sm font-semibold text-stone-700 mb-2">Số lượng khách</label>
            <div className="relative">
              <Users className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400" size={18} />
              <select 
                className="w-full bg-stone-50 border-stone-100 rounded-xl py-3 pl-10 pr-4 focus:ring-2 focus:ring-rose-200 focus:outline-none appearance-none"
                value={formData.guestsCount}
                onChange={e => setFormData({...formData, guestsCount: Number(e.target.value)})}
              >
                <option value={1}>1 người</option>
                <option value={2}>2 người</option>
                <option value={3}>3 người</option>
              </select>
            </div>
          </div>
        )}

        <div>
          <label className="block text-sm font-semibold text-stone-700 mb-2">Lời chúc gửi đến cô dâu chú rể</label>
          <div className="relative">
            <MessageSquareText className="absolute left-3 top-3 text-stone-400" size={18} />
            <textarea 
              rows={3}
              className="w-full bg-stone-50 border-stone-100 rounded-xl py-3 pl-10 pr-4 focus:ring-2 focus:ring-rose-200 focus:outline-none"
              placeholder="Nhắn nhủ điều gì đó..."
              value={formData.message}
              onChange={e => setFormData({...formData, message: e.target.value})}
            />
          </div>
        </div>

        <button 
          type="submit"
          className="w-full bg-rose-500 hover:bg-rose-600 text-white font-bold py-4 rounded-xl shadow-lg shadow-rose-200 transition-all active:scale-95"
        >
          Gửi xác nhận
        </button>
      </form>
    </div>
  );
};

export default RSVPForm;
