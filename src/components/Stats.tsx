import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Users, Code2, Hourglass, FolderGit2 } from 'lucide-react';

interface CounterProps {
  target: number;
  duration?: number;
}

function AnimatedCounter({ target, duration = 2000 }: CounterProps) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let startTimestamp: number | null = null;
    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      setCount(Math.floor(progress * target));
      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    };
    window.requestAnimationFrame(step);
  }, [target, duration]);

  return <span>{count}</span>;
}

export default function ReusableStats() {
  const stats = [
    {
      id: 'stat-participants',
      value: 2000,
      suffix: '+',
      label: 'Registrants',
      subtext: 'Students nationwide',
      icon: Users,
      color: 'from-cyber-purple to-cyber-blue',
      shadowColor: 'rgba(168, 85, 247, 0.2)',
    },
    {
      id: 'stat-teams',
      value: 500,
      suffix: '+',
      label: 'Teams Formed',
      subtext: 'Cross-functional cohorts',
      icon: Code2,
      color: 'from-cyber-blue to-cyber-cyan',
      shadowColor: 'rgba(59, 130, 246, 0.2)',
    },
    {
      id: 'stat-hours',
      value: 48,
      suffix: ' Hrs',
      label: 'Intense Hacking',
      subtext: 'Non-stop innovation sprint',
      icon: Hourglass,
      color: 'from-cyber-cyan to-emerald-400',
      shadowColor: 'rgba(6, 182, 212, 0.2)',
    },
    {
      id: 'stat-tracks',
      value: 6,
      suffix: '+',
      label: 'Problem Tracks',
      subtext: 'Diverse technical themes',
      icon: FolderGit2,
      color: 'from-cyber-purple to-pink-500',
      shadowColor: 'rgba(168, 85, 247, 0.2)',
    },
  ];

  return (
    <section id="stats" className="relative py-20 bg-cyber-dark overflow-hidden border-y border-white/5">
      {/* Background neon glows */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-80 h-80 bg-cyber-blue/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-85 h-85 bg-cyber-purple/5 rounded-full blur-[110px] pointer-events-none" />

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, idx) => {
            const IconComponent = stat.icon;
            return (
              <motion.div
                key={stat.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="glass rounded-2xl p-6 relative group overflow-hidden border-2 border-transparent hover:border-white/20 transition-all duration-300"
                style={{
                  borderLeftColor: idx === 0 ? '#a855f7' : idx === 1 ? '#3b82f6' : idx === 2 ? '#06b6d4' : '#ec4899',
                  borderLeftWidth: '3px'
                }}
              >
                {/* Visual Accent Hover Bar */}
                <div className={`absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r ${stat.color} opacity-40 group-hover:opacity-100 transition-opacity`} />
                
                <div className="flex items-center justify-between mb-4">
                  <div className="p-2.5 rounded-lg bg-white/5 border border-white/10 text-gray-400 group-hover:text-white transition-colors">
                    <IconComponent className="w-5.5 h-5.5" />
                  </div>
                  <span className="text-[9px] font-mono tracking-widest text-gray-500 uppercase font-bold">
                    METRIC_VAL
                  </span>
                </div>

                <div className="space-y-1">
                  <div className="text-3xl sm:text-4.5xl font-extrabold font-mono tracking-tight text-white flex items-baseline">
                    <span className="text-white">
                      <AnimatedCounter target={stat.value} />
                    </span>
                    <span className={`text-xl font-bold bg-gradient-to-r ${stat.color} bg-clip-text text-transparent ml-0.5`}>
                      {stat.suffix}
                    </span>
                  </div>
                  <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest font-sans mt-2">
                    {stat.label}
                  </h4>
                  <p className="text-[11px] text-gray-500 font-mono mt-0.5">
                    {stat.subtext}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
