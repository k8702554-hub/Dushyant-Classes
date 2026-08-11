import React from 'react';
import { GraduationCap, MessageCircle, Phone, MapPin, ArrowUp, Heart } from 'lucide-react';
import { INSTITUTE_INFO } from '../data/content';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navLinks = [
    { name: 'Home', href: '#' },
    { name: 'About Us', href: '#about' },
    { name: 'Core Subjects', href: '#subjects' },
    { name: 'Faculty Profile', href: '#faculty' },
    { name: 'Academic Results', href: '#results' },
    { name: 'Methodology', href: '#methodology' },
    { name: 'Student Reviews', href: '#testimonials' },
    { name: 'FAQ', href: '#faq' },
    { name: 'Contact & Map', href: '#contact' },
  ];

  return (
    <footer className="bg-[#171717] text-white border-t border-neutral-800 relative pt-16 pb-12 overflow-hidden">
      
      {/* Decorative Glow */}
      <div className="absolute top-0 right-1/3 w-96 h-96 bg-orange-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-neutral-800">
          
          {/* Brand Info */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-orange-600 flex items-center justify-center text-white font-bold">
                <GraduationCap className="w-6 h-6" />
              </div>
              <span className="text-2xl font-black font-heading tracking-tight text-white">
                DUSHYANT <span className="text-orange-500">CLASSES</span>
              </span>
            </div>

            <p className="text-neutral-400 text-sm leading-relaxed max-w-sm">
              Empowering Class 9th and 10th students in Agra with strong academic foundations in Mathematics, Science, English, and Social Science since 2020.
            </p>

            <div className="pt-2 flex items-center gap-2 text-xs font-semibold text-orange-400">
              <span>Founder & Faculty:</span>
              <strong className="text-white">{INSTITUTE_INFO.founder}</strong>
            </div>

            {/* Subjects Tags */}
            <div className="flex flex-wrap gap-2 pt-2">
              {INSTITUTE_INFO.subjectsOffered.map((subj) => (
                <span key={subj} className="bg-[#FFF1E6] text-[#FF6B00] px-3 py-1 rounded-md text-xs font-bold border border-[#FF6B00]/10">
                  {subj}
                </span>
              ))}
            </div>
          </div>

          {/* Navigation Links */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-sm font-bold uppercase tracking-wider text-orange-400 font-heading">
              Quick Navigation
            </h4>
            <ul className="space-y-2 text-sm text-neutral-400">
              {navLinks.slice(0, 5).map((link) => (
                <li key={link.name}>
                  <a href={link.href} className="hover:text-orange-400 transition-colors">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* More Links & Contact */}
          <div className="lg:col-span-4 space-y-4">
            <h4 className="text-sm font-bold uppercase tracking-wider text-orange-400 font-heading">
              Agra Campus Address
            </h4>

            <div className="space-y-2 text-xs text-neutral-300 leading-relaxed">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-orange-500 flex-shrink-0 mt-0.5" />
                <span>{INSTITUTE_INFO.location}</span>
              </div>

              <div className="flex items-center gap-2 pt-1">
                <Phone className="w-4 h-4 text-orange-500 flex-shrink-0" />
                <span>Phone / WhatsApp: <strong className="text-white">{INSTITUTE_INFO.phone}</strong></span>
              </div>
            </div>

            {/* WhatsApp Direct Action */}
            <div className="pt-2">
              <a
                href={`https://wa.me/${INSTITUTE_INFO.whatsappNumber}?text=Hello%20Dushyant%20Classes,%20I%20would%20like%20to%20enquire%20about%20admissions.`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs transition-colors shadow-sm"
              >
                <MessageCircle className="w-4 h-4 fill-white/20" />
                <span>Chat on WhatsApp ({INSTITUTE_INFO.phone})</span>
              </a>
            </div>
          </div>

        </div>

        {/* Bottom Copyright & Scroll to Top */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-500 font-medium">
          <div>
            © {new Date().getFullYear()} {INSTITUTE_INFO.name}. All rights reserved. Madhu Nagar, Agra, UP.
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={scrollToTop}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-neutral-800 hover:bg-neutral-700 text-neutral-300 transition-colors cursor-pointer"
            >
              <span>Back to top</span>
              <ArrowUp className="w-3.5 h-3.5 text-orange-500" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};
