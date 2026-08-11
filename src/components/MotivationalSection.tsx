import React from 'react';
import { GraduationCap, Target, Sparkles, Heart, Star, ArrowRight } from 'lucide-react';

interface MotivationalSectionProps {
  onOpenEnquiry: () => void;
}

export const MotivationalSection: React.FC<MotivationalSectionProps> = ({ onOpenEnquiry }) => {
  return (
    <section className="py-20 relative bg-gradient-to-b from-white via-[#FFF1E6]/60 to-[#FFF9F5] overflow-hidden border-t border-orange-100">
      
      {/* Decorative Orbs */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-orange-200/30 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        
        {/* Top Symbols Row */}
        <div className="flex items-center justify-center gap-4 text-orange-500 mb-6 opacity-80">
          <GraduationCap className="w-8 h-8 animate-float-slow" />
          <Star className="w-6 h-6 fill-amber-400 text-amber-400" />
          <Target className="w-8 h-8 animate-float-reverse" />
          <Sparkles className="w-6 h-6 text-orange-600" />
          <Heart className="w-6 h-6 text-red-500 fill-red-500/20" />
        </div>

        {/* Headline */}
        <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black text-gray-900 tracking-tight font-heading leading-tight max-w-4xl mx-auto">
          Your Future Starts With The <br className="hidden sm:inline" />
          <span className="orange-text-gradient">Foundations You Build Today.</span>
        </h2>

        {/* Subtext */}
        <p className="mt-6 text-lg sm:text-xl text-gray-700 font-medium max-w-2xl mx-auto leading-relaxed">
          Give your Class 9th or 10th academic journey the structure, conceptual clarity, and personal faculty mentorship it deserves.
        </p>

        {/* Action Button */}
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={onOpenEnquiry}
            className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-gradient-to-r from-orange-500 via-orange-600 to-amber-600 text-white font-extrabold text-base shadow-xl orange-glow hover:scale-105 transition-all cursor-pointer flex items-center justify-center gap-3"
          >
            <span>Start Learning at Dushyant Classes</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>

      </div>
    </section>
  );
};
