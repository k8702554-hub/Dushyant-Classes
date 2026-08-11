import React from 'react';
import { Award, Sparkles, TrendingUp, ShieldCheck, CheckCircle2, Compass, ArrowRight } from 'lucide-react';
import { ACHIEVEMENTS_CARDS, INSTITUTE_INFO } from '../data/content';

interface AchieversSectionProps {
  onOpenEnquiry: () => void;
}

export const AchieversSection: React.FC<AchieversSectionProps> = ({ onOpenEnquiry }) => {
  return (
    <section id="results" className="py-20 relative bg-white border-t border-orange-100 overflow-hidden">
      
      {/* Decorative Orbs */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-orange-100/30 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-100 text-orange-900 text-xs sm:text-sm font-bold mb-3">
            <Award className="w-4 h-4 text-orange-600" />
            <span>Proven Academic Track Record</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-gray-900 tracking-tight font-heading">
            Results That <span className="orange-text-gradient">Build Trust</span>
          </h2>
          <p className="mt-3 text-base sm:text-lg text-gray-600 font-medium">
            Building strong academic foundations for Class 9th & 10th students in Agra, laying the groundwork for future competitive excellence.
          </p>
        </div>

        {/* 4 Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {ACHIEVEMENTS_CARDS.map((item, idx) => (
            <div
              key={idx}
              className="bg-[#FFF9F5] p-7 rounded-3xl border border-orange-200/70 hover:border-orange-400 shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                <div className="w-12 h-12 rounded-2xl bg-orange-100 text-orange-600 flex items-center justify-center font-bold mb-5 group-hover:scale-110 transition-transform">
                  <Sparkles className="w-6 h-6" />
                </div>
                <div className="text-2xl sm:text-3xl font-black text-gray-900 font-heading mb-1">
                  <span className="orange-text-gradient">{item.stat}</span>
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-xs text-gray-600 font-medium leading-relaxed">
                  {item.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-orange-200/50 flex items-center gap-2 text-xs font-bold text-orange-700">
                <CheckCircle2 className="w-4 h-4 text-orange-600" />
                <span>Verified Pedagogy</span>
              </div>
            </div>
          ))}
        </div>

        {/* Career Pathways Banner */}
        <div className="bg-gradient-to-r from-gray-900 via-neutral-900 to-gray-900 text-white rounded-3xl p-8 sm:p-10 shadow-2xl relative overflow-hidden border border-orange-500/30">
          
          <div className="absolute top-0 right-0 w-80 h-80 bg-orange-500/20 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-8 space-y-4">
              <span className="px-3 py-1 rounded-full bg-orange-500/20 text-orange-300 text-xs font-bold uppercase tracking-wider border border-orange-500/30">
                Future Competitive Preparedness
              </span>
              <h3 className="text-2xl sm:text-3xl font-black font-heading text-white">
                Preparing Students for IITs, Medical Colleges & Defence Services
              </h3>
              <p className="text-gray-300 text-sm sm:text-base leading-relaxed font-normal">
                Class 9th and 10th concepts form more than 50% of the core fundamental base needed for higher competitive exams. At Dushyant Classes, we teach students how to think logically, analyze problems, and perform under timed exam conditions.
              </p>
            </div>

            <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3 justify-center">
              <button
                onClick={onOpenEnquiry}
                className="w-full py-3.5 px-6 rounded-2xl bg-gradient-to-r from-orange-500 to-amber-500 text-white font-bold text-sm shadow-lg hover:opacity-95 transition-all text-center cursor-pointer flex items-center justify-center gap-2"
              >
                <span>Start Your Foundation Today</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
