import { Terminal, Mail, Github, Linkedin, Twitter, Youtube, Instagram, ShieldAlert, FileText, ExternalLink } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const handleNavClick = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const socials = [
    { name: 'GitHub', icon: Github, href: 'https://github.com' },
    { name: 'LinkedIn', icon: Linkedin, href: 'https://linkedin.com' },
    { name: 'Twitter', icon: Twitter, href: 'https://twitter.com' },
    { name: 'Youtube', icon: Youtube, href: 'https://youtube.com' },
    { name: 'Instagram', icon: Instagram, href: 'https://instagram.com' },
  ];

  const quickLinks = [
    { name: 'Overview', href: '#hero' },
    { name: 'Tracks & Prompts', href: '#tracks' },
    { name: 'Bounties/Prizes', href: '#prizes' },
    { name: 'Roadmap Timeline', href: '#timeline' },
    { name: 'FAQs Support', href: '#faq' },
  ];

  return (
    <footer className="relative bg-black pt-20 pb-10 overflow-hidden border-t border-white/10 font-sans">
      {/* Background neon elements */}
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-cyber-purple/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-cyber-cyan/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="container mx-auto px-4 lg:px-8 relative z-10 grid grid-cols-1 md:grid-cols-12 gap-12 pb-16 border-b border-white/10">
        
        {/* Brand Column (5 grid span) */}
        <div className="md:col-span-5 space-y-5 text-left">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-cyber-purple to-cyber-cyan p-[1px]">
              <div className="w-full h-full rounded-xl bg-black flex items-center justify-center text-white">
                <Terminal className="w-4 h-4 text-cyber-cyan" />
              </div>
            </div>
            <div className="flex flex-col">
              <span className="text-white font-extrabold tracking-widest text-sm uppercase">
                OSF HackOne 2K26
              </span>
              <span className="text-[10px] font-mono text-gray-500 uppercase font-black">
                OUR STARTUP FREELANCER
              </span>
            </div>
          </div>

          <p className="text-gray-400 text-xs sm:text-sm leading-relaxed max-w-sm">
            India’s Biggest Online Student Hackathon. We unite 2,000+ ambitious creators, coders, and system designers to orchestrate game-changing, real-world startups.
          </p>

          <div className="flex items-center gap-3 pt-2">
            {socials.map((sc, idx) => {
              const Icon = sc.icon;
              return (
                <a
                  key={idx}
                  href={sc.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-lg bg-white/5 border border-white/5 flex items-center justify-center text-gray-400 hover:text-white hover:border-cyber-cyan/40 hover:bg-white/10 transition-all shadow-sm"
                  aria-label={sc.name}
                >
                  <Icon className="w-4 h-4" />
                </a>
              );
            })}
          </div>
        </div>

        {/* Quick links Columns (3 grid span) */}
        <div className="md:col-span-3 space-y-5 text-left">
          <h4 className="text-xs font-mono font-bold tracking-widest uppercase text-gray-300">
            EVENT COMPOSITIONS
          </h4>
          <ul className="space-y-3 font-mono text-xs">
            {quickLinks.map((link) => (
              <li key={link.name}>
                <a
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(link.href);
                  }}
                  className="text-gray-400 hover:text-cyan-300 transition-colors cursor-pointer block"
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Support & Contact Column (4 grid span) */}
        <div className="md:col-span-4 space-y-5 text-left">
          <h4 className="text-xs font-mono font-bold tracking-widest uppercase text-gray-300">
            CONNECT FEEDBACK
          </h4>
          <p className="text-gray-400 text-xs sm:text-sm leading-relaxed">
            Reach out for sponsorships, operations, general partnerships, or academic representations.
          </p>
          
          <div className="flex items-center gap-3 font-mono text-xs sm:text-sm text-cyan-300">
            <Mail className="w-4 h-4 text-cyber-cyan shrink-0" />
            <a href="mailto:support@ourstartupfreelancer.com" className="hover:underline">
              support@ourstartupfreelancer.com
            </a>
          </div>

          <div className="text-xs font-mono text-gray-500 pt-2 flex items-center gap-2">
            <ShieldAlert className="w-4 h-4 text-yellow-500 shrink-0" />
            <span>Official representative portal</span>
          </div>
        </div>

      </div>

      {/* Sub Footer Legal / Copyrights */}
      <div className="container mx-auto px-4 lg:px-8 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs font-mono text-gray-500">
        <div>
          © {currentYear} <span className="text-gray-400 font-sans">Our Startup Freelancer</span>. All Rights Reserved.
        </div>
        
        <div className="flex flex-wrap gap-6 items-center">
          <a href="https://ourstartupfreelancer.com" target="_blank" rel="noopener noreferrer" className="hover:text-cyan-300 flex items-center gap-1">
            ourstartupfreelancer.com <ExternalLink className="w-3 h-3" />
          </a>
          <span className="text-gray-700">|</span>
          <span className="flex items-center gap-1">
            <FileText className="w-3.5 h-3.5" /> Code of Conduct
          </span>
        </div>
      </div>
    </footer>
  );
}
