import React, { useState } from 'react';
import { FloatingSymbols } from './components/FloatingSymbols';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { StatsCounter } from './components/StatsCounter';
import { AboutSection } from './components/AboutSection';
import { FacultySection } from './components/FacultySection';
import { SubjectsSection } from './components/SubjectsSection';
import { AchieversSection } from './components/AchieversSection';
import { FeaturesSection } from './components/FeaturesSection';
import { MethodologyTimeline } from './components/MethodologyTimeline';
import { TestimonialsSection } from './components/TestimonialsSection';
import { AdmissionCountdown } from './components/AdmissionCountdown';
import { FaqAccordion } from './components/FaqAccordion';
import { MotivationalSection } from './components/MotivationalSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { EnquiryModal } from './components/EnquiryModal';
import { StickyWhatsApp } from './components/StickyWhatsApp';
import { CustomCursor } from './components/CustomCursor';

export default function App() {
  const [isEnquiryOpen, setIsEnquiryOpen] = useState<boolean>(false);
  const [enquirySubjectPref, setEnquirySubjectPref] = useState<string>('All Subjects');

  const handleOpenEnquiry = (subjectPref: string = 'All Subjects') => {
    setEnquirySubjectPref(subjectPref);
    setIsEnquiryOpen(true);
  };

  const handleCloseEnquiry = () => {
    setIsEnquiryOpen(false);
  };

  return (
    <div className="min-h-screen bg-[#FFF9F5] text-[#171717] relative selection:bg-orange-500 selection:text-white">
      
      {/* Floating Educational Background System (GSAP) */}
      <FloatingSymbols />

      {/* Custom Desktop Pointer Cursor */}
      <CustomCursor />

      {/* Main Navigation Header */}
      <Navbar onOpenEnquiry={handleOpenEnquiry} />

      {/* Page Sections */}
      <main>
        <HeroSection onOpenEnquiry={handleOpenEnquiry} />
        
        <StatsCounter />
        
        <AboutSection onOpenEnquiry={() => handleOpenEnquiry()} />
        
        <SubjectsSection onOpenEnquiry={handleOpenEnquiry} />
        
        <FacultySection onOpenEnquiry={() => handleOpenEnquiry()} />
        
        <AchieversSection onOpenEnquiry={() => handleOpenEnquiry()} />
        
        <FeaturesSection onOpenEnquiry={() => handleOpenEnquiry()} />
        
        <MethodologyTimeline onOpenEnquiry={() => handleOpenEnquiry()} />
        
        <TestimonialsSection />
        
        <AdmissionCountdown onOpenEnquiry={() => handleOpenEnquiry()} />
        
        <FaqAccordion />
        
        <MotivationalSection onOpenEnquiry={() => handleOpenEnquiry()} />
        
        <ContactSection onOpenEnquiry={() => handleOpenEnquiry()} />
      </main>

      {/* Footer */}
      <Footer />

      {/* Persistent WhatsApp Floating Button */}
      <StickyWhatsApp />

      {/* Admission Enquiry Modal */}
      <EnquiryModal
        isOpen={isEnquiryOpen}
        onClose={handleCloseEnquiry}
        defaultSubject={enquirySubjectPref}
      />

    </div>
  );
}
