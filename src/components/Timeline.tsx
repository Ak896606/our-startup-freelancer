import { motion } from 'motion/react';
import { Clock, CheckCircle, Flame, Calendar, Sparkles } from 'lucide-react';

export default function Timeline() {
  const schedule = [
    {
      id: 'step-reg-open',
      phase: 'Phase 01',
      title: 'Registration Commencement',
      date: '20 May – 15 June 2026',
      timeLine: 'Portal Open',
      description: 'Registration opens for students and solo innovators from all colleges. Set up your builder profile and browse through preliminary preparation materials.',
      status: 'completed', // completed, active, upcoming
    },
    {
      id: 'step-team-form',
      phase: 'Phase 02',
      title: 'Team Formation & Workspace Setup',
      date: '16 June – 19 June 2026',
      timeLine: 'Team Pitching & Matching',
      description: 'Assemble your dream squad. Form teams of 1 to 4 members on the OSF dashboard, brainstorming concepts and coordinating tech stacks with peers.',
      status: 'active',
    },
    {
      id: 'step-hack-starts',
      phase: 'Phase 03',
      title: 'The Cyber Hackathon Ignition',
      date: '20 June 2026 @ 09:00 AM',
      timeLine: '48 Hour Hackathon Starts',
      description: 'Official opening ceremony, release of final problem statements, and the start of the 48-hour continuous building period. Mentors stand by in active Discord nodes.',
      status: 'upcoming',
    },
    {
      id: 'step-submission',
      phase: 'Phase 04',
      title: 'Final Submission Deadline',
      date: '22 June 2026 @ 09:00 AM',
      timeLine: 'GitHub & Video Submission',
      description: 'Stop building. Teams must upload their working repositories, comprehensive system documentation, and a concise 3-minute video pitch explaining execution.',
      status: 'upcoming',
    },
    {
      id: 'step-results',
      phase: 'Phase 05',
      title: 'The Final Pitches & Awards',
      date: '23 June 2026 @ 04:00 PM onwards',
      timeLine: 'Closing Ceremony & Prizes',
      description: 'Jury presentation and live project showcase by top shortlisted finalists. Final results announced and winner payouts disbursed.',
      status: 'upcoming',
    },
  ];

  return (
    <section id="timeline" className="relative py-28 bg-cyber-dark overflow-hidden">
      {/* Glow overlays */}
      <div className="absolute top-1/4 right-[5%] w-80 h-80 bg-cyber-purple/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-[5%] w-85 h-85 bg-cyber-blue/5 rounded-full blur-[110px] pointer-events-none" />

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-cyber-cyan/30 bg-cyber-cyan/10 text-xs text-cyan-300 font-mono tracking-wider font-semibold uppercase shadow-[0_0_15px_rgba(6,182,212,0.1)]">
            <Clock className="w-3.5 h-3.5" />
            TIMELINE_GUIDE
          </div>
          
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white font-sans">
            The Roadmap to <span className="bg-gradient-to-r from-cyber-purple to-cyber-cyan bg-clip-text text-transparent">Glory</span>
          </h2>
          
          <p className="text-gray-400 text-sm sm:text-base font-mono max-w-xl mx-auto">
            Mark your dates. Follow our structural phases from standard registrations to final live pitches and bounty distribution.
          </p>
        </div>

        {/* Custom Timeline Layout */}
        <div className="relative max-w-4xl mx-auto">
          {/* Vertical Connecting line */}
          <div className="absolute left-4 md:left-1/2 md:-translate-x-1/2 top-4 bottom-4 w-[2px] bg-gradient-to-b from-cyber-purple/60 via-cyber-blue/40 to-white/5" />

          {/* Timeline Cards */}
          <div className="space-y-12">
            {schedule.map((item, idx) => {
              const isEven = idx % 2 === 0;
              const isCompleted = item.status === 'completed';
              const isActive = item.status === 'active';
              
              return (
                <div key={item.id} className="relative flex flex-col md:flex-row items-stretch">
                  
                  {/* Outer circle layout */}
                  <div className="absolute left-4 md:left-1/2 md:-translate-x-1/2 top-6 z-20 flex items-center justify-center">
                    <motion.div
                      initial={{ scale: 0.8 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true }}
                      className={`w-6.5 h-6.5 rounded-full border-2 flex items-center justify-center ${
                        isCompleted 
                          ? 'bg-cyber-purple border-cyber-purple shadow-[0_0_12px_rgba(168,85,247,0.7)] text-white' 
                          : isActive 
                            ? 'bg-cyber-dark border-cyber-cyan shadow-[0_0_12px_rgba(6,182,212,0.7)] text-cyber-cyan' 
                            : 'bg-cyber-dark border-white/20 text-gray-600'
                      }`}
                    >
                      {isCompleted ? (
                        <CheckCircle className="w-4.5 h-4.5 text-white" />
                      ) : isActive ? (
                        <Flame className="w-4 h-4 text-cyber-cyan animate-pulse" />
                      ) : (
                        <div className="w-1.5 h-1.5 rounded-full bg-white/30" />
                      )}
                    </motion.div>
                  </div>

                  {/* Left spacer/card (desktop only) */}
                  <div className="hidden md:block w-1/2 p-4 text-right">
                    {isEven && (
                      <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="pr-6 space-y-2.5"
                      >
                        <div className="glass p-5 rounded-xl border border-white/10 text-right hover:border-cyber-purple/40 transition-all duration-300">
                          <span className="text-[10px] font-mono text-cyber-purple font-bold tracking-widest block mb-1">{item.phase}</span>
                          <div className="text-xs font-mono text-cyan-400 font-semibold mb-2">{item.date}</div>
                          <h3 className="text-base font-bold text-white tracking-tight mb-2">{item.title}</h3>
                          <p className="text-gray-400 text-xs leading-relaxed mb-3">{item.description}</p>
                          <span className="inline-block text-[10px] font-mono uppercase px-2.5 py-0.5 rounded-full border border-cyber-purple/20 bg-cyber-purple/5 text-purple-300">
                            {item.timeLine}
                          </span>
                        </div>
                      </motion.div>
                    )}
                  </div>

                  {/* Right spacer/card */}
                  <div className="w-full md:w-1/2 p-4 pl-12 md:pl-4 text-left">
                    {!isEven ? (
                      <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="md:pl-6 space-y-2.5"
                      >
                        <div className="glass p-5 rounded-xl border border-white/10 text-left hover:border-cyber-cyan/40 transition-all duration-300">
                          <span className="text-[10px] font-mono text-cyber-cyan font-bold tracking-widest block mb-1">{item.phase}</span>
                          <div className="text-xs font-mono text-purple-300 font-semibold mb-2">{item.date}</div>
                          <h3 className="text-base font-bold text-white tracking-tight mb-2">{item.title}</h3>
                          <p className="text-gray-400 text-xs leading-relaxed mb-3">{item.description}</p>
                          <span className="inline-block text-[10px] font-mono uppercase px-2.5 py-0.5 rounded-full border border-cyber-cyan/20 bg-cyber-cyan/5 text-cyan-300">
                            {item.timeLine}
                          </span>
                        </div>
                      </motion.div>
                    ) : (
                      /* Mobile layout helper to duplicate card block to the right if isEven on mobile scale */
                      <motion.div
                        initial={{ opacity: 0, y: 15 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="md:hidden space-y-2.5"
                      >
                        <div className="glass p-5 rounded-xl border border-white/10 text-left hover:border-cyber-purple/40 transition-all duration-300">
                          <span className="text-[10px] font-mono text-cyber-purple font-bold tracking-widest block mb-1">{item.phase}</span>
                          <div className="text-xs font-mono text-cyan-400 font-semibold mb-2">{item.date}</div>
                          <h3 className="text-base font-bold text-white tracking-tight mb-2">{item.title}</h3>
                          <p className="text-gray-400 text-xs leading-relaxed mb-3">{item.description}</p>
                          <span className="inline-block text-[10px] font-mono uppercase px-2.5 py-0.5 rounded-full border border-cyber-purple/20 bg-cyber-purple/5 text-purple-300">
                            {item.timeLine}
                          </span>
                        </div>
                      </motion.div>
                    )}
                  </div>

                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
