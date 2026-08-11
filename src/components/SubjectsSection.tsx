import React, { useState } from 'react';
import { Calculator, Atom, BookOpen, Globe, ArrowRight, CheckCircle2, Sparkles, X, ChevronRight, BookCheck } from 'lucide-react';
import { SUBJECTS_DATA, Subject, INSTITUTE_INFO } from '../data/content';

interface SubjectsSectionProps {
  onOpenEnquiry: (subjectPref?: string) => void;
}

export const SubjectsSection: React.FC<SubjectsSectionProps> = ({ onOpenEnquiry }) => {
  const [selectedSubject, setSelectedSubject] = useState<Subject | null>(null);

  const getSubjectIcon = (iconName: string) => {
    switch (iconName) {
      case 'Calculator':
        return <Calculator className="w-8 h-8 text-orange-600" />;
      case 'Atom':
        return <Atom className="w-8 h-8 text-amber-600" />;
      case 'BookOpen':
        return <BookOpen className="w-8 h-8 text-orange-600" />;
      case 'Globe':
        return <Globe className="w-8 h-8 text-amber-600" />;
      default:
        return <BookCheck className="w-8 h-8 text-orange-600" />;
    }
  };

  const getSymbolBadge = (id: string) => {
    switch (id) {
      case 'maths':
        return 'π / √ / ∑';
      case 'science':
        return '⚛ / H₂O / ⚡';
      case 'english':
        return 'A B C / “ ”';
      case 'sst':
        return '🌍 / 🏛️ / 📜';
      default:
        return '📚';
    }
  };

  return (
    <section id="subjects" className="py-20 relative bg-[#FFF9F5] overflow-hidden">
      
      {/* Background Subtle Gradient */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-orange-100/40 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-100 text-orange-900 text-xs sm:text-sm font-bold mb-3">
            <Sparkles className="w-4 h-4 text-orange-600" />
            <span>4 Core Subjects Covered</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-gray-900 tracking-tight font-heading">
            Comprehensive Learning For <span className="orange-text-gradient">Class 9th & 10th</span>
          </h2>
          <p className="mt-3 text-base sm:text-lg text-gray-600 font-medium">
            Master every fundamental subject with tailored syllabus coverage, NCERT mastery, and regular problem-solving practice.
          </p>
        </div>

        {/* 4 Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {SUBJECTS_DATA.map((subject) => (
            <div
              key={subject.id}
              className="group relative bg-white rounded-3xl p-7 border border-orange-100 hover:border-orange-300 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-2 flex flex-col justify-between overflow-hidden"
            >
              {/* Top Subtle Hover Gradient Overlay */}
              <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-orange-500 to-amber-500 opacity-0 group-hover:opacity-100 transition-opacity" />

              <div>
                {/* Header Row: Icon & Symbol Tag */}
                <div className="flex items-center justify-between mb-6">
                  <div className="w-14 h-14 rounded-2xl bg-orange-50 group-hover:bg-orange-100 border border-orange-200/80 flex items-center justify-center transition-all duration-300 group-hover:scale-110">
                    {getSubjectIcon(subject.iconName)}
                  </div>
                  <span className="text-xs font-mono font-bold px-2.5 py-1 rounded-lg bg-orange-50 text-orange-700 border border-orange-200/60">
                    {getSymbolBadge(subject.id)}
                  </span>
                </div>

                {/* Subject Title */}
                <h3 className="text-2xl font-black text-gray-900 font-heading group-hover:text-orange-600 transition-colors mb-2">
                  {subject.name}
                </h3>

                {/* Description */}
                <p className="text-sm text-gray-600 font-medium leading-relaxed mb-6">
                  {subject.description}
                </p>

                {/* Key Bullet Highlights */}
                <div className="space-y-2.5 mb-6 border-t border-orange-100 pt-4">
                  {subject.highlights.slice(0, 3).map((hl, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs font-semibold text-gray-800">
                      <CheckCircle2 className="w-3.5 h-3.5 text-orange-600 mt-0.5 flex-shrink-0" />
                      <span>{hl}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Card Footer Actions */}
              <div className="pt-4 border-t border-gray-100 flex items-center justify-between gap-2">
                <button
                  onClick={() => setSelectedSubject(subject)}
                  className="text-xs font-bold text-gray-700 hover:text-orange-600 transition-colors flex items-center gap-1 cursor-pointer"
                >
                  <span>Syllabus Focus</span>
                  <ChevronRight className="w-3.5 h-3.5 text-orange-500" />
                </button>

                <button
                  onClick={() => onOpenEnquiry(subject.name)}
                  className="p-2.5 rounded-xl bg-orange-50 text-orange-600 group-hover:bg-orange-600 group-hover:text-white transition-all cursor-pointer shadow-xs"
                  title={`Enquire for ${subject.name}`}
                >
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </button>
              </div>

            </div>
          ))}
        </div>

        {/* Modal for Detailed Syllabus Breakdown */}
        {selectedSubject && (
          <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-200">
            <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-orange-200 relative max-h-[90vh] overflow-y-auto">
              
              <button
                onClick={() => setSelectedSubject(null)}
                className="absolute top-5 right-5 p-2 rounded-full hover:bg-gray-100 text-gray-500 hover:text-gray-900 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-2xl bg-orange-100 text-orange-600 flex items-center justify-center font-bold">
                  {getSubjectIcon(selectedSubject.iconName)}
                </div>
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-orange-600">Class 9th & 10th Syllabus</span>
                  <h3 className="text-2xl font-black text-gray-900 font-heading">{selectedSubject.name}</h3>
                </div>
              </div>

              <p className="text-sm text-gray-600 mb-6 font-medium leading-relaxed">
                {selectedSubject.description}
              </p>

              {/* Topics Breakdown */}
              <div className="space-y-4">
                <h4 className="text-xs font-bold uppercase tracking-wider text-gray-900">Key Chapter Modules Covered</h4>
                <div className="space-y-2">
                  {selectedSubject.syllabusTopics.map((topic, idx) => (
                    <div key={idx} className="p-3 rounded-xl bg-orange-50/80 border border-orange-100 text-xs font-semibold text-gray-800 flex items-center gap-2.5">
                      <div className="w-5 h-5 rounded-md bg-orange-500 text-white flex items-center justify-center text-[10px] font-bold">
                        {idx + 1}
                      </div>
                      <span>{topic}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action */}
              <div className="mt-8 pt-6 border-t border-gray-100 flex gap-3">
                <button
                  onClick={() => {
                    const subj = selectedSubject.name;
                    setSelectedSubject(null);
                    onOpenEnquiry(subj);
                  }}
                  className="w-full py-3 px-4 rounded-xl font-bold text-white bg-gradient-to-r from-orange-500 to-amber-600 shadow-md orange-glow-sm text-sm hover:opacity-95 cursor-pointer transition-all"
                >
                  Enquire for {selectedSubject.name} Coaching
                </button>
              </div>

            </div>
          </div>
        )}

      </div>
    </section>
  );
};
