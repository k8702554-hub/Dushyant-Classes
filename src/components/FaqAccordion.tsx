import React, { useState } from 'react';
import { HelpCircle, ChevronDown, Search, MessageCircle, Phone, Sparkles } from 'lucide-react';
import { FAQ_DATA, INSTITUTE_INFO } from '../data/content';

export const FaqAccordion: React.FC = () => {
  const [openId, setOpenId] = useState<string | null>('faq-1');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const toggleAccordion = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  const filteredFaqs = FAQ_DATA.filter((item) =>
    item.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.answer.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <section id="faq" className="py-20 relative bg-white border-t border-orange-100 overflow-hidden">
      
      {/* Background Soft Glow */}
      <div className="absolute top-1/3 left-0 w-80 h-80 bg-orange-100/50 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-100 text-orange-900 text-xs sm:text-sm font-bold mb-3">
            <HelpCircle className="w-4 h-4 text-orange-600" />
            <span>Got Questions?</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-gray-900 tracking-tight font-heading">
            Frequently Asked <span className="orange-text-gradient">Questions</span>
          </h2>
          <p className="mt-3 text-base text-gray-600 font-medium">
            Everything parents and students need to know about Dushyant Classes in Madhu Nagar, Agra.
          </p>

          {/* Search Box */}
          <div className="mt-6 relative max-w-md mx-auto">
            <Search className="w-5 h-5 text-gray-400 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search questions (e.g., location, subjects, doubts)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-11 pr-4 py-3 rounded-2xl bg-[#FFF9F5] border border-orange-200 text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all shadow-xs"
            />
          </div>
        </div>

        {/* Accordion Container */}
        <div className="space-y-4">
          {filteredFaqs.length > 0 ? (
            filteredFaqs.map((faq) => {
              const isOpen = openId === faq.id;

              return (
                <div
                  key={faq.id}
                  className={`rounded-2xl transition-all border ${
                    isOpen
                      ? 'bg-[#FFF9F5] border-orange-300 shadow-md'
                      : 'bg-white border-orange-100 hover:border-orange-200'
                  }`}
                >
                  <button
                    onClick={() => toggleAccordion(faq.id)}
                    className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 cursor-pointer"
                    aria-expanded={isOpen}
                  >
                    <span className="text-base sm:text-lg font-bold text-gray-900 font-heading">
                      {faq.question}
                    </span>
                    <div className={`p-2 rounded-xl transition-transform duration-300 ${
                      isOpen ? 'bg-orange-600 text-white rotate-180' : 'bg-orange-50 text-orange-600'
                    }`}>
                      <ChevronDown className="w-4 h-4" />
                    </div>
                  </button>

                  {isOpen && (
                    <div className="px-5 pb-6 sm:px-6 text-sm sm:text-base text-gray-700 font-medium leading-relaxed border-t border-orange-100/60 pt-4 animate-in fade-in duration-200">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })
          ) : (
            <div className="text-center py-10 bg-orange-50 rounded-2xl border border-orange-200 text-gray-600">
              No matching questions found for "{searchQuery}". Have a specific question? Contact Dushyant Sir directly!
            </div>
          )}
        </div>

        {/* Still Have Questions Box */}
        <div className="mt-12 p-6 rounded-3xl bg-gradient-to-r from-orange-50 via-amber-50 to-orange-50 border border-orange-200 text-center flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-left">
            <h3 className="text-lg font-bold text-gray-900 font-heading">Have more questions about admissions or timing?</h3>
            <p className="text-xs text-gray-600 font-medium">Dushyant Sikarwar is available for direct consultation.</p>
          </div>

          <div className="flex items-center gap-3">
            <a
              href={`https://wa.me/${INSTITUTE_INFO.whatsappNumber}?text=Hello%20Dushyant%20Classes,%20I%20have%20a%20question%20regarding%20admission.`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2.5 rounded-xl bg-emerald-600 text-white font-bold text-xs flex items-center gap-2 hover:bg-emerald-700 transition-all shadow-sm"
            >
              <MessageCircle className="w-4 h-4 fill-white/20" />
              <span>Ask on WhatsApp</span>
            </a>
          </div>
        </div>

      </div>
    </section>
  );
};
