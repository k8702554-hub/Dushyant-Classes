import React, { useState } from 'react';
import { MessageCircle, X, Send, Sparkles } from 'lucide-react';
import { INSTITUTE_INFO } from '../data/content';

export const StickyWhatsApp: React.FC = () => {
  const [showTooltip, setShowTooltip] = useState<boolean>(true);

  const handleWhatsAppClick = () => {
    const text = encodeURIComponent("Hello Dushyant Classes, I would like to enquire about Class 9th & 10th admissions.");
    window.open(`https://wa.me/${INSTITUTE_INFO.whatsappNumber}?text=${text}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-2 pointer-events-auto">
      
      {/* Tooltip Card */}
      {showTooltip && (
        <div className="glass-card p-3.5 rounded-2xl shadow-2xl border border-emerald-300 max-w-xs animate-in slide-in-from-bottom-3 duration-300 relative flex items-center gap-3">
          <button
            onClick={() => setShowTooltip(false)}
            className="absolute -top-2 -left-2 w-5 h-5 rounded-full bg-gray-200 text-gray-700 hover:bg-gray-300 flex items-center justify-center text-[10px] cursor-pointer"
            aria-label="Dismiss tooltip"
          >
            <X className="w-3 h-3" />
          </button>

          <div className="w-9 h-9 rounded-xl bg-emerald-500 text-white flex items-center justify-center font-bold flex-shrink-0">
            <MessageCircle className="w-5 h-5 fill-white/20" />
          </div>

          <div className="text-xs">
            <div className="font-bold text-gray-900">Have questions?</div>
            <div className="text-gray-600">Chat with Dushyant Sir on WhatsApp</div>
          </div>
        </div>
      )}

      {/* Main Floating Pulse Button */}
      <button
        onClick={handleWhatsAppClick}
        className="w-14 h-14 rounded-full bg-gradient-to-tr from-emerald-600 to-teal-500 text-white shadow-2xl flex items-center justify-center hover:scale-110 active:scale-95 transition-all cursor-pointer relative group border-2 border-white"
        title="Chat on WhatsApp (08126533784)"
      >
        <span className="absolute -inset-1 rounded-full bg-emerald-500/40 animate-ping pointer-events-none" />
        <MessageCircle className="w-7 h-7 fill-white/20 group-hover:rotate-12 transition-transform" />
      </button>

    </div>
  );
};
