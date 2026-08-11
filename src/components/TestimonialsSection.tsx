import React, { useState } from 'react';
import { Star, MessageSquare, Quote, UserCheck, Heart } from 'lucide-react';
import { TESTIMONIALS_DATA, Testimonial } from '../data/content';

export const TestimonialsSection: React.FC = () => {
  const [filter, setFilter] = useState<'All' | 'Student' | 'Parent'>('All');

  const filteredTestimonials = TESTIMONIALS_DATA.filter((t) => {
    if (filter === 'All') return true;
    return t.role === filter;
  });

  return (
    <section id="testimonials" className="py-20 relative bg-[#FFF9F5] border-t border-orange-100 overflow-hidden">
      
      {/* Background Glow */}
      <div className="absolute top-1/2 right-10 w-96 h-96 bg-amber-100/40 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-100 text-orange-900 text-xs sm:text-sm font-bold mb-3">
            <MessageSquare className="w-4 h-4 text-orange-600" />
            <span>Student & Parent Reviews</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-gray-900 tracking-tight font-heading">
            Words of Trust From <span className="orange-text-gradient">Our Community</span>
          </h2>
          <p className="mt-3 text-base sm:text-lg text-gray-600 font-medium">
            Hear how Dushyant Classes has helped students in Agra excel in Mathematics, Science, English, and SST.
          </p>

          {/* Filter Tabs */}
          <div className="flex items-center justify-center gap-2 mt-8">
            {(['All', 'Student', 'Parent'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setFilter(tab)}
                className={`px-5 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                  filter === tab
                    ? 'bg-orange-600 text-white shadow-md orange-glow-sm'
                    : 'bg-white text-gray-700 border border-orange-200 hover:bg-orange-50'
                }`}
              >
                {tab === 'All' ? 'All Feedback' : `${tab} Reviews`}
              </button>
            ))}
          </div>
        </div>

        {/* Testimonials Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {filteredTestimonials.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-3xl p-7 border border-orange-100 hover:border-orange-300 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between relative group"
            >
              {/* Quote Mark Decoration */}
              <Quote className="w-10 h-10 text-orange-100 group-hover:text-orange-200 transition-colors absolute top-6 right-6" />

              <div>
                {/* Rating Stars */}
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(item.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>

                {/* Review Text */}
                <p className="text-sm text-gray-700 font-medium leading-relaxed mb-6 italic relative z-10">
                  “{item.quote}”
                </p>
              </div>

              {/* Author Footer Info */}
              <div className="pt-4 border-t border-gray-100 flex items-center justify-between">
                <div>
                  <h3 className="text-base font-extrabold text-gray-900 font-heading">{item.name}</h3>
                  <div className="text-xs text-gray-500 font-semibold">{item.role} • {item.class}</div>
                </div>

                <span className="px-2.5 py-1 rounded-lg bg-orange-50 text-orange-700 text-[11px] font-bold border border-orange-200/60">
                  Verified Review
                </span>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
