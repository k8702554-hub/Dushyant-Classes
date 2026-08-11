import React, { useState } from 'react';
import { BookOpen, Edit3, CheckCircle2, BarChart3, TrendingUp, Sparkles, ChevronRight, ArrowRight } from 'lucide-react';
import { METHODOLOGY_STEPS } from '../data/content';

interface MethodologyTimelineProps {
  onOpenEnquiry: () => void;
}

export const MethodologyTimeline: React.FC<MethodologyTimelineProps> = ({ onOpenEnquiry }) => {
  const [activeStep, setActiveStep] = useState<number>(0);

  const getStepIcon = (icon: string, isActive: boolean) => {
    const iconClass = `w-6 h-6 ${isActive ? 'text-white' : 'text-orange-600'}`;
    switch (icon) {
      case 'BookOpen':
        return <BookOpen className={iconClass} />;
      case 'Edit3':
        return <Edit3 className={iconClass} />;
      case 'CheckCircle2':
        return <CheckCircle2 className={iconClass} />;
      case 'BarChart3':
        return <BarChart3 className={iconClass} />;
      case 'TrendingUp':
        return <TrendingUp className={iconClass} />;
      default:
        return <Sparkles className={iconClass} />;
    }
  };

  return (
    <section id="methodology" className="py-20 relative bg-white border-t border-orange-100 overflow-hidden">
      
      {/* Background Subtle Gradient */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 bg-orange-50/50 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-100 text-orange-900 text-xs sm:text-sm font-bold mb-3">
            <Sparkles className="w-4 h-4 text-orange-600" />
            <span>Proven 5-Step Learning System</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-gray-900 tracking-tight font-heading">
            Our Teaching <span className="orange-text-gradient">Methodology</span>
          </h2>
          <p className="mt-3 text-base sm:text-lg text-gray-600 font-medium">
            A structured, continuous learning loop designed to transform confusion into complete subject confidence.
          </p>
        </div>

        {/* Timeline Navigation Bar (Horizontal on Desktop) */}
        <div className="relative mb-12">
          
          {/* Connector Line behind steps */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-1 bg-orange-100 -translate-y-1/2 z-0" />

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 relative z-10">
            {METHODOLOGY_STEPS.map((item, idx) => {
              const isActive = activeStep === idx;

              return (
                <button
                  key={item.step}
                  onClick={() => setActiveStep(idx)}
                  className={`p-5 rounded-2xl transition-all duration-300 text-left border flex flex-col justify-between cursor-pointer ${
                    isActive
                      ? 'bg-gradient-to-br from-orange-500 to-amber-600 text-white border-orange-600 shadow-xl orange-glow-sm scale-105'
                      : 'bg-white text-gray-900 border-orange-100 hover:border-orange-300 hover:bg-orange-50/60 shadow-xs'
                  }`}
                >
                  <div className="flex items-center justify-between mb-4">
                    <span className={`text-xs font-mono font-bold px-2.5 py-1 rounded-lg ${
                      isActive ? 'bg-white/20 text-white' : 'bg-orange-100 text-orange-800'
                    }`}>
                      Step {item.step}
                    </span>
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                      isActive ? 'bg-white/20' : 'bg-orange-50'
                    }`}>
                      {getStepIcon(item.icon, isActive)}
                    </div>
                  </div>

                  <div>
                    <h3 className={`text-lg font-extrabold font-heading ${isActive ? 'text-white' : 'text-gray-900'}`}>
                      {item.title}
                    </h3>
                    <p className={`text-xs mt-1 font-medium line-clamp-1 ${isActive ? 'text-orange-100' : 'text-gray-500'}`}>
                      {item.subtitle}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Detailed Active Step Banner Card */}
        <div className="bg-[#FFF9F5] rounded-3xl p-8 sm:p-10 border border-orange-200/80 shadow-lg relative overflow-hidden">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-8 space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-orange-600 bg-orange-100 px-3 py-1 rounded-full">
                Step {METHODOLOGY_STEPS[activeStep].step} Breakdown
              </div>

              <h3 className="text-2xl sm:text-3xl font-black text-gray-900 font-heading">
                {METHODOLOGY_STEPS[activeStep].title}: <span className="orange-text-gradient">{METHODOLOGY_STEPS[activeStep].subtitle}</span>
              </h3>

              <p className="text-gray-700 text-base sm:text-lg leading-relaxed font-medium">
                {METHODOLOGY_STEPS[activeStep].description}
              </p>

              <div className="pt-2 flex flex-wrap gap-4 text-xs font-bold text-gray-800">
                <span className="flex items-center gap-1.5 bg-white px-3 py-1.5 rounded-lg border border-orange-200">
                  <CheckCircle2 className="w-4 h-4 text-orange-600" />
                  Structured & Timed
                </span>
                <span className="flex items-center gap-1.5 bg-white px-3 py-1.5 rounded-lg border border-orange-200">
                  <CheckCircle2 className="w-4 h-4 text-orange-600" />
                  Personal Teacher Guidance
                </span>
                <span className="flex items-center gap-1.5 bg-white px-3 py-1.5 rounded-lg border border-orange-200">
                  <CheckCircle2 className="w-4 h-4 text-orange-600" />
                  Agra Board Focus
                </span>
              </div>
            </div>

            {/* Switch Step Controls */}
            <div className="lg:col-span-4 flex flex-col items-center lg:items-end justify-center gap-4">
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setActiveStep((prev) => (prev > 0 ? prev - 1 : METHODOLOGY_STEPS.length - 1))}
                  className="px-4 py-2.5 rounded-xl bg-white border border-orange-200 text-gray-800 font-bold text-xs hover:bg-orange-100 transition-all cursor-pointer"
                >
                  ← Previous Step
                </button>
                <button
                  onClick={() => setActiveStep((prev) => (prev < METHODOLOGY_STEPS.length - 1 ? prev + 1 : 0))}
                  className="px-4 py-2.5 rounded-xl bg-orange-600 text-white font-bold text-xs hover:bg-orange-700 transition-all cursor-pointer flex items-center gap-1"
                >
                  <span>Next Step</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>

              <button
                onClick={onOpenEnquiry}
                className="w-full sm:w-auto px-6 py-3 rounded-xl bg-gradient-to-r from-orange-500 to-amber-600 text-white font-bold text-sm shadow-md orange-glow-sm hover:opacity-95 transition-all cursor-pointer flex items-center justify-center gap-2"
              >
                <span>Experience Demo Class</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
