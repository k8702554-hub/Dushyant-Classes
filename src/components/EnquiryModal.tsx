import React, { useState, useEffect } from 'react';
import { X, Send, Sparkles, MessageCircle, CheckCircle2, Phone } from 'lucide-react';
import confetti from 'canvas-confetti';
import { INSTITUTE_INFO } from '../data/content';

interface EnquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultSubject?: string;
}

export const EnquiryModal: React.FC<EnquiryModalProps> = ({ isOpen, onClose, defaultSubject = 'All Subjects' }) => {
  const [studentName, setStudentName] = useState<string>('');
  const [parentName, setParentName] = useState<string>('');
  const [selectedClass, setSelectedClass] = useState<string>('Class 10th');
  const [selectedSubject, setSelectedSubject] = useState<string>(defaultSubject);
  const [phone, setPhone] = useState<string>('');
  const [message, setMessage] = useState<string>('');

  useEffect(() => {
    if (defaultSubject) {
      setSelectedSubject(defaultSubject);
    }
  }, [defaultSubject]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Trigger celebratory confetti
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#FF6B00', '#FF8A00', '#FFF1E6', '#10B981']
    });

    // Format WhatsApp message cleanly as specified in guidelines
    const formattedText = `Hello Dushyant Classes,

I would like to enquire about admission.

Student Name: ${studentName || 'Not specified'}
Parent Name: ${parentName || 'Not specified'}
Class: ${selectedClass}
Subject: ${selectedSubject}
Phone: ${phone || 'Not specified'}
Message: ${message || 'I am interested in joining Dushyant Classes.'}`;

    const encodedText = encodeURIComponent(formattedText);
    const whatsappUrl = `https://wa.me/${INSTITUTE_INFO.whatsappNumber}?text=${encodedText}`;

    // Open WhatsApp in a new window/tab
    setTimeout(() => {
      window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
      onClose();
    }, 300);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-orange-200 relative my-8">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full hover:bg-orange-50 text-gray-500 hover:text-gray-900 transition-colors cursor-pointer"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="flex items-center gap-3 mb-6">
          <div className="w-11 h-11 rounded-2xl bg-orange-100 text-orange-600 flex items-center justify-center font-bold">
            <Sparkles className="w-6 h-6" />
          </div>
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-orange-600">Quick Admission Enquiry</span>
            <h3 className="text-2xl font-black text-gray-900 font-heading">Join Dushyant Classes</h3>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Student Name */}
            <div>
              <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">
                Student Name *
              </label>
              <input
                type="text"
                required
                placeholder="e.g. Rahul Sharma"
                value={studentName}
                onChange={(e) => setStudentName(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-[#FFF9F5] border border-orange-200 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-orange-500"
              />
            </div>

            {/* Parent Name */}
            <div>
              <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">
                Parent Name
              </label>
              <input
                type="text"
                placeholder="e.g. Mr. Sharma"
                value={parentName}
                onChange={(e) => setParentName(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-[#FFF9F5] border border-orange-200 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-orange-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Class Selection */}
            <div>
              <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">
                Class *
              </label>
              <select
                value={selectedClass}
                onChange={(e) => setSelectedClass(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-[#FFF9F5] border border-orange-200 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-orange-500"
              >
                <option value="Class 9th">Class 9th</option>
                <option value="Class 10th">Class 10th</option>
                <option value="Class 9th & 10th Foundation">Both 9th & 10th</option>
              </select>
            </div>

            {/* Primary Subject */}
            <div>
              <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">
                Primary Subject Focus
              </label>
              <select
                value={selectedSubject}
                onChange={(e) => setSelectedSubject(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-[#FFF9F5] border border-orange-200 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-orange-500"
              >
                <option value="All Subjects (Maths, Sci, Eng, SST)">All Core Subjects</option>
                <option value="Mathematics">Mathematics</option>
                <option value="Science">Science</option>
                <option value="English">English</option>
                <option value="Social Science (SST)">Social Science (SST)</option>
              </select>
            </div>
          </div>

          {/* Phone Number */}
          <div>
            <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">
              WhatsApp / Phone Number *
            </label>
            <input
              type="tel"
              required
              placeholder="e.g. 9876543210"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl bg-[#FFF9F5] border border-orange-200 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-orange-500"
            />
          </div>

          {/* Additional Message */}
          <div>
            <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">
              Message / Specific Question
            </label>
            <textarea
              rows={2}
              placeholder="Any specific batch timings or queries?"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl bg-[#FFF9F5] border border-orange-200 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-orange-500 resize-none"
            />
          </div>

          {/* Direct Submit Action */}
          <div className="pt-2">
            <button
              type="submit"
              className="w-full py-3.5 px-6 rounded-2xl bg-gradient-to-r from-emerald-600 via-emerald-500 to-teal-600 text-white font-black text-sm shadow-lg hover:opacity-95 transition-all flex items-center justify-center gap-2.5 cursor-pointer"
            >
              <MessageCircle className="w-5 h-5 fill-white/20" />
              <span>Send Enquiry via WhatsApp</span>
            </button>

            <p className="text-[11px] text-gray-500 text-center mt-2">
              Submitting opens WhatsApp with your pre-filled details for direct response.
            </p>
          </div>

        </form>

      </div>
    </div>
  );
};
