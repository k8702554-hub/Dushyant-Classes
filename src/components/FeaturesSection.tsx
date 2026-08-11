import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { Lightbulb, Users, FileText, HelpCircle, Award, Target, Sparkles, CheckCircle } from 'lucide-react';
import { FEATURES_DATA } from '../data/content';

interface FeaturesSectionProps {
  onOpenEnquiry: () => void;
}

export const FeaturesSection: React.FC<FeaturesSectionProps> = ({ onOpenEnquiry }) => {
  const containerRef = useRef<HTMLDivElement>(null);

  const getFeatureIcon = (icon: string) => {
    switch (icon) {
      case 'Lightbulb':
        return <Lightbulb className="w-7 h-7 text-orange-600" />;
      case 'Users':
        return <Users className="w-7 h-7 text-amber-600" />;
      case 'FileText':
        return <FileText className="w-7 h-7 text-orange-600" />;
      case 'HelpCircle':
        return <HelpCircle className="w-7 h-7 text-amber-600" />;
      case 'Award':
        return <Award className="w-7 h-7 text-orange-600" />;
      case 'Target':
        return <Target className="w-7 h-7 text-amber-600" />;
      default:
        return <Sparkles className="w-7 h-7 text-orange-600" />;
    }
  };

  useEffect(() => {
    if (!containerRef.current) return;

    const cards = containerRef.current.querySelectorAll('.feature-card');
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          gsap.fromTo(
            cards,
            { y: 30, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.6,
              stagger: 0.1,
              ease: 'power2.out',
            }
          );
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="why-us" className="py-20 relative bg-[#FFF9F5] overflow-hidden">
      
      {/* Decorative Orbs */}
      <div className="absolute top-1/4 right-10 w-96 h-96 bg-amber-100/40 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-100 text-orange-900 text-xs sm:text-sm font-bold mb-3">
            <CheckCircle className="w-4 h-4 text-orange-600" />
            <span>The Dushyant Classes Advantage</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-gray-900 tracking-tight font-heading">
            Why Students Choose <span className="orange-text-gradient">Dushyant Classes</span>
          </h2>
          <p className="mt-3 text-base sm:text-lg text-gray-600 font-medium">
            Designed to build true understanding, exam confidence, and lifelong academic discipline for Class 9th & 10th students.
          </p>
        </div>

        {/* 6 Feature Cards Grid */}
        <div ref={containerRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {FEATURES_DATA.map((feature, idx) => (
            <div
              key={idx}
              className="feature-card bg-white rounded-3xl p-8 border border-orange-100 hover:border-orange-300 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1.5 flex flex-col justify-between group"
            >
              <div>
                {/* Icon Container */}
                <div className="w-14 h-14 rounded-2xl bg-orange-50 group-hover:bg-orange-100 border border-orange-200/80 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  {getFeatureIcon(feature.icon)}
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold text-gray-900 group-hover:text-orange-600 transition-colors mb-3 font-heading">
                  {feature.title}
                </h3>

                {/* Description */}
                <p className="text-sm text-gray-600 font-medium leading-relaxed">
                  {feature.description}
                </p>
              </div>

              {/* Card Footer Tag */}
              <div className="mt-6 pt-4 border-t border-gray-100 flex items-center gap-2 text-xs font-bold text-orange-700">
                <span className="w-2 h-2 rounded-full bg-orange-500" />
                <span>Personalized Approach</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
