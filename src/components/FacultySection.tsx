import React from 'react';
import { UserCheck, Award, Sparkles, GraduationCap, Check, HeartHandshake, PhoneCall, MessageCircle } from 'lucide-react';
import { INSTITUTE_INFO } from '../data/content';
import facultyImg from '../assets/images/faculty_dushyant_1786460722397.jpg';

interface FacultySectionProps {
  onOpenEnquiry: () => void;
}

export const FacultySection: React.FC<FacultySectionProps> = ({ onOpenEnquiry }) => {
  return (
    <section id="faculty" className="py-20 relative bg-white border-t border-orange-100 overflow-hidden">
      
      {/* Background Decorative Soft Glow */}
      <div className="absolute top-1/3 right-0 w-80 h-80 bg-orange-100/60 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-100 text-orange-900 text-xs sm:text-sm font-bold mb-3">
            <UserCheck className="w-4 h-4 text-orange-600" />
            <span>Meet Your Educator</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-gray-900 tracking-tight font-heading">
            Dedicated Mentorship By <span className="orange-text-gradient">Dushyant Sikarwar</span>
          </h2>
          <p className="mt-3 text-base text-gray-600 font-medium">
            Founder & Lead Faculty personally guiding Class 9th & 10th students with passion, patience, and proven academic methods.
          </p>
        </div>

        {/* Profile Grid */}
        <div className="bg-[#FFF9F5] rounded-3xl border border-orange-200/80 p-6 sm:p-10 lg:p-12 shadow-xl relative overflow-hidden">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            
            {/* Left: Faculty Portrait with Floating Symbol Badges */}
            <div className="lg:col-span-5 relative flex justify-center">
              
              <div className="relative max-w-xs sm:max-w-sm w-full">
                
                {/* Image Frame Shadow */}
                <div className="absolute -inset-3 bg-gradient-to-tr from-orange-500 via-amber-400 to-orange-600 rounded-3xl blur-md opacity-30" />

                <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white bg-white">
                  <img
                    src={facultyImg}
                    alt="Dushyant Sikarwar - Founder & Faculty at Dushyant Classes Agra"
                    className="w-full h-[380px] sm:h-[420px] object-cover object-top hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                    loading="lazy"
                  />
                  
                  {/* Name Overlay */}
                  <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-5 text-white">
                    <div className="text-xl font-bold font-heading">Dushyant Sikarwar</div>
                    <div className="text-xs text-orange-300 font-semibold uppercase tracking-wider">Founder & Lead Educator</div>
                  </div>
                </div>

                {/* Floating Math Symbol Badge around Portrait */}
                <div className="absolute -top-4 -right-4 glass-card px-3.5 py-2 rounded-xl shadow-md border border-orange-200 flex items-center gap-2 animate-float-slow">
                  <span className="text-orange-600 font-bold font-serif text-lg">π</span>
                  <span className="text-xs font-bold text-gray-800">Maths Expert</span>
                </div>

                {/* Floating Science Symbol Badge */}
                <div className="absolute -bottom-4 -left-4 glass-card px-3.5 py-2 rounded-xl shadow-md border border-orange-200 flex items-center gap-2 animate-float-reverse">
                  <span className="text-amber-600 font-bold text-lg">⚛</span>
                  <span className="text-xs font-bold text-gray-800">Science Guide</span>
                </div>

              </div>

            </div>

            {/* Right: Faculty Biography & Philosophy */}
            <div className="lg:col-span-7 space-y-6">
              
              <div className="flex flex-wrap items-center gap-3">
                <span className="px-3 py-1 rounded-full bg-orange-100 text-orange-800 text-xs font-bold uppercase tracking-wider">
                  Experienced Faculty Since 2020
                </span>
                <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold uppercase tracking-wider">
                  1000+ Students Mentored
                </span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-extrabold text-gray-900 font-heading">
                “Every student has immense potential when taught with clarity and patience.”
              </h3>

              <p className="text-gray-700 leading-relaxed font-medium">
                Dushyant Sikarwar founded <strong className="text-gray-900">Dushyant Classes</strong> in 2020 with a single mission: to eliminate school exam anxiety and replace it with genuine conceptual confidence. By personally teaching Mathematics, Science, English, and Social Science, he ensures that no topic is rushed and no doubt goes unanswered.
              </p>

              {/* Mentorship Highlights */}
              <div className="space-y-3 pt-2">
                {[
                  'Personalized attention adapted to individual student strengths and weaknesses',
                  'Step-by-step simplification of complex mathematical theorems & physics numericals',
                  'Structured test series and answer-presentation drills for CBSE Board preparation',
                  'Direct parent-faculty communication and regular student performance tracking'
                ].map((item, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <div className="p-1 rounded-full bg-orange-500 text-white mt-0.5 flex-shrink-0">
                      <Check className="w-3.5 h-3.5 stroke-[3]" />
                    </div>
                    <span className="text-sm font-semibold text-gray-800">{item}</span>
                  </div>
                ))}
              </div>

              {/* Direct Connect Buttons */}
              <div className="pt-4 flex flex-wrap items-center gap-4">
                <button
                  onClick={onOpenEnquiry}
                  className="px-6 py-3 rounded-xl bg-gradient-to-r from-orange-500 to-amber-600 text-white font-bold text-sm shadow-md orange-glow-sm hover:opacity-95 transition-all cursor-pointer"
                >
                  Schedule Faculty Interaction
                </button>

                <a
                  href={`tel:${INSTITUTE_INFO.phone}`}
                  className="flex items-center gap-2 px-5 py-3 rounded-xl bg-white border border-orange-200 text-gray-800 font-bold text-sm hover:bg-orange-50 transition-all"
                >
                  <PhoneCall className="w-4 h-4 text-orange-600" />
                  <span>Call 08126533784</span>
                </a>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
