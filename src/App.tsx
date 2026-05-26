import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Shield, Sparkles } from 'lucide-react';
// @ts-ignore
import osfLogo from './assets/images/osf_brand_logo_1779778272247.png';

// Sections
import Header from './components/Header';
import Hero from './components/Hero';
import ReusableStats from './components/Stats';
import WhyJoin from './components/WhyJoin';
import Tracks from './components/Tracks';
import Timeline from './components/Timeline';
import Prizes from './components/Prizes';
import Sponsors from './components/Sponsors';
import FAQ from './components/FAQ';
import Footer from './components/Footer';
import BackgroundParticles from './components/BackgroundParticles';

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [loadPercentage, setLoadPercentage] = useState(0);

  useEffect(() => {
    // Quick, high-impact loader counter simulation
    const interval = setInterval(() => {
      setLoadPercentage((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => setIsLoading(false), 300); // Small fluid delay before reveal
          return 100;
        }
        return prev + Math.floor(Math.random() * 12) + 4;
      });
    }, 60);

    return () => clearInterval(interval);
  }, []);

  return (
    <div id="app-root" className="min-h-screen bg-cyber-dark text-slate-100 selection:bg-cyber-purple/40 selection:text-white relative font-sans overflow-x-hidden">
      
      <AnimatePresence mode="wait">
        {isLoading ? (
          /* PRELOADER SCREEN */
          <motion.div
            key="preloader"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.5, ease: 'easeInOut' }}
            className="fixed inset-0 bg-[#030014] z-50 flex flex-col items-center justify-center p-6 text-center select-none"
          >
            {/* Background cyber radial glow */}
            <div className="absolute w-80 h-80 rounded-full bg-cyber-purple/15 blur-[100px] animate-pulse-glow" />

            <div className="relative space-y-6 max-w-sm flex flex-col items-center">
              
              {/* Spinning Logo Node */}
              <div className="relative flex items-center justify-center">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
                  className="w-16 h-16 rounded-full border border-dashed border-cyber-cyan/40"
                />
                <motion.div
                  animate={{ rotate: -360 }}
                  transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
                  className="absolute w-12 h-12 rounded-full border border-cyber-purple/30"
                />
                <div className="absolute w-11 h-11 rounded-xl bg-gradient-to-tr from-cyber-purple to-cyber-cyan p-[1.5px] shadow-[0_0_20px_rgba(168,85,247,0.45)] overflow-hidden flex items-center justify-center">
                  <img
                    src={osfLogo}
                    alt="OSF Brand Logo"
                    className="w-full h-full object-cover rounded-xl"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>

              {/* Startup branding */}
              <div className="space-y-1.5 pt-2">
                <h2 className="text-gray-400 font-mono text-[10px] uppercase font-bold tracking-widest flex items-center gap-1.5 justify-center">
                  <Shield className="w-3.5 h-3.5 text-cyber-cyan animate-pulse" /> SYSTEM DECRYPTING
                </h2>
                <h1 className="text-lg font-extrabold font-sans text-white tracking-widest uppercase">
                  OSF HackOne 2K26
                </h1>
              </div>

              {/* Progress Line */}
              <div className="w-48 h-1 bg-white/5 rounded-full overflow-hidden relative">
                <div
                  className="h-full bg-gradient-to-r from-cyber-purple via-cyber-blue to-cyber-cyan transition-all duration-100 ease-out"
                  style={{ width: `${Math.min(loadPercentage, 100)}%` }}
                />
              </div>

              {/* Status Indicator */}
              <div className="flex justify-between w-48 font-mono text-[9px] text-gray-400">
                <span className="flex items-center gap-1">
                  <Sparkles className="w-3 h-3 text-cyan-400 animate-spin" style={{ animationDuration: '3s' }} /> CODES_OK
                </span>
                <span className="text-cyber-cyan tracking-wider font-semibold">{Math.min(loadPercentage, 100)}%</span>
              </div>

            </div>
          </motion.div>
        ) : (
          /* MAIN WEB APPLICATION LAYOUT */
          <motion.div
            key="main-app"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            {/* Immersive slow particle backdrop canvas */}
            <div className="absolute inset-0 pointer-events-none z-0">
              <BackgroundParticles />
            </div>

            {/* Float Menu & Core compositions */}
            <Header />
            
            <main>
              <Hero />
              <ReusableStats />
              <WhyJoin />
              <Tracks />
              <Timeline />
              <Prizes />
              <Sponsors />
              <FAQ />
            </main>

            <Footer />
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
