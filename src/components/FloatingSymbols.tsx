import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { 
  Atom, Calculator, BookOpen, Globe, Sparkles, Trophy, 
  GraduationCap, Target, Lightbulb, Heart, Star, Compass, 
  Zap, Eye, EyeOff 
} from 'lucide-react';

interface SymbolItem {
  id: number;
  content: string;
  type: 'math' | 'science' | 'english' | 'sst' | 'motivation' | 'icon';
  icon?: React.ReactNode;
  top: string;
  left: string;
  size: string;
  opacity: number;
  duration: number;
  delay: number;
  floatOffset: number;
}

export const FloatingSymbols: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isEnabled, setIsEnabled] = useState<boolean>(true);

  // Curated educational floaters distributed smoothly across screen regions
  const symbolsList: SymbolItem[] = [
    // Mathematics
    { id: 1, content: 'π', type: 'math', top: '8%', left: '5%', size: 'text-3xl font-serif', opacity: 0.16, duration: 8, delay: 0, floatOffset: -20 },
    { id: 2, content: '√', type: 'math', top: '22%', left: '88%', size: 'text-4xl font-mono', opacity: 0.14, duration: 10, delay: 1, floatOffset: 25 },
    { id: 3, content: '∑', type: 'math', top: '45%', left: '3%', size: 'text-3xl font-serif', opacity: 0.12, duration: 9, delay: 2, floatOffset: -18 },
    { id: 4, content: '∞', type: 'math', top: '65%', left: '92%', size: 'text-3xl', opacity: 0.15, duration: 11, delay: 0.5, floatOffset: 22 },
    { id: 5, content: 'x²', type: 'math', top: '82%', left: '7%', size: 'text-2xl font-bold', opacity: 0.13, duration: 7, delay: 1.5, floatOffset: -15 },
    { id: 6, content: '∫', type: 'math', top: '35%', left: '94%', size: 'text-3xl font-serif', opacity: 0.11, duration: 9.5, delay: 0.8, floatOffset: 20 },
    { id: 7, content: 'Δ', type: 'math', top: '15%', left: '48%', size: 'text-2xl', opacity: 0.12, duration: 8.5, delay: 2.2, floatOffset: -12 },
    
    // Science
    { id: 8, content: 'H₂O', type: 'science', top: '12%', left: '78%', size: 'text-xl font-bold tracking-widest', opacity: 0.15, duration: 10.5, delay: 0.2, floatOffset: -22 },
    { id: 9, content: 'CO₂', type: 'science', top: '55%', left: '8%', size: 'text-lg font-semibold', opacity: 0.13, duration: 8, delay: 1.2, floatOffset: 16 },
    { id: 10, content: 'O₂', type: 'science', top: '75%', left: '85%', size: 'text-lg font-bold', opacity: 0.14, duration: 9, delay: 2.5, floatOffset: -18 },
    { id: 11, content: 'DNA', type: 'science', top: '38%', left: '12%', size: 'text-base font-bold tracking-wider', opacity: 0.12, duration: 11, delay: 0.3, floatOffset: 20 },
    { id: 12, content: '', type: 'icon', icon: <Atom className="w-8 h-8 text-orange-600" />, top: '28%', left: '4%', size: '', opacity: 0.16, duration: 12, delay: 1.8, floatOffset: -25 },
    { id: 13, content: '', type: 'icon', icon: <Zap className="w-7 h-7 text-amber-500" />, top: '88%', left: '78%', size: '', opacity: 0.15, duration: 8.8, delay: 0.6, floatOffset: 18 },

    // English
    { id: 14, content: 'A', type: 'english', top: '18%', left: '15%', size: 'text-3xl font-bold font-serif', opacity: 0.14, duration: 9, delay: 0.4, floatOffset: -16 },
    { id: 15, content: '“ ”', type: 'english', top: '48%', left: '86%', size: 'text-3xl font-serif', opacity: 0.15, duration: 10, delay: 1.1, floatOffset: 24 },
    { id: 16, content: 'ABC', type: 'english', top: '92%', left: '22%', size: 'text-sm font-bold tracking-widest', opacity: 0.12, duration: 7.5, delay: 2, floatOffset: -14 },
    { id: 17, content: '', type: 'icon', icon: <BookOpen className="w-7 h-7 text-orange-500" />, top: '72%', left: '18%', size: '', opacity: 0.14, duration: 11.5, delay: 0.9, floatOffset: 22 },

    // SST & Geography
    { id: 18, content: '', type: 'icon', icon: <Globe className="w-8 h-8 text-amber-600" />, top: '62%', left: '4%', size: '', opacity: 0.14, duration: 9.2, delay: 1.7, floatOffset: -19 },
    { id: 19, content: '', type: 'icon', icon: <Compass className="w-7 h-7 text-orange-600" />, top: '32%', left: '82%', size: '', opacity: 0.13, duration: 8.4, delay: 0.1, floatOffset: 17 },

    // Motivational Elements
    { id: 20, content: '', type: 'icon', icon: <GraduationCap className="w-8 h-8 text-orange-600" />, top: '6%', left: '82%', size: '', opacity: 0.17, duration: 10, delay: 1.4, floatOffset: -20 },
    { id: 21, content: '', type: 'icon', icon: <Trophy className="w-7 h-7 text-amber-500" />, top: '80%', left: '48%', size: '', opacity: 0.15, duration: 9, delay: 0.7, floatOffset: 21 },
    { id: 22, content: '', type: 'icon', icon: <Target className="w-7 h-7 text-orange-500" />, top: '42%', left: '48%', size: '', opacity: 0.13, duration: 11, delay: 2.1, floatOffset: -15 },
    { id: 23, content: '', type: 'icon', icon: <Sparkles className="w-6 h-6 text-amber-400" />, top: '16%', left: '32%', size: '', opacity: 0.18, duration: 7, delay: 0.3, floatOffset: 12 },
    { id: 24, content: '⭐', type: 'motivation', top: '90%', left: '92%', size: 'text-xl', opacity: 0.16, duration: 8.5, delay: 1.6, floatOffset: -18 },
    { id: 25, content: '💡', type: 'motivation', top: '24%', left: '68%', size: 'text-2xl', opacity: 0.15, duration: 10, delay: 0.5, floatOffset: 20 }
  ];

  useEffect(() => {
    if (!containerRef.current || !isEnabled) return;

    const ctx = gsap.context(() => {
      const floatEls = containerRef.current?.querySelectorAll('.gsap-float-item');
      if (floatEls) {
        floatEls.forEach((el, index) => {
          const item = symbolsList[index];
          if (!item) return;

          gsap.to(el, {
            y: item.floatOffset,
            rotation: (index % 2 === 0 ? 1 : -1) * (5 + (index % 10)),
            duration: item.duration,
            delay: item.delay,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut',
          });
        });
      }
    }, containerRef);

    return () => ctx.revert();
  }, [isEnabled]);

  return (
    <>
      {/* Floating Elements Background Container */}
      <div 
        ref={containerRef}
        className="fixed inset-0 pointer-events-none z-0 overflow-hidden select-none"
        aria-hidden="true"
      >
        {isEnabled && symbolsList.map((item) => (
          <div
            key={item.id}
            className={`gsap-float-item absolute transition-opacity duration-700 ease-in-out ${item.size}`}
            style={{
              top: item.top,
              left: item.left,
              opacity: item.opacity,
              color: item.type === 'math' ? '#FF6B00' : item.type === 'science' ? '#D97706' : item.type === 'english' ? '#EA580C' : '#FF8A00',
            }}
          >
            {item.icon ? item.icon : item.content}
          </div>
        ))}
      </div>

      {/* Floating System Toggle Button for User Control */}
      <div className="fixed bottom-6 left-6 z-40 hidden md:block">
        <button
          onClick={() => setIsEnabled(!isEnabled)}
          className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/80 backdrop-blur-md border border-orange-200 text-xs text-gray-700 shadow-md hover:bg-orange-50 hover:text-orange-600 transition-all cursor-pointer"
          title={isEnabled ? "Disable floating background symbols" : "Enable floating background symbols"}
        >
          {isEnabled ? (
            <>
              <EyeOff className="w-3.5 h-3.5 text-orange-500" />
              <span>Hide Symbols</span>
            </>
          ) : (
            <>
              <Eye className="w-3.5 h-3.5 text-orange-500" />
              <span>Show Math & Science Floating Symbols</span>
            </>
          )}
        </button>
      </div>
    </>
  );
};
