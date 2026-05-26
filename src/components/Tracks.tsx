import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Brain, Code2, ShieldAlert, Rocket, HelpCircle, HeartPulse, Hammer, ChevronRight } from 'lucide-react';

export default function Tracks() {
  const tracks = [
    {
      id: 'track-ai-ml',
      title: 'AI & Machine Learning',
      description: 'Architect next-generation intelligence. Build predictive engines, LLM orchestrators, multi-agent chains, or custom model adaptations addressing live ecosystem bottlenecks.',
      icon: Brain,
      glow: 'from-cyber-purple to-pink-500',
      shadowColor: 'rgba(168, 85, 247, 0.25)',
      tags: ['LLMs', 'Neural Nets', 'Agents', 'RAG'],
      examples: ['AI Financial Advisers', 'Predictive Resource Schedulers', 'Smart Code Review Systems'],
      techs: ['Python', 'PyTorch', 'Gemini API', 'LangChain'],
    },
    {
      id: 'track-web3-webdev',
      title: 'Full Stack Web Dev',
      description: 'Craft high-performance, edge-optimized, accessible interfaces. Build scalable platforms, stateful serverless architectures, and responsive micro-services.',
      icon: Code2,
      glow: 'from-cyber-blue to-cyber-cyan',
      shadowColor: 'rgba(59, 130, 246, 0.25)',
      tags: ['React', 'NextJS', 'Edge Computing', 'APIs'],
      examples: ['Collaborative Workspaces', 'Real-time Payment Hubs', 'No-code Analytics Shifters'],
      techs: ['Vite', 'Express', 'TailwindCSS', 'TypeScript'],
    },
    {
      id: 'track-cybersec',
      title: 'Cybersecurity & Trust',
      description: 'Safeguard system assets. Build automated vulnerability detectors, secure credential managers, zero-trust infrastructure dashboards, or decentralized identity protocols.',
      icon: ShieldAlert,
      glow: 'from-red-500 to-cyber-purple',
      shadowColor: 'rgba(239, 68, 68, 0.25)',
      tags: ['Security', 'Zero-Trust', 'OSINT', 'Cryptography'],
      examples: ['Automated Dependency Auditors', 'Hacker Honeypot Displays', 'Encrypted Identity Passports'],
      techs: ['Rust', 'Go', 'Docker', 'Linux Core'],
    },
    {
      id: 'track-startup-innov',
      title: 'Startup Innovation',
      description: 'Unleash disruptive commerce models. Formulate hyper-scalable SaaS nodes, automated client triggers, creator economy instruments, or localized hyper-growth tooling.',
      icon: Rocket,
      glow: 'from-amber-400 to-rose-500',
      shadowColor: 'rgba(251, 191, 36, 0.25)',
      tags: ['SaaS Engine', 'MVP Sprints', 'B2B/B2C', 'Growth Tech'],
      examples: ['Automated Accounting for Freelancers', 'Interactive Local Commerce Shifters'],
      techs: ['Node', 'Stripe API', 'Firebase', 'NextAuth'],
    },
    {
      id: 'track-open-innov',
      title: 'Open Innovation',
      description: 'No barriers. Have a wild prototype that doesn’t fit neat boxes? Gather your team, challenge standard rules, build the future, and prove its viability.',
      icon: HelpCircle,
      glow: 'from-cyan-400 to-emerald-400',
      shadowColor: 'rgba(6, 182, 212, 0.25)',
      tags: ['Wildcard', 'Unorthodox Stack', 'Hardware Hacks', 'Any Tech'],
      examples: ['IoT Automation Hubs', 'Carbon Decryption Systems', 'AI Music Synthesizers'],
      techs: ['Hardware APIs', 'Custom Datastores', 'Uncapped Stack'],
    },
    {
      id: 'track-productivity',
      title: 'Productivity & Utility',
      description: 'Eliminate modern friction. Invent streamlined task automation utilities, distraction-defying systems, or elegant micro-services.',
      icon: Hammer,
      glow: 'from-emerald-400 to-cyber-blue',
      shadowColor: 'rgba(16, 185, 129, 0.25)',
      tags: ['Automation', 'Dev Tools', 'Extensions', 'Workflows'],
      examples: ['Unified Meeting Summarizers', 'Intelligent Browser Action Orchestrators'],
      techs: ['WebExtensions', 'NodeJS', 'SQLite', 'TailwindCSS'],
    },
  ];

  const [activeTrack, setActiveTrack] = useState<string | null>(null);

  return (
    <section id="tracks" className="relative py-28 bg-cyber-dark/80 overflow-hidden">
      {/* Background cyber grid layer (more persistent here) */}
      <div className="absolute inset-0 cyber-grid opacity-30 pointer-events-none" />
      <div className="absolute top-[30%] right-[-10%] w-[500px] h-[500px] bg-cyber-purple/5 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-[20%] left-[-15%] w-[500px] h-[500px] bg-cyber-cyan/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-cyber-purple/30 bg-cyber-purple/10 text-xs text-purple-300 font-mono tracking-wider font-semibold uppercase shadow-[0_0_15px_rgba(168,85,247,0.1)]">
            <Code2 className="w-3.5 h-3.5" />
            HACKATHON_TRACKS
          </div>
          
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white font-sans">
            Choose Your <span className="bg-gradient-to-r from-cyber-cyan via-cyber-blue to-cyber-purple bg-clip-text text-transparent">Battle Ground</span>
          </h2>
          
          <p className="text-gray-400 text-sm sm:text-base font-mono max-w-2xl mx-auto">
            Select one of our specialized problem tracks. Craft a brilliant solution, satisfy the evaluation matrix, and earn recognition.
          </p>
        </div>

        {/* Tracks Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {tracks.map((track, idx) => {
            const Icon = track.icon;
            const isExpanded = activeTrack === track.id;
            
            return (
              <motion.div
                key={track.id}
                layout="position"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.05 }}
                className={`glass rounded-2xl p-6 border relative group flex flex-col justify-between transition-all duration-300 ${isExpanded ? 'border-cyber-cyan/50 ring-1 ring-cyber-cyan/25' : 'border-white/10 hover:border-cyber-purple/30'}`}
                style={{
                  boxShadow: isExpanded 
                    ? `0 10px 40px rgba(0,0,0,0.6), 0 0 25px ${track.shadowColor}` 
                    : '0 4px 30px rgba(0,0,0,0.3)',
                }}
              >
                <div>
                  {/* Track Top Info */}
                  <div className="flex items-center justify-between mb-5">
                    {/* Icon Block */}
                    <div className={`w-11 h-11 rounded-xl flex items-center justify-center bg-gradient-to-br ${track.glow} p-[1px]`}>
                      <div className="w-full h-full rounded-xl bg-black flex items-center justify-center text-white">
                        <Icon className="w-5 h-5 group-hover:rotate-12 transition-transform" />
                      </div>
                    </div>

                    <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded border border-white/5 bg-white/5 text-gray-400">
                      TRACK_0{idx + 1}
                    </span>
                  </div>

                  {/* Title & Description */}
                  <h3 className="text-xl font-bold font-sans text-white mb-3 group-hover:text-cyan-300 transition-colors">
                    {track.title}
                  </h3>
                  
                  <p className="text-gray-400 text-xs sm:text-sm font-sans leading-relaxed mb-6">
                    {track.description}
                  </p>

                  {/* Micro Tags */}
                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {track.tags.map((tag, tIdx) => (
                      <span key={tIdx} className="text-[10px] font-mono uppercase tracking-wider text-purple-300 bg-cyber-purple/10 border border-cyber-purple/20 px-2.5 py-1 rounded-md">
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Collapsible details (Examples and Tech Stack) */}
                  <AnimatePresence initial={false}>
                    {isExpanded && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden border-t border-white/5 pt-4 mt-4 space-y-4 font-sans text-xs"
                      >
                        {/* Examples */}
                        <div className="space-y-1.5">
                          <span className="text-white font-bold tracking-wide uppercase font-mono text-[10px]">Sample Ideas</span>
                          <ul className="list-disc list-inside text-gray-300 space-y-1">
                            {track.examples.map((ex, eIdx) => (
                              <li key={eIdx} className="leading-relaxed">{ex}</li>
                            ))}
                          </ul>
                        </div>

                        {/* Tech Stacks */}
                        <div className="space-y-1.5">
                          <span className="text-white font-bold tracking-wide uppercase font-mono text-[10px]">Reference Techs</span>
                          <div className="flex flex-wrap gap-1.5">
                            {track.techs.map((tech, tcIdx) => (
                              <span key={tcIdx} className="text-[10px] font-mono text-cyan-300 bg-cyber-cyan/10 border border-cyber-cyan/20 px-2 py-0.5 rounded">
                                {tech}
                              </span>
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Bottom Expansion trigger & link */}
                <div className="mt-6 pt-4 border-t border-white/5 flex items-center justify-between">
                  <button
                    onClick={() => setActiveTrack(isExpanded ? null : track.id)}
                    className="text-xs font-bold text-cyber-cyan hover:text-white flex items-center gap-1 cursor-pointer transition-colors"
                  >
                    {isExpanded ? 'Collapse Details' : 'Expand Prompts & Tech'}
                    <ChevronRight className={`w-3.5 h-3.5 transform transition-transform ${isExpanded ? 'rotate-90' : ''}`} />
                  </button>
                  
                  <a
                    href="https://osfhackathon.in/login"
                    className="text-[11px] font-mono font-bold tracking-wider text-white hover:text-cyber-purple flex items-center gap-1 uppercase bg-white/5 px-2.5 py-1.5 rounded-lg border border-white/10 hover:border-cyber-purple/50 transition-colors"
                  >
                    Select
                  </a>
                </div>

              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
