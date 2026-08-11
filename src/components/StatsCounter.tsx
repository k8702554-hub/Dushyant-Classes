import React, { useEffect, useState, useRef } from 'react';
import { Users, Calendar, BookOpen, Award, CheckCircle } from 'lucide-react';

interface StatItem {
  target: number;
  suffix: string;
  prefix?: string;
  label: string;
  sublabel: string;
  icon: React.ReactNode;
}

export const StatsCounter: React.FC = () => {
  const [hasAnimated, setHasAnimated] = useState<boolean>(false);
  const [counts, setCounts] = useState<number[]>([0, 0, 0, 0]);
  const sectionRef = useRef<HTMLDivElement>(null);

  const stats: StatItem[] = [
    {
      target: 1000,
      suffix: '+',
      label: 'Students Taught',
      sublabel: 'Empowered since 2020',
      icon: <Users className="w-7 h-7 text-orange-600" />
    },
    {
      target: 2020,
      suffix: '',
      prefix: 'Since ',
      label: 'Teaching Since',
      sublabel: 'Years of trust in Agra',
      icon: <Calendar className="w-7 h-7 text-amber-600" />
    },
    {
      target: 4,
      suffix: '',
      label: 'Core Subjects',
      sublabel: 'Maths, Science, Eng, SST',
      icon: <BookOpen className="w-7 h-7 text-orange-600" />
    },
    {
      target: 100,
      suffix: '%',
      label: 'Academic Focus',
      sublabel: 'Conceptual clarity & results',
      icon: <Award className="w-7 h-7 text-amber-600" />
    }
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasAnimated) {
          setHasAnimated(true);
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, [hasAnimated]);

  useEffect(() => {
    if (!hasAnimated) return;

    const duration = 2000; // 2 seconds animation
    const steps = 40;
    const intervalTime = duration / steps;

    let stepCount = 0;
    const timer = setInterval(() => {
      stepCount++;
      const progress = stepCount / steps;

      setCounts(
        stats.map((stat) => {
          if (stat.target === 2020) {
            // For year 2020, interpolate from 2000 to 2020
            return Math.min(2020, Math.floor(2000 + (2020 - 2000) * progress));
          }
          return Math.min(stat.target, Math.floor(stat.target * progress));
        })
      );

      if (stepCount >= steps) {
        clearInterval(timer);
      }
    }, intervalTime);

    return () => clearInterval(timer);
  }, [hasAnimated]);

  return (
    <section ref={sectionRef} className="relative py-16 bg-white border-y border-orange-100 overflow-hidden">
      
      {/* Background Subtle Math Symbols */}
      <div className="absolute inset-0 pointer-events-none opacity-5 flex items-center justify-between px-8 text-4xl font-serif text-orange-600 select-none">
        <span>∑</span>
        <span>√</span>
        <span>π</span>
        <span>∞</span>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {stats.map((stat, idx) => (
            <div
              key={idx}
              className="glass-card p-6 rounded-2xl border border-orange-100 hover:border-orange-300 hover:shadow-lg transition-all duration-300 flex flex-col items-center text-center group"
            >
              {/* Icon Circle */}
              <div className="w-14 h-14 rounded-2xl bg-orange-50 group-hover:bg-orange-100 border border-orange-200/80 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                {stat.icon}
              </div>

              {/* Number Counter Display */}
              <div className="text-3xl sm:text-4xl lg:text-5xl font-black text-gray-900 tracking-tight font-heading">
                {stat.prefix}
                <span className="orange-text-gradient">{counts[idx]}</span>
                {stat.suffix}
              </div>

              {/* Label */}
              <div className="text-base font-bold text-gray-900 mt-2">
                {stat.label}
              </div>

              {/* Sublabel */}
              <div className="text-xs text-gray-500 font-medium mt-0.5">
                {stat.sublabel}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
