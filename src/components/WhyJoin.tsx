import { motion } from 'motion/react';
import { Coins, Briefcase, Award, Users, Lightbulb, UserCheck, ShieldCheck } from 'lucide-react';

export default function WhyJoin() {
  const benefits = [
    {
      id: 'benefit-cash-prizes',
      title: 'Mega Cash Prizes',
      description: 'Compete for an aggregate pool of ₹ 2,00,000+ in bounties, specialized track awards, and runner-up prizes.',
      icon: Coins,
      glow: 'from-amber-400 to-yellow-500',
      tag: 'FINANCIAL BOOST',
    },
    {
      id: 'benefit-internships',
      title: 'Internship Offers',
      description: 'Outstanding participants bypass standard cycles and land direct interviews & internships with modern tech startups.',
      icon: Briefcase,
      glow: 'from-cyber-cyan to-cyber-blue',
      tag: 'CAREER ACCELERATION',
    },
    {
      id: 'benefit-certificates',
      title: 'Verifiable Certificates',
      description: 'Receive an official, cryptographically verifiable participation certificate by Our Startup Freelancer to upgrade your resume.',
      icon: Award,
      glow: 'from-cyber-purple to-pink-500',
      tag: 'VALIDATED CREDENTIAL',
    },
    {
      id: 'benefit-networking',
      title: 'Fierce Networking',
      description: 'Connect with a powerful, hyper-active community of 2,000+ designers, founders, system architects, and developers.',
      icon: Users,
      glow: 'from-cyber-blue to-indigo-500',
      tag: 'HIGH-OCTANE COLLABORATION',
    },
    {
      id: 'benefit-real-world',
      title: 'Real-World Scale',
      description: 'Tackle concrete, challenging problem statements extracted directly from high-stakes startup and enterprise environments.',
      icon: Lightbulb,
      glow: 'from-emerald-400 to-teal-500',
      tag: 'PRACTICAL EXECUTION',
    },
    {
      id: 'benefit-mentorship',
      title: 'Elite Mentorship',
      description: 'Get architectural reviews, pitch feedback, and code critiques directly from senior founders and master developers.',
      icon: UserCheck,
      glow: 'from-fuchsia-500 to-cyber-purple',
      tag: 'EXPERTS CORNER',
    },
  ];

  return (
    <section id="why-join" className="relative py-28 bg-cyber-dark/40 overflow-hidden">
      {/* Visual glowing ambient backdrop */}
      <div className="absolute top-[10%] left-[2%] w-[400px] h-[400px] bg-cyber-purple/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[20%] right-[2%] w-[450px] h-[450px] bg-cyber-cyan/5 rounded-full blur-[130px] pointer-events-none" />

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-1 px-3 py-1 rounded-full border border-cyber-cyan/30 bg-cyber-cyan/10 text-xs text-cyan-300 font-mono tracking-wider font-semibold uppercase shadow-[0_0_15px_rgba(6,182,212,0.1)]"
          >
            <ShieldCheck className="w-3.5 h-3.5" />
            VETTED BENEFITS
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white font-sans"
          >
            Why Participate in <span className="bg-gradient-to-r from-cyber-purple to-cyber-cyan bg-clip-text text-transparent">HackOne 2K26</span>?
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-gray-400 text-sm sm:text-base font-mono leading-relaxed"
          >
            More than just another code battle. We provide high-stakes challenges, career gateways, and elite resources for student creators.
          </motion.p>
        </div>

        {/* Dynamic Bento-like Grid of Benefits */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.08 }}
                className="glass rounded-2xl p-6 relative group overflow-hidden border border-white/10 flex flex-col justify-between hover:border-cyber-purple/40 transition-all duration-300 shadow-md"
              >
                {/* Embedded Glowing Sphere background */}
                <div className={`absolute -right-12 -top-12 w-28 h-28 bg-gradient-to-br ${item.glow} rounded-full opacity-[0.03] blur-xl group-hover:scale-125 transition-transform duration-500`} />
                
                <div>
                  {/* Category Tag */}
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-[10px] font-mono font-bold tracking-widest text-cyber-cyan uppercase">
                      {item.tag}
                    </span>
                    <span className="text-xs font-mono text-gray-600 font-semibold">
                      0{idx + 1}_BENEFIT
                    </span>
                  </div>

                  {/* Icon Block */}
                  <div className={`w-12 h-12 rounded-xl mb-6 flex items-center justify-center bg-gradient-to-br ${item.glow} p-[1px] shadow-[0_4px_20px_rgba(0,0,0,0.3)]`}>
                    <div className="w-full h-full rounded-xl bg-black flex items-center justify-center text-white">
                      <Icon className="w-5.5 h-5.5 group-hover:scale-110 transition-transform duration-300" />
                    </div>
                  </div>

                  {/* text content */}
                  <h3 className="text-lg sm:text-xl font-bold tracking-tight text-white mb-2 font-sans group-hover:text-cyan-300 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-gray-400 text-xs sm:text-sm font-sans leading-relaxed">
                    {item.description}
                  </p>
                </div>

                {/* Bottom line neon pulse */}
                <div className={`mt-6 h-[2px] w-0 group-hover:w-full bg-gradient-to-r ${item.glow} transition-all duration-300 rounded-full`} />
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
