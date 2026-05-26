import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Calendar, ArrowRight, MessageSquare, Terminal, Trophy } from 'lucide-react';
import HackerIllustration from './HackerIllustration';

export default function Hero() {
  const targetDate = new Date('2026-06-20T09:00:00').getTime();
  
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
    isLive: false,
  });

  useEffect(() => {
    const calculateTimeLeft = () => {
      const now = new Date().getTime();
      const difference = targetDate - now;

      if (difference <= 0) {
        setTimeLeft(prev => ({ ...prev, isLive: true }));
        return;
      }

      const days = Math.floor(difference / (1000 * 60 * 60 * 24));
      const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((difference % (1000 * 60)) / 1000);

      setTimeLeft({ days, hours, minutes, seconds, isLive: false });
    };

    calculateTimeLeft();
    const interval = setInterval(calculateTimeLeft, 1000);

    return () => clearInterval(interval);
  }, [targetDate]);

  // Smoothed scrolling to section
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="relative min-h-screen pt-28 pb-20 flex flex-col justify-center overflow-hidden cyber-grid">
      {/* Background Radial Glow Layer */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-cyber-purple/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-[60%] right-[10%] w-[350px] h-[350px] bg-cyber-cyan/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Hero Details (Left Column) */}
          <div className="lg:col-span-7 flex flex-col text-left space-y-6">
            
            {/* Owner Tag */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex w-fit items-center gap-2 px-3 py-1 rounded-full border border-cyber-purple/30 bg-cyber-purple/10 text-xs text-purple-300 font-mono tracking-wider font-semibold uppercase shadow-[0_0_15px_rgba(168,85,247,0.15)]"
            >
              <Terminal className="w-3.5 h-3.5 text-cyber-purple animate-pulse" />
              Our Startup Freelancer presents
            </motion.div>

            {/* Glowing Main Headline */}
            <div className="space-y-2">
              <motion.h1
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.1 }}
                className="text-4xl sm:text-6xl lg:text-7.5xl font-extrabold tracking-tight"
              >
                <span className="block text-white">OSF <span className="gradient-text">HackOne</span></span>
                <span className="block mt-1 text-white">
                  2K26
                </span>
              </motion.h1>

              {/* Tagline */}
              <motion.p
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.2 }}
                className="text-lg sm:text-xl text-cyan-400 font-medium tracking-wide uppercase"
              >
                India’s Biggest Online Student Hackathon
              </motion.p>
            </div>

            {/* Event Meta: Dates & Venue */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="flex flex-wrap gap-4 text-sm font-mono text-gray-300"
            >
              <div className="flex items-center gap-2 px-4 py-2 rounded-xl glass">
                <Calendar className="w-4 h-4 text-cyber-purple" />
                <span>20 June – 23 June 2026</span>
              </div>
              <div className="flex items-center gap-2 px-4 py-2 rounded-xl glass border-l-2 border-l-cyber-cyan">
                <Trophy className="w-4 h-4 text-yellow-400" />
                <span>Prize Pool: ₹ 2,00,000+</span>
              </div>
            </motion.div>

            {/* Live Countdown Timer */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.4 }}
              className="glass p-5 neon-border shadow-[0_4px_30px_rgba(0,0,0,0.5)] max-w-lg"
            >
              <div className="flex justify-between items-center mb-3">
                <h3 className="text-xs font-mono font-bold uppercase tracking-widest text-gray-400 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-cyber-purple animate-ping" />
                  {timeLeft.isLive ? "Hackathon Event Status" : "REGISTRATION CLOSES IN"}
                </h3>
                <span className="text-xs text-cyber-purple font-mono">● Live Soon</span>
              </div>
              
              {timeLeft.isLive ? (
                <div className="text-2xl sm:text-3xl font-extrabold font-mono text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyber-cyan tracking-wider flex items-center gap-2">
                  🚀 THE HACKATHON IS NOW LIVE & ACTIVE!
                </div>
              ) : (
                <div className="grid grid-cols-4 gap-3 text-center">
                  {[
                    { label: 'DAYS', val: timeLeft.days },
                    { label: 'HOURS', val: timeLeft.hours },
                    { label: 'MINS', val: timeLeft.minutes },
                    { label: 'SECS', val: timeLeft.seconds }
                  ].map((unit, idx) => (
                    <div key={idx} className="flex flex-col bg-white/5 border border-white/5 rounded-lg p-2.5">
                      <span className="text-2xl sm:text-3xl font-bold font-mono text-white drop-shadow-[0_0_10px_rgba(168,85,247,0.3)]">
                        {String(unit.val).padStart(2, '0')}
                      </span>
                      <span className="text-[9px] sm:text-[10px] font-mono font-semibold tracking-wider text-gray-400 mt-1">
                        {unit.label}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </motion.div>

            {/* Action Buttons (CTAs) */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.5 }}
              className="flex flex-col sm:flex-row gap-4 pt-2 animate-float"
              style={{ animationDuration: '8s' }}
            >
              {/* PRIMARY CTA - REGISTER NOW */}
              <a
                href="https://osfhackathon.in/login"
                id="hero-register-btn"
                className="glow-button px-8 py-4 rounded-xl font-bold text-center text-white flex items-center justify-center gap-2 tracking-wide font-sans cursor-pointer whitespace-nowrap"
              >
                Register For HackOne
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1.5 transition-transform" />
              </a>

              {/* SECONDARY CTA - EXPLORE CHALLENGES */}
              <button
                id="hero-explore-btn"
                onClick={() => scrollToSection('tracks')}
                className="px-8 py-4 rounded-xl font-bold text-center text-white border border-white/10 bg-white/5 backdrop-blur hover:bg-white/10 hover:border-cyber-cyan/40 transition-all duration-300 active:scale-[0.98] flex items-center justify-center gap-2 font-sans cursor-pointer"
              >
                View Challenges
              </button>

              {/* TERTIARY CTA - JOIN COMMUNITY */}
              <a
                href="https://osfhackathon.in/login"
                id="hero-community-btn"
                className="px-6 py-4 rounded-xl font-bold text-center text-gray-300 hover:text-white border border-dashed border-white/20 hover:border-cyber-purple/50 bg-transparent transition-all duration-300 flex items-center justify-center gap-2 font-mono text-sm"
              >
                <MessageSquare className="w-4 h-4 text-cyber-purple" />
                Join Community
              </a>
            </motion.div>

          </div>

          {/* Hacker Graphics (Right Column) */}
          <div className="lg:col-span-5 relative">
            <HackerIllustration />
          </div>

        </div>
      </div>
    </section>
  );
}
