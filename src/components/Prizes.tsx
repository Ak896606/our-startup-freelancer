import { motion } from 'motion/react';
import { Trophy, Award, Gift, Star, ShieldCheck } from 'lucide-react';

export default function Prizes() {
  const mainPrizes = [
    {
      id: 'prize-runner-up',
      rank: 'Runner Up',
      amount: '₹ 60,000',
      title: '2nd Place Overall',
      glow: 'from-cyber-blue to-cyan-500',
      shadowColor: 'rgba(59, 130, 246, 0.25)',
      description: 'Awarded to the second highest scoring system prototype displaying expert execution.',
      icon: Award,
      perks: [
        'Direct interview rounds with global startups',
        '₹ 20K worth premium VPS developer cloud credits',
        'Physical silver medals & master coder certificates',
        'Complimentary mentorship by senior engineering leads',
      ],
      badgeStyle: 'border-cyber-blue/40 text-cyber-blue bg-cyber-blue/10',
      cardStyle: 'lg:order-1 scale-95 lg:translate-y-4',
    },
    {
      id: 'prize-champion',
      rank: 'Champion',
      amount: '₹ 1,00,000',
      title: '1st Place Winner',
      glow: 'from-amber-400 via-yellow-500 to-orange-500',
      shadowColor: 'rgba(245, 158, 11, 0.45)',
      description: 'The ultimate OSF HackOne crown. Awarded to the most innovative, scalable, and technically pristine solution.',
      icon: Trophy,
      perks: [
        'Automatic entry to seed investment pitching cycles',
        'Dedicated 3-month incubator coaching by OSF team',
        '₹ 50K worth premium web architecture and server cloud credits',
        'Elite Physical gold trophies & winner custom hoodies',
      ],
      badgeStyle: 'border-yellow-500/50 text-yellow-400 bg-yellow-500/10 shadow-[0_0_12px_rgba(234,179,8,0.2)]',
      cardStyle: 'lg:order-2 scale-100 z-10 border-yellow-500/30 shadow-[0_10px_40px_rgba(245,158,11,0.15)]',
    },
    {
      id: 'prize-third-place',
      rank: '2nd Runner Up',
      amount: '₹ 30,000',
      title: '3rd Place Overall',
      glow: 'from-cyber-purple to-pink-500',
      shadowColor: 'rgba(168, 85, 247, 0.25)',
      description: 'Awarded to the third highest scoring solution representing high practical value.',
      icon: Star,
      perks: [
        'Direct application references for partner positions',
        '₹ 10K developer credits & custom toolboxes',
        'Official bronze medals & printed appreciation seals',
        'Priority enrollment for future masterclass hubs',
      ],
      badgeStyle: 'border-cyber-purple/40 text-purple-300 bg-cyber-purple/10',
      cardStyle: 'lg:order-3 scale-95 lg:translate-y-4',
    },
  ];

  const categories = [
    { title: 'Best Girls Team', bounty: '₹ 10,000 Pool', icon: Gift, description: 'Promoting gender diversity inside active creator ecosystems.' },
    { title: 'Best Artificial Intelligence Hack', bounty: '₹ 10,000 Pool', icon: Gift, description: 'Safeguarded for the most unorthodox model integration or agent chain.' },
    { title: 'Best Beginner Squad', bounty: '₹ 5,000 Pool', icon: Gift, description: 'Honoring freshman cohorts delivering high-quality working MVPs.' },
    { title: 'Highly Innovative Startup Concept', bounty: '₹ 5,000 Pool', icon: Gift, description: 'Voted by judges as having the most immediate path to market traction.' },
  ];

  return (
    <section id="prizes" className="relative py-28 bg-cyber-dark/40 overflow-hidden">
      {/* Absolute Radial Orbs */}
      <div className="absolute top-[30%] left-[-10%] w-[450px] h-[450px] bg-yellow-500/5 rounded-full blur-[145px] pointer-events-none" />
      <div className="absolute bottom-[20%] right-[-10%] w-[450px] h-[450px] bg-cyber-purple/5 rounded-full blur-[145px] pointer-events-none" />

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-yellow-500/30 bg-yellow-500/10 text-xs text-yellow-300 font-mono tracking-wider font-semibold uppercase shadow-[0_0_15px_rgba(234,179,8,0.1)]">
            <Trophy className="w-3.5 h-3.5" />
            REWARDS_MATRIX
          </div>
          
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white font-sans">
            Bounties & <span className="bg-gradient-to-r from-yellow-400 via-orange-400 to-cyber-purple bg-clip-text text-transparent">Mega Prize Pools</span>
          </h2>
          
          <p className="text-gray-400 text-sm sm:text-base font-mono max-w-xl mx-auto">
            ₹ 2,00,000+ worth in immediate currency awards, developer server credits, physical medals, startup incubators and direct industry careers.
          </p>
        </div>

        {/* Podium/Podium Prizes layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch max-w-6xl mx-auto mb-16">
          {mainPrizes.map((prize) => {
            const Icon = prize.icon;
            return (
              <motion.div
                key={prize.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}
                className={`glass rounded-2xl p-8 border hover:border-white/15 relative flex flex-col justify-between overflow-hidden group ${prize.cardStyle}`}
              >
                {/* Diagonal glowing streak */}
                <div className={`absolute -right-20 -top-20 w-44 h-44 bg-gradient-to-br ${prize.glow} rounded-full opacity-[0.04] blur-2xl group-hover:scale-125 transition-transform duration-500`} />
                
                <div>
                  {/* Rank Header Badge */}
                  <div className="flex justify-between items-center mb-6">
                    <span className={`text-[10px] font-mono tracking-widest uppercase px-3 py-1 rounded-full border font-bold ${prize.badgeStyle}`}>
                      {prize.rank}
                    </span>
                    <span className="text-xs font-mono text-gray-500">BOUNTY_VAL</span>
                  </div>

                  {/* Icon & Big Amount */}
                  <div className="space-y-3 mb-6">
                    <div className="flex items-center gap-3">
                      <div className={`w-12 h-12 rounded-xl flex items-center justify-center bg-gradient-to-br ${prize.glow} p-[1px]`}>
                        <div className="w-full h-full rounded-xl bg-black flex items-center justify-center text-white">
                          <Icon className="w-5.5 h-5.5" />
                        </div>
                      </div>
                      <div className="font-sans text-white text-md font-bold leading-none">{prize.title}</div>
                    </div>
                    
                    <div className={`text-4xl sm:text-4.5xl font-extrabold tracking-tight font-mono bg-gradient-to-r ${prize.glow} bg-clip-text text-transparent`}>
                      {prize.amount}
                    </div>
                  </div>

                  <p className="text-gray-400 text-xs sm:text-sm font-sans mb-8 leading-relaxed">
                    {prize.description}
                  </p>

                  {/* Perks Checkmarks list */}
                  <div className="space-y-3 pt-6 border-t border-white/5">
                    <h5 className="text-[10px] font-mono text-gray-400 font-bold uppercase tracking-wider mb-2">ADDITIONAL ACCOUTREMENTS</h5>
                    {prize.perks.map((perk, pIdx) => (
                      <div key={pIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-gray-300 font-sans">
                        <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                        <span className="leading-normal">{perk}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Redirect Button */}
                <div className="mt-8">
                  <a
                    href="https://osfhackathon.in/login"
                    className={`block w-full text-center py-3.5 rounded-xl font-bold font-sans text-xs tracking-wide uppercase transition-all duration-300 ${
                      prize.rank === 'Champion' 
                        ? 'bg-gradient-to-r from-amber-400 is-orange-500 to-yellow-500 text-cyber-dark shadow-[0_4px_20px_rgba(245,158,11,0.25)] hover:shadow-[0_4px_25px_rgba(245,158,11,0.4)] hover:scale-[1.02]' 
                        : 'bg-white/5 text-white border border-white/10 hover:bg-white/10 hover:border-white/20'
                    }`}
                  >
                    Fight For This
                  </a>
                </div>

              </motion.div>
            );
          })}
        </div>

        {/* Category Special Mentions */}
        <div className="max-w-5xl mx-auto border-t border-white/5 pt-16">
          <h3 className="text-xl font-sans text-white font-extrabold text-center mb-8 flex items-center justify-center gap-3">
            <Gift className="w-5.5 h-5.5 text-cyber-cyan" /> Special Specialized Category Awards
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {categories.map((cat, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: idx % 2 === 0 ? -15 : 15 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="glass rounded-2xl p-5 border border-white/10 hover:border-cyber-cyan/30 flex items-start gap-4 transition-all"
              >
                <div className="w-10 h-10 rounded-lg bg-cyber-cyan/10 border border-cyber-cyan/20 flex items-center justify-center text-cyber-cyan shrink-0">
                  <Gift className="w-5 h-5" />
                </div>
                <div className="space-y-1">
                  <div className="flex flex-wrap items-baseline gap-2">
                    <h4 className="text-sm font-bold text-gray-200">{cat.title}</h4>
                    <span className="text-xs font-mono text-cyan-300 font-bold">({cat.bounty})</span>
                  </div>
                  <p className="text-xs text-gray-400 font-sans leading-relaxed">{cat.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
