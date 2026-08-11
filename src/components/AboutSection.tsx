import React from 'react';
import { CheckCircle2, Award, Target, Sparkles, BookOpen, Compass, ArrowRight } from 'lucide-react';
import { INSTITUTE_INFO } from '../data/content';
import classroomImg from '../assets/images/classroom_learning_1786460737188.jpg';

interface AboutSectionProps {
  onOpenEnquiry: () => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ onOpenEnquiry }) => {
  const pillars = [
    { title: 'Conceptual Clarity', desc: 'Focus on understanding core principles deeply instead of mechanical answer memorization.' },
    { title: 'Regular Practice', desc: 'Handpicked daily assignment sheets and chapter-wise numericals for speed & accuracy.' },
    { title: 'Dedicated Doubt Solving', desc: 'Open classroom atmosphere where every student is encouraged to ask questions freely.' },
    { title: 'Exam Preparation', desc: 'Targeted test series and answer-writing strategies tailored to CBSE & school exams.' },
    { title: 'Individual Attention', desc: 'Monitored student progress with personalized feedback for every single learner.' },
    { title: 'Strong Fundamentals', desc: 'Building the fundamental grit required for Class 11-12 competitive goals like IIT, NEET & Defence.' },
  ];

  return (
    <section id="about" className="py-20 relative bg-[#FFF9F5] overflow-hidden">
      
      {/* Decorative Orbs */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-orange-100/50 rounded-full blur-3xl pointer-events-none -z-10 -translate-y-1/2" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header Badge */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-100 text-orange-900 text-xs sm:text-sm font-bold mb-4">
            <Sparkles className="w-4 h-4 text-orange-600" />
            <span>About Dushyant Classes</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-gray-900 tracking-tight font-heading leading-tight">
            More Than Classes. <br className="hidden sm:inline" />
            <span className="orange-text-gradient">We Build Strong Foundations.</span>
          </h2>
          <p className="mt-4 text-lg text-gray-600 font-medium">
            Helping Class 9th & 10th students in Madhu Nagar, Agra master Mathematics, Science, English, and Social Science since 2020.
          </p>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Image with Stats Overlay */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
              <img
                src={classroomImg}
                alt="Interactive learning at Dushyant Classes Agra"
                className="w-full h-[420px] object-cover hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-6 text-white">
                <span className="text-xs font-bold text-orange-300 uppercase tracking-wider">Faculty & Founder</span>
                <p className="text-xl font-bold font-heading">Dushyant Sikarwar</p>
                <p className="text-xs text-gray-300">Personally mentoring every batch with care & academic rigour</p>
              </div>
            </div>

            {/* Stat Floater */}
            <div className="absolute -bottom-6 -right-4 glass-card p-4 rounded-2xl shadow-xl border border-orange-200 hidden sm:block">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-orange-500 text-white flex items-center justify-center font-bold">
                  <Award className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-lg font-black text-gray-900">1000+ Taught</div>
                  <div className="text-xs text-gray-500 font-semibold">Since 2020 in Agra</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Story & Key Pillars */}
          <div className="lg:col-span-7 flex flex-col space-y-6">
            
            <div className="space-y-4 text-gray-700 leading-relaxed font-medium">
              <p className="text-lg text-gray-900 font-semibold">
                At <strong className="text-orange-600">Dushyant Classes</strong>, we believe that Class 9th and 10th are the crucial building blocks of a student’s academic life.
              </p>
              <p>
                Founded in 2020 by <strong className="text-gray-900">Dushyant Sikarwar</strong>, our institute provides personal, structured, and exam-focused teaching that bridges the gap between textbook theory and deep conceptual understanding.
              </p>
              <p>
                Over <strong className="text-gray-900">1000+ students</strong> have been guided through our classrooms. Many of our alumni have gone on to build strong foundations for competitive career pathways in <strong className="text-orange-600">IIT-JEE, Medical Entrance, Defence Services, and Top Universities</strong>.
              </p>
            </div>

            {/* 6 Core Pillars Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
              {pillars.map((pillar, idx) => (
                <div 
                  key={idx}
                  className="bg-white p-4 rounded-2xl border border-orange-100 hover:border-orange-300 shadow-xs hover:shadow-md transition-all flex items-start gap-3"
                >
                  <div className="p-1.5 rounded-lg bg-orange-100 text-orange-600 mt-0.5 flex-shrink-0">
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-gray-900">{pillar.title}</h4>
                    <p className="text-xs text-gray-600 mt-0.5 leading-snug">{pillar.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Action CTA */}
            <div className="pt-4 flex items-center gap-4">
              <button
                onClick={onOpenEnquiry}
                className="flex items-center gap-2 px-6 py-3.5 text-sm font-bold text-white bg-gradient-to-r from-orange-500 to-amber-600 rounded-xl hover:opacity-95 shadow-md orange-glow-sm cursor-pointer hover:scale-[1.02] transition-all"
              >
                <span>Book a Demo Session</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
