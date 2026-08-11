import React from 'react';
import { MessageCircle, ArrowRight, CheckCircle2, Star, ShieldCheck, Sparkles, MapPin, Award } from 'lucide-react';
import { INSTITUTE_INFO } from '../data/content';
import heroImg from '../assets/images/hero_students_1786460705003.jpg';

interface HeroSectionProps {
  onOpenEnquiry: (subjectPref?: string) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenEnquiry }) => {
  const handleWhatsAppClick = () => {
    const message = encodeURIComponent("Hello Dushyant Classes, I would like to know more about the classes.");
    window.open(`https://wa.me/${INSTITUTE_INFO.whatsappNumber}?text=${message}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <section className="relative pt-8 pb-16 md:pt-14 md:pb-24 overflow-hidden bg-[#FFF9F5]">
      
      {/* Background Glowing Ambient Orbs */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-[#FF6B00]/10 rounded-full blur-[120px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Hero Text Content */}
          <div className="lg:col-span-7 flex flex-col items-start gap-6">
            
            {/* Admissions Pill Badge */}
            <div className="inline-flex items-center gap-2 bg-[#FFF1E6] text-[#FF6B00] px-4 py-1.5 rounded-full w-fit">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#FF6B00] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#FF6B00]"></span>
              </span>
              <span className="text-xs font-bold uppercase tracking-wider">Admissions Open 2024-25</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black leading-[0.92] tracking-tighter text-[#171717] font-heading">
              Build Your <br />
              <span className="text-[#FF6B00]">Strongest</span> <br />
              Foundation.
            </h1>

            {/* Supporting Subtext */}
            <p className="text-lg text-[#444444] max-w-lg leading-relaxed font-medium">
              Premium coaching for <strong className="text-[#171717]">Class 9th & 10th</strong>. Expert guidance in Mathematics, Science, English, and Social Science by Dushyant Sikarwar in Madhu Nagar, Agra.
            </p>

            {/* Key Pillars */}
            <div className="flex flex-wrap items-center gap-y-2 gap-x-6 text-sm font-semibold text-gray-800 pt-1">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#FF6B00] flex-shrink-0" />
                <span>Experienced Faculty</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#FF6B00] flex-shrink-0" />
                <span>Excellent Board Results</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#FF6B00] flex-shrink-0" />
                <span>Personal Attention</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 mt-2 w-full sm:w-auto">
              {/* Primary CTA */}
              <button
                onClick={() => onOpenEnquiry()}
                className="bg-[#FF6B00] text-white px-8 py-4 rounded-2xl font-bold text-lg shadow-lg shadow-[#FF6B00]/30 hover:scale-105 transition-transform flex items-center justify-center gap-3 cursor-pointer"
              >
                <span>Join Dushyant Classes</span>
                <ArrowRight className="w-5 h-5" />
              </button>

              {/* WhatsApp Direct CTA */}
              <button
                onClick={handleWhatsAppClick}
                className="flex items-center justify-center gap-3 bg-white border-2 border-gray-100 px-8 py-4 rounded-2xl font-bold text-lg hover:border-[#FF6B00]/30 transition-colors cursor-pointer text-[#171717]"
              >
                <MessageCircle className="w-6 h-6 text-[#25D366] fill-[#25D366]/20" />
                <span>WhatsApp</span>
              </button>
            </div>

            {/* Local Proof Footer Bar */}
            <div className="pt-4 flex items-center gap-4 text-xs sm:text-sm text-gray-600 border-t border-gray-200/80 w-full">
              <div className="flex items-center gap-1.5 text-[#FF6B00] font-semibold">
                <MapPin className="w-4 h-4 text-[#FF6B00]" />
                <span>Madhu Nagar, Agra</span>
              </div>
              <span className="text-gray-300">•</span>
              <div className="flex items-center gap-1.5">
                <Award className="w-4 h-4 text-amber-500" />
                <span>Founder: <strong className="text-[#171717]">Dushyant Sikarwar</strong></span>
              </div>
            </div>

          </div>

          {/* Right Sleek Card Feature Column */}
          <div className="lg:col-span-5 relative mt-6 lg:mt-0">
            {/* Glowing Backdrop */}
            <div className="absolute -top-10 -right-10 w-64 h-64 bg-[#FF6B00] rounded-full blur-[100px] opacity-20 pointer-events-none" />

            {/* Main Sleek Card */}
            <div className="relative bg-white p-6 sm:p-7 rounded-[32px] shadow-2xl border border-gray-100 z-10">
              <div className="aspect-[4/5] bg-[#E4E3E0] rounded-2xl overflow-hidden mb-6 relative group border border-gray-100 shadow-inner">
                <img
                  src={heroImg}
                  alt="Dushyant Sikarwar Lead Faculty Agra"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                  loading="eager"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#171717] via-transparent to-transparent opacity-80" />
                <div className="absolute bottom-6 left-6 text-white">
                  <h3 className="text-2xl font-bold font-heading">Dushyant Sikarwar</h3>
                  <p className="text-sm opacity-80 font-medium">Founder & Lead Faculty</p>
                </div>
              </div>

              {/* Stats Grid */}
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-[#FFF9F5] p-4 rounded-2xl border border-[#FF6B00]/10">
                  <span className="text-2xl font-black text-[#FF6B00] block font-heading">1000+</span>
                  <span className="text-[10px] uppercase font-bold text-gray-500 tracking-wider">Students Taught</span>
                </div>
                <div className="bg-[#FFF9F5] p-4 rounded-2xl border border-[#FF6B00]/10">
                  <span className="text-2xl font-black text-[#FF6B00] block font-heading">Since 2020</span>
                  <span className="text-[10px] uppercase font-bold text-gray-500 tracking-wider">Teaching Excellence</span>
                </div>
              </div>
            </div>

            {/* Floating Achievement Card */}
            <div className="absolute -bottom-6 -left-6 bg-[#171717] text-white p-5 rounded-2xl shadow-2xl z-20 flex items-center gap-4 border border-neutral-800">
              <div className="w-12 h-12 bg-[#FF6B00] rounded-full flex items-center justify-center font-bold text-xl flex-shrink-0 shadow-lg">
                🏆
              </div>
              <div>
                <p className="font-bold text-sm leading-tight text-white">15+ Success Stories</p>
                <p className="text-[10px] text-gray-400 font-medium mt-0.5">Pursuing IITs & Medical Pathways</p>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
