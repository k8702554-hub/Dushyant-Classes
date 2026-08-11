import React from 'react';
import { MapPin, Phone, MessageCircle, Navigation, Clock, Mail, ExternalLink, Sparkles, User } from 'lucide-react';
import { INSTITUTE_INFO } from '../data/content';

interface ContactSectionProps {
  onOpenEnquiry: () => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ onOpenEnquiry }) => {
  const handleWhatsAppDirect = () => {
    const text = encodeURIComponent("Hello Dushyant Classes, I would like to visit the center or enquire about admissions.");
    window.open(`https://wa.me/${INSTITUTE_INFO.whatsappNumber}?text=${text}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="contact" className="py-20 relative bg-white border-t border-orange-100 overflow-hidden">
      
      {/* Background Soft Glow */}
      <div className="absolute top-1/3 right-0 w-96 h-96 bg-orange-100/50 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-100 text-orange-900 text-xs sm:text-sm font-bold mb-3">
            <MapPin className="w-4 h-4 text-orange-600" />
            <span>Visit Our Campus</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-gray-900 tracking-tight font-heading">
            Contact & <span className="orange-text-gradient">Location</span>
          </h2>
          <p className="mt-3 text-base sm:text-lg text-gray-600 font-medium">
            We invite parents and prospective 9th & 10th grade students to visit our campus in Madhu Nagar, Agra.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          
          {/* Left Column: Contact Details Cards */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
            
            <div className="bg-[#FFF9F5] p-8 rounded-3xl border border-orange-200/80 shadow-md space-y-6">
              
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-orange-600">Coaching Institute</span>
                <h3 className="text-2xl font-black text-gray-900 font-heading">{INSTITUTE_INFO.name}</h3>
                <p className="text-xs text-gray-500 font-semibold mt-0.5">Classes 9th & 10th • Agra</p>
              </div>

              {/* Faculty Info */}
              <div className="flex items-start gap-3.5 pt-2 border-t border-orange-100">
                <div className="w-10 h-10 rounded-xl bg-orange-100 text-orange-600 flex items-center justify-center flex-shrink-0 font-bold">
                  <User className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs text-gray-500 font-semibold">Founder & Faculty</div>
                  <div className="text-sm font-bold text-gray-900">{INSTITUTE_INFO.founder}</div>
                  <div className="text-xs text-orange-700 font-medium">Teaching Since {INSTITUTE_INFO.since}</div>
                </div>
              </div>

              {/* Address */}
              <div className="flex items-start gap-3.5 pt-2 border-t border-orange-100">
                <div className="w-10 h-10 rounded-xl bg-orange-100 text-orange-600 flex items-center justify-center flex-shrink-0 font-bold">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs text-gray-500 font-semibold">Address</div>
                  <div className="text-sm font-bold text-gray-900 leading-snug">
                    {INSTITUTE_INFO.location}
                  </div>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-start gap-3.5 pt-2 border-t border-orange-100">
                <div className="w-10 h-10 rounded-xl bg-orange-100 text-orange-600 flex items-center justify-center flex-shrink-0 font-bold">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs text-gray-500 font-semibold">Contact / WhatsApp</div>
                  <a href={`tel:${INSTITUTE_INFO.phone}`} className="text-base font-extrabold text-orange-600 hover:underline">
                    {INSTITUTE_INFO.phone}
                  </a>
                </div>
              </div>

              {/* Operational Hours */}
              <div className="flex items-start gap-3.5 pt-2 border-t border-orange-100">
                <div className="w-10 h-10 rounded-xl bg-orange-100 text-orange-600 flex items-center justify-center flex-shrink-0 font-bold">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs text-gray-500 font-semibold">Coaching Hours</div>
                  <div className="text-sm font-bold text-gray-900">Monday - Saturday</div>
                  <div className="text-xs text-gray-600">Morning & Evening Batches Available</div>
                </div>
              </div>

            </div>

            {/* CTAs */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                onClick={handleWhatsAppDirect}
                className="py-3.5 px-5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow-md flex items-center justify-center gap-2 cursor-pointer transition-all"
              >
                <MessageCircle className="w-4 h-4 fill-white/20" />
                <span>Chat on WhatsApp</span>
              </button>

              <a
                href={INSTITUTE_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="py-3.5 px-5 rounded-2xl bg-orange-50 hover:bg-orange-100 text-orange-700 border border-orange-300 font-bold text-sm shadow-xs flex items-center justify-center gap-2 transition-all"
              >
                <Navigation className="w-4 h-4 text-orange-600" />
                <span>Get Directions</span>
              </a>
            </div>

          </div>

          {/* Right Column: Google Maps Embed Frame */}
          <div className="lg:col-span-7 h-[420px] lg:h-auto min-h-[380px] rounded-3xl overflow-hidden shadow-xl border-4 border-white bg-gray-100 relative">
            <iframe
              title="Dushyant Classes Map Location Agra"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3549.9723223838234!2d78.0043629!3d27.1377259!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x397476a4d0c037b5%3A0xbb186cc2561062b1!2sDushyant%20Classes!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={false}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-full grayscale-[0.1] contrast-[1.05]"
            />

            {/* Map Overlay Button */}
            <div className="absolute bottom-4 left-4 right-4 sm:right-auto glass-card p-3 rounded-2xl shadow-lg border border-orange-200 flex items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <MapPin className="w-5 h-5 text-orange-600" />
                <span className="text-xs font-bold text-gray-900">Madhu Nagar, Gurdwara Road, Agra</span>
              </div>
              <a
                href={INSTITUTE_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-bold text-orange-600 hover:underline flex items-center gap-1"
              >
                <span>Open Map</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
