import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, ArrowRight, ShieldCheck } from 'lucide-react';
// @ts-ignore
import osfLogo from '../assets/images/osf_brand_logo_1779778272247.png';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const menuItems = [
    { name: 'Overview', href: '#hero' },
    { name: 'Benefits', href: '#why-join' },
    { name: 'Tracks', href: '#tracks' },
    { name: 'Timeline', href: '#timeline' },
    { name: 'Prizes', href: '#prizes' },
    { name: 'FAQ', href: '#faq' },
  ];

  const handleNavClick = (href: string) => {
    setMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'py-4 bg-black/85 backdrop-blur-md border-b border-white/10 shadow-[0_4px_30px_rgba(0,0,0,0.5)]'
            : 'py-6 bg-transparent'
        }`}
      >
        <div className="container mx-auto px-4 lg:px-8 flex items-center justify-between">
          
          {/* LOGO */}
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('#hero');
            }}
            className="flex items-center gap-2 group cursor-pointer"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyber-purple via-cyber-blue to-cyber-cyan p-[1px] group-hover:scale-105 transition-all overflow-hidden flex items-center justify-center">
              <img
                src={osfLogo}
                alt="OSF Logo"
                className="w-full h-full object-cover rounded-xl"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="flex flex-col text-left leading-none">
              <span className="text-white font-extrabold tracking-wider font-sans text-sm uppercase group-hover:text-cyan-300 transition-colors">
                OSF HackOne
              </span>
              <span className="text-gray-500 font-mono text-[9px] uppercase font-bold mt-0.5">
                Our Startup Freelancer
              </span>
            </div>
          </a>

          {/* DESKTOP NAV */}
          <nav className="hidden md:flex items-center gap-8 text-xs font-mono font-bold uppercase tracking-wider">
            {menuItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.href);
                }}
                className="text-gray-400 hover:text-white transition-colors cursor-pointer"
              >
                {item.name}
              </a>
            ))}
          </nav>

          {/* DESKTOP CTA */}
          <div className="hidden md:flex items-center gap-4">
            <a
              href="https://osfhackathon.in/login"
              className="relative group overflow-hidden px-4 py-2 rounded-lg font-bold font-sans text-xs uppercase tracking-wide text-white bg-gradient-to-r from-cyber-purple to-cyber-blue border border-transparent transition-all hover:shadow-[0_0_20px_rgba(168,85,247,0.4)]"
            >
              <span className="relative z-10 flex items-center gap-1">
                Register Now
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </span>
            </a>
          </div>

          {/* MOBILE TOGGLE BUTTON */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-gray-400 hover:text-white transition-colors focus:outline-none"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>

        </div>
      </header>

      {/* MOBILE DRAWER */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-0 top-[70px] z-40 p-6 bg-black/95 border-b border-white/10 backdrop-blur-lg flex flex-col gap-6"
          >
            <nav className="flex flex-col gap-4 text-sm font-mono font-bold uppercase tracking-wider text-left">
              {menuItems.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.href);
                  }}
                  className="text-gray-400 hover:text-white py-2 border-b border-white/5 cursor-pointer"
                >
                  {item.name}
                </a>
              ))}
            </nav>

            <div className="flex flex-col gap-3">
              <a
                href="https://osfhackathon.in/login"
                className="block text-center w-full px-5 py-3.5 rounded-xl font-bold font-sans text-sm tracking-wide text-white bg-gradient-to-r from-cyber-purple via-cyber-blue to-cyber-cyan"
              >
                Register For HackOne 2K26
              </a>
              <div className="flex items-center justify-center gap-1 text-[10px] font-mono text-gray-500">
                <ShieldCheck className="w-3.5 h-3.5 text-cyan-400" /> VETTED REGISTRATION pipeline
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
