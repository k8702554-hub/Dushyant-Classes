import React, { useState, useEffect } from 'react';
import { Phone, MessageCircle, Menu, X, Sparkles, GraduationCap, ChevronRight } from 'lucide-react';
import { INSTITUTE_INFO } from '../data/content';

interface NavbarProps {
  onOpenEnquiry: (subjectPref?: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenEnquiry }) => {
  const [isScrolled, setIsScrolled] = useState<boolean>(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  const [scrollProgress, setScrollProgress] = useState<number>(0);

  useEffect(() => {
    const handleScroll = () => {
      // Toggle compact navbar state
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }

      // Calculate scroll progress percentage
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        const progress = (window.scrollY / totalHeight) * 100;
        setScrollProgress(progress);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Subjects', href: '#subjects' },
    { name: 'Faculty', href: '#faculty' },
    { name: 'Results', href: '#results' },
    { name: 'Why Us', href: '#why-us' },
    { name: 'Methodology', href: '#methodology' },
    { name: 'Reviews', href: '#testimonials' },
    { name: 'FAQ', href: '#faq' },
    { name: 'Contact', href: '#contact' },
  ];

  const handleWhatsAppDirect = () => {
    const text = encodeURIComponent("Hello Dushyant Classes, I would like to know more about Class 9th & 10th admissions.");
    window.open(`https://wa.me/${INSTITUTE_INFO.whatsappNumber}?text=${text}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <>
      {/* Top Notification Bar */}
      <div className="bg-gradient-to-r from-orange-600 via-amber-600 to-orange-600 text-white text-xs sm:text-sm py-1.5 px-4 text-center font-medium flex items-center justify-center gap-2 shadow-inner">
        <span className="flex items-center gap-1 bg-white/20 px-2 py-0.5 rounded-full text-[11px] font-bold uppercase tracking-wider">
          <Sparkles className="w-3 h-3 text-amber-200 animate-spin" style={{ animationDuration: '4s' }} />
          Admissions Open
        </span>
        <span className="hidden sm:inline">Classes 9th & 10th Batch Starting Soon!</span>
        <span className="sm:hidden">New Batches 9th & 10th</span>
        <button 
          onClick={() => onOpenEnquiry()}
          className="underline hover:text-amber-200 font-bold ml-1 transition-colors cursor-pointer"
        >
          Book Free Demo →
        </button>
      </div>

      {/* Main Navigation Bar */}
      <header 
        className={`sticky top-0 z-50 transition-all duration-300 bg-white/75 backdrop-blur-md border-b border-[#FF6B00]/10 ${
          isScrolled ? 'py-3 shadow-sm' : 'py-4'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          
          {/* Logo Brand */}
          <a href="#" className="flex items-center gap-3 group">
            <div className="w-10 h-10 bg-[#FF6B00] rounded-lg flex items-center justify-center text-white shadow-md group-hover:scale-105 transition-transform">
              <span className="font-bold text-xl italic font-heading">D</span>
            </div>
            <div className="flex flex-col">
              <span className="font-black text-lg sm:text-xl tracking-tight leading-none text-[#171717] font-heading">
                DUSHYANT <span className="text-[#FF6B00]">CLASSES</span>
              </span>
              <span className="text-[10px] uppercase tracking-widest font-semibold text-gray-500 mt-0.5">
                Academic Excellence since 2020
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-6 xl:gap-8 text-sm font-semibold text-gray-600">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="hover:text-[#FF6B00] transition-colors"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Desktop Call To Action Buttons */}
          <div className="hidden lg:flex items-center gap-3">
            <button
              onClick={handleWhatsAppDirect}
              className="flex items-center gap-2 px-3.5 py-2 text-sm font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-full hover:bg-emerald-100 transition-all cursor-pointer"
              title="Talk on WhatsApp"
            >
              <MessageCircle className="w-4 h-4 text-emerald-600 fill-emerald-600/20" />
              <span>WhatsApp</span>
            </button>

            <button
              onClick={() => onOpenEnquiry()}
              className="bg-[#171717] text-white px-5 py-2.5 rounded-full text-sm font-bold hover:bg-[#FF6B00] transition-colors flex items-center gap-2 cursor-pointer"
            >
              <span>Enquire Now</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          {/* Mobile Hamburger Toggle */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              onClick={handleWhatsAppDirect}
              className="p-2 rounded-xl text-emerald-600 bg-emerald-50 border border-emerald-200 hover:bg-emerald-100 transition-all"
              aria-label="WhatsApp enquiry"
            >
              <MessageCircle className="w-5 h-5 fill-emerald-600/20" />
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl text-gray-800 bg-orange-50 border border-orange-200 hover:bg-orange-100 transition-all"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6 text-orange-600" /> : <Menu className="w-6 h-6 text-gray-800" />}
            </button>
          </div>
        </div>

        {/* Scroll Progress Line Indicator */}
        <div 
          className="absolute bottom-0 left-0 h-[2.5px] bg-gradient-to-r from-orange-500 via-amber-500 to-orange-600 transition-all duration-150"
          style={{ width: `${scrollProgress}%` }}
        />
      </header>

      {/* Mobile Drawer Navigation Menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden bg-black/60 backdrop-blur-sm flex justify-end">
          <div className="w-4/5 max-w-sm bg-white h-full shadow-2xl p-6 flex flex-col justify-between overflow-y-auto animate-in slide-in-from-right duration-300">
            <div>
              <div className="flex items-center justify-between pb-6 border-b border-gray-100">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-lg bg-orange-600 text-white flex items-center justify-center font-bold">
                    <GraduationCap className="w-5 h-5" />
                  </div>
                  <span className="font-bold text-lg font-heading text-gray-900">Dushyant Classes</span>
                </div>
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-2 text-gray-500 hover:text-gray-900 rounded-lg"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              <div className="py-6 flex flex-col gap-2">
                {navLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="px-4 py-2.5 rounded-xl font-semibold text-gray-800 hover:bg-orange-50 hover:text-orange-600 transition-all flex items-center justify-between"
                  >
                    <span>{link.name}</span>
                    <ChevronRight className="w-4 h-4 text-gray-400" />
                  </a>
                ))}
              </div>
            </div>

            <div className="pt-6 border-t border-gray-100 flex flex-col gap-3">
              <a
                href={`tel:${INSTITUTE_INFO.phone}`}
                className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl font-bold bg-gray-100 text-gray-800 hover:bg-gray-200 transition-all text-sm"
              >
                <Phone className="w-4 h-4 text-orange-600" />
                <span>Call {INSTITUTE_INFO.phone}</span>
              </a>

              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  handleWhatsAppDirect();
                }}
                className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl font-bold text-emerald-800 bg-emerald-100 hover:bg-emerald-200 transition-all text-sm"
              >
                <MessageCircle className="w-4 h-4 text-emerald-600 fill-emerald-600/20" />
                <span>Talk on WhatsApp</span>
              </button>

              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenEnquiry();
                }}
                className="w-full py-3 px-4 rounded-xl font-bold text-white bg-gradient-to-r from-orange-500 to-amber-600 shadow-md orange-glow-sm text-sm"
              >
                Join Dushyant Classes
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
