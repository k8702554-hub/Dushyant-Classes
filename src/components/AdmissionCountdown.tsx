import React, { useState, useEffect } from 'react';
import { Clock, Sparkles, AlertCircle, ArrowRight, CheckCircle2 } from 'lucide-react';

interface AdmissionCountdownProps {
  onOpenEnquiry: () => void;
}

export const AdmissionCountdown: React.FC<AdmissionCountdownProps> = ({ onOpenEnquiry }) => {
  // Configurable Batch Target Date
  // Default set to 14 days from current date for continuous urgency preview
  const [targetDate] = useState<Date>(() => {
    const d = new Date();
    d.setDate(d.getDate() + 12);
    d.setHours(10, 0, 0, 0);
    return d;
  });

  const [timeLeft, setTimeLeft] = useState<{
    days: number;
    hours: number;
    minutes: number;
    seconds: number;
    isExpired: boolean;
  }>({ days: 0, hours: 0, minutes: 0, seconds: 0, isExpired: false });

  useEffect(() => {
    const calculateTime = () => {
      const now = new Date().getTime();
      const difference = targetDate.getTime() - now;

      if (difference <= 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0, isExpired: true });
        return;
      }

      const days = Math.floor(difference / (1000 * 60 * 60 * 24));
      const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((difference % (1000 * 60)) / 1000);

      setTimeLeft({ days, hours, minutes, seconds, isExpired: false });
    };

    calculateTime();
    const interval = setInterval(calculateTime, 1000);
    return () => clearInterval(interval);
  }, [targetDate]);

  return (
    <section className="py-16 relative bg-gradient-to-r from-orange-600 via-amber-600 to-orange-600 text-white overflow-hidden shadow-xl">
      
      {/* Background Decorative Pattern */}
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Text Info */}
          <div className="lg:col-span-6 space-y-3 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/20 text-white text-xs font-bold uppercase tracking-wider backdrop-blur-md">
              <Sparkles className="w-3.5 h-3.5 text-amber-200" />
              <span>Limited Seat Capacity</span>
            </div>
            
            <h2 className="text-3xl sm:text-4xl font-black font-heading tracking-tight text-white">
              New Batch Starting Soon!
            </h2>

            <p className="text-orange-100 text-sm sm:text-base font-medium max-w-xl mx-auto lg:mx-0">
              Classes 9th & 10th admissions for Mathematics, Science, English, and SST are currently active. Small batch size ensures personalized attention for every student.
            </p>
          </div>

          {/* Countdown Clock or Expired Fallback */}
          <div className="lg:col-span-6 flex flex-col items-center lg:items-end justify-center">
            
            {!timeLeft.isExpired ? (
              <div className="flex flex-col items-center gap-6">
                
                {/* Timer Digit Boxes */}
                <div className="flex items-center gap-2 sm:gap-4">
                  
                  {/* Days */}
                  <div className="flex flex-col items-center bg-white/15 backdrop-blur-md px-3.5 sm:px-5 py-3 rounded-2xl border border-white/20 min-w-[70px] sm:min-w-[85px]">
                    <span className="text-2xl sm:text-4xl font-black font-mono text-amber-200">
                      {String(timeLeft.days).padStart(2, '0')}
                    </span>
                    <span className="text-[10px] sm:text-xs font-bold uppercase tracking-widest text-orange-100">
                      Days
                    </span>
                  </div>

                  <span className="text-2xl font-bold text-amber-200">:</span>

                  {/* Hours */}
                  <div className="flex flex-col items-center bg-white/15 backdrop-blur-md px-3.5 sm:px-5 py-3 rounded-2xl border border-white/20 min-w-[70px] sm:min-w-[85px]">
                    <span className="text-2xl sm:text-4xl font-black font-mono text-amber-200">
                      {String(timeLeft.hours).padStart(2, '0')}
                    </span>
                    <span className="text-[10px] sm:text-xs font-bold uppercase tracking-widest text-orange-100">
                      Hours
                    </span>
                  </div>

                  <span className="text-2xl font-bold text-amber-200">:</span>

                  {/* Minutes */}
                  <div className="flex flex-col items-center bg-white/15 backdrop-blur-md px-3.5 sm:px-5 py-3 rounded-2xl border border-white/20 min-w-[70px] sm:min-w-[85px]">
                    <span className="text-2xl sm:text-4xl font-black font-mono text-amber-200">
                      {String(timeLeft.minutes).padStart(2, '0')}
                    </span>
                    <span className="text-[10px] sm:text-xs font-bold uppercase tracking-widest text-orange-100">
                      Mins
                    </span>
                  </div>

                  <span className="text-2xl font-bold text-amber-200">:</span>

                  {/* Seconds */}
                  <div className="flex flex-col items-center bg-white/15 backdrop-blur-md px-3.5 sm:px-5 py-3 rounded-2xl border border-white/20 min-w-[70px] sm:min-w-[85px]">
                    <span className="text-2xl sm:text-4xl font-black font-mono text-amber-200">
                      {String(timeLeft.seconds).padStart(2, '0')}
                    </span>
                    <span className="text-[10px] sm:text-xs font-bold uppercase tracking-widest text-orange-100">
                      Secs
                    </span>
                  </div>

                </div>

                {/* Enquiry Action Button */}
                <button
                  onClick={onOpenEnquiry}
                  className="px-8 py-3.5 rounded-2xl bg-white text-orange-900 hover:bg-orange-50 font-black text-sm shadow-xl transition-all cursor-pointer flex items-center gap-2 hover:scale-105"
                >
                  <span>Reserve Seats For Your Child</span>
                  <ArrowRight className="w-4 h-4 text-orange-600" />
                </button>

              </div>
            ) : (
              /* Graceful Expired State */
              <div className="bg-white/15 backdrop-blur-md p-6 rounded-3xl border border-white/30 text-center space-y-3">
                <div className="inline-flex items-center gap-2 text-amber-200 font-bold text-lg font-heading">
                  <CheckCircle2 className="w-6 h-6" />
                  <span>Admissions are now open — Contact us today.</span>
                </div>
                <button
                  onClick={onOpenEnquiry}
                  className="px-8 py-3 rounded-xl bg-white text-orange-900 font-bold text-sm shadow-md hover:bg-orange-50 cursor-pointer"
                >
                  Apply For Batch Registration
                </button>
              </div>
            )}

          </div>

        </div>
      </div>
    </section>
  );
};
