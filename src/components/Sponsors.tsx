import { motion } from 'motion/react';
import { Heart, Landmark } from 'lucide-react';

export default function Sponsors() {
  const sponsors = [
    { name: 'Our Startup Freelancer', type: 'Organizer', icon: 'OSF', color: 'text-cyber-purple' },
    { name: 'Vercel', type: 'Deployment Partner', icon: '▲ Vercel', color: 'text-white' },
    { name: 'GitHub Universe', type: 'Collaborator', icon: 'GitHub', color: 'text-gray-300' },
    { name: 'Postman API Labs', type: 'API Supporter', icon: 'Postman', color: 'text-orange-400' },
    { name: 'DigitalOcean Code Node', type: 'Infrastructure', icon: 'DigitalOcean', color: 'text-blue-400' },
    { name: 'Devfolio Connect', type: 'Platform System', icon: 'Devfolio', color: 'text-blue-500' },
    { name: 'Unstop Hubspace', type: 'Assessment Associate', icon: 'Unstop', color: 'text-cyan-400' },
    { name: 'MongoDB Serverless', type: 'Database Partner', icon: 'MongoDB', color: 'text-green-500' },
  ];

  const communityPartners = [
    { name: 'GDSC Hubs', text: 'Google Developer Student Clubs' },
    { name: 'TinkerSpace Networks', text: 'Hardware Co-ops' },
    { name: 'GeeksforGeeks Chapter', text: 'Regional Chapters' },
    { name: 'IEEE Computer Cohorts', text: 'Academic Hubs' },
  ];

  return (
    <section id="sponsors" className="relative py-20 bg-cyber-dark overflow-hidden border-t border-white/5">
      {/* Background gradients */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-cyber-cyan/5 rounded-full blur-[110px] pointer-events-none" />

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        
        {/* Title */}
        <div className="text-center max-w-xl mx-auto mb-12 space-y-3">
          <span className="text-xs font-mono uppercase tracking-widest text-gray-500 font-bold block">SUPPORT TEAM</span>
          <h3 className="text-xl sm:text-2xl font-extrabold text-white tracking-wider font-sans uppercase">
            Sponsors & <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyber-cyan to-cyber-purple">Ecosystem Partners</span>
          </h3>
        </div>

        {/* Top Floating Continuous Loop Grid */}
        <div className="relative py-4 overflow-hidden mask-gradient">
          <div className="flex gap-6 w-max animate-marquee">
            {/* First Set */}
            {sponsors.map((sp, sIdx) => (
              <div
                key={`sp1-${sIdx}`}
                className="glass rounded-xl px-6 py-4 border border-white/10 flex items-center gap-3.5 hover:border-white/15 transition-all w-60 shrink-0"
              >
                <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center font-bold text-sm tracking-tighter text-gray-300">
                  {sp.icon[0]}
                </div>
                <div>
                  <div className={`text-sm font-extrabold font-mono tracking-tight ${sp.color}`}>{sp.icon}</div>
                  <div className="text-[10px] font-mono text-gray-500 uppercase">{sp.type}</div>
                </div>
              </div>
            ))}
            {/* Duplicated for smooth loop */}
            {sponsors.map((sp, sIdx) => (
              <div
                key={`sp2-${sIdx}`}
                className="glass rounded-xl px-6 py-4 border border-white/10 flex items-center gap-3.5 hover:border-white/15 transition-all w-60 shrink-0"
              >
                <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center font-bold text-sm tracking-tighter text-gray-300">
                  {sp.icon[0]}
                </div>
                <div>
                  <div className={`text-sm font-extrabold font-mono tracking-tight ${sp.color}`}>{sp.icon}</div>
                  <div className="text-[10px] font-mono text-gray-500 uppercase">{sp.type}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Secondary Info Area (Community Support) */}
        <div className="mt-12 max-w-4xl mx-auto text-center space-y-4">
          <p className="text-xs font-mono text-gray-400">COMMUNITY POWERED BY ACADEMIC HUBS & STUDENT BODIES</p>
          <div className="flex flex-wrap justify-center gap-4">
            {communityPartners.map((item, idx) => (
              <span
                key={idx}
                className="text-[11px] font-mono text-gray-300 bg-white/5 px-4 py-2 rounded-lg border border-white/5"
              >
                {item.name} <span className="text-gray-500">({item.text})</span>
              </span>
            ))}
          </div>
        </div>

        {/* Sponsor CTAs */}
        <div className="mt-12 text-center">
          <p className="text-xs font-mono text-gray-400 mb-3">Want to sponsor OSF HackOne 2K26 or get recruiting access?</p>
          <a
            href="mailto:partner@ourstartupfreelancer.com"
            className="inline-flex items-center gap-2 text-xs font-mono hover:text-cyan-300 text-gray-300 underline"
          >
            <Landmark className="w-4 h-4 text-cyber-cyan" /> Click to Connect: partner@ourstartupfreelancer.com
          </a>
        </div>

      </div>

      {/* Styled Continuous Marquee CSS Inject */}
      <style>{`
        .mask-gradient {
          mask-image: linear-gradient(to right, transparent, white 20%, white 80%, transparent);
          -webkit-mask-image: linear-gradient(to right, transparent, white 20%, white 80%, transparent);
        }
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(calc(-100% / 2)); }
        }
        .animate-marquee {
          animation: marquee 25s linear infinite;
        }
        .animate-marquee:hover {
          animation-play-state: paused;
        }
      `}</style>
    </section>
  );
}
