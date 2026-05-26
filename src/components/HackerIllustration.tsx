import { motion } from 'motion/react';
import { Terminal, Shield, Code, Cpu, Binary, Brain, Globe, Sparkles } from 'lucide-react';

export default function HackerIllustration() {
  return (
    <div className="relative w-full aspect-square max-w-[500px] mx-auto flex items-center justify-center">
      {/* Dynamic Background Glow Rings */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="absolute w-[80%] h-[80%] rounded-full bg-cyber-purple/15 blur-[80px] animate-pulse-glow" style={{ animationDuration: '6s' }} />
        <div className="absolute w-[60%] h-[60%] rounded-full bg-cyber-cyan/15 blur-[60px] animate-pulse-glow" style={{ animationDuration: '4s' }} />
        <div className="absolute w-[40%] h-[40%] rounded-full bg-cyber-blue/15 blur-[40px] animate-pulse-glow" style={{ animationDuration: '8s' }} />
      </div>

      {/* Cyber Rotating Radar Ring */}
      <motion.div
        className="absolute w-[90%] h-[90%] rounded-full border border-dashed border-cyber-cyan/20 pointer-events-none"
        animate={{ rotate: 360 }}
        transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
      />
      <motion.div
        className="absolute w-[70%] h-[70%] rounded-full border border-cyber-purple/20 pointer-events-none"
        animate={{ rotate: -360 }}
        transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
      />

      {/* Centerpiece Isometric Tech Grid/Console */}
      <div className="relative w-[85%] h-[85%] flex items-center justify-center">
        {/* Core Main Terminal Emulator (Glassmorphism) */}
        <motion.div
          className="absolute z-10 w-[78%] h-[58%] glass-card rounded-xl p-4 border border-white/10 shadow-2xl flex flex-col overflow-hidden"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          {/* Windows Titlebar */}
          <div className="flex items-center justify-between pb-2 mb-2 border-b border-white/5 font-mono text-[10px] text-gray-400">
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
              <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/80" />
              <span className="w-2.5 h-2.5 rounded-full bg-green-500/80" />
              <span className="ml-2 text-[10px] text-cyber-cyan/90 uppercase tracking-widest font-semibold flex items-center gap-1">
                <Terminal className="w-3 h-3 text-cyber-cyan animate-pulse" /> OSF_HACK_SHELL
              </span>
            </div>
            <span className="text-[10px] font-mono text-cyan-400">SYS_OK: 2K26</span>
          </div>

          {/* Terminal Code Mock Content */}
          <div className="flex-1 font-mono text-[11px] leading-relaxed text-gray-300 space-y-1 select-none overflow-hidden">
            <div className="text-gray-500 flex items-center gap-1">
              <span className="text-cyber-purple font-bold">~</span> npx invite-hackers --osf
            </div>
            <div className="text-emerald-400 flex items-center gap-1 animate-pulse">
              <span className="text-emerald-500 font-bold">&gt;&gt;</span> CONNECTING_TO_NODES_INDIA...
            </div>
            <div className="text-cyber-cyan">
              <span className="text-cyber-purple font-bold">struct</span> Participant {'{'}
            </div>
            <div className="pl-4 text-purple-200">
              name: <span className="text-cyan-300">"Startup Innovator"</span>,
            </div>
            <div className="pl-4 text-purple-200">
              skills: [<span className="text-amber-300">"AI/ML"</span>, <span className="text-amber-300">"Cyberpunk-UI"</span>],
            </div>
            <div className="pl-4 text-purple-200">
              mission: <span className="text-emerald-400">"Solve Real-world Problems"</span>
            </div>
            <div className="text-cyber-cyan">{'}'}</div>
            
            <div className="pt-2 text-yellow-400 font-semibold flex items-center gap-1.5 text-[10px]">
              <Cpu className="w-3 h-3 text-yellow-400 animate-spin" style={{ animationDuration: '4s' }} /> PRIZE_POOL = "₹ 2,00,000+"
            </div>
          </div>
        </motion.div>

        {/* Floating Futuristic Secondary Widgets */}
        
        {/* Top-Right Widget: Neural Node / AI */}
        <motion.div
          className="absolute top-1 right-2 z-20 w-[38%] glass-card rounded-lg p-2.5 border border-cyber-purple/30 shadow-lg"
          animate={{
            y: [0, -6, 0],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <div className="flex items-center gap-1.5 mb-1">
            <div className="w-1.5 h-1.5 rounded-full bg-cyber-purple animate-ping" />
            <span className="text-[9px] font-mono text-cyber-purple font-bold tracking-wider">AI/ML TRACK</span>
          </div>
          <p className="text-[10px] text-gray-300 font-mono leading-tight">model_acc_v2: <span className="text-purple-400">99.8%</span></p>
          <div className="mt-1.5 h-1 bg-white/5 rounded-full overflow-hidden">
            <motion.div 
              className="h-full bg-gradient-to-r from-cyber-purple to-cyber-blue" 
              animate={{ width: ['0%', '98%', '98%', '0%'] }}
              transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
            />
          </div>
        </motion.div>

        {/* Bottom-Left Widget: Cybersecurity / Decryption */}
        <motion.div
          className="absolute bottom-1.5 left-0 z-20 w-[42%] glass-card rounded-lg p-2.5 border border-cyber-cyan/30 shadow-lg"
          animate={{
            y: [0, 8, 0],
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <div className="flex items-center gap-1.5 mb-1.5">
            <Shield className="w-3.5 h-3.5 text-cyber-cyan animate-pulse" />
            <span className="text-[9px] font-mono text-cyber-cyan font-bold tracking-wider">SECURE NODE</span>
          </div>
          <div className="flex justify-between items-center text-[9px] text-gray-400 font-mono">
            <span>KEY_HASH:</span>
            <span className="text-emerald-400">AES_256</span>
          </div>
          <div className="mt-1 text-[9px] font-mono text-gray-500 overflow-hidden text-ellipsis whitespace-nowrap">
            0x4FF8...E98AC001
          </div>
        </motion.div>

        {/* Decorative Floating Cyber Particles */}
        {/* Floating Bracket Left */}
        <motion.div
          className="absolute left-6 top-[25%] z-20 text-3xl font-mono text-cyber-purple/40 pointer-events-none select-none"
          animate={{ x: [-5, 5, -5], y: [-10, 10, -10], rotate: [0, 15, 0] }}
          transition={{ duration: 6, repeat: Infinity }}
        >
          {"{"}
        </motion.div>

        {/* Floating Bracket Right */}
        <motion.div
          className="absolute right-10 bottom-[20%] z-20 text-3xl font-mono text-cyber-cyan/40 pointer-events-none select-none"
          animate={{ x: [5, -5, 5], y: [10, -10, 10], rotate: [0, -15, 0] }}
          transition={{ duration: 7, repeat: Infinity }}
        >
          {"}"}
        </motion.div>

        {/* Small Node Connected Lines */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-45" viewBox="0 0 400 400">
          <motion.path
            d="M 100 80 Q 150 150 200 180"
            fill="none"
            stroke="rgba(168, 85, 247, 0.25)"
            strokeWidth="1.5"
            strokeDasharray="4 4"
            animate={{ strokeDashoffset: [20, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
          />
          <motion.path
            d="M 320 280 Q 250 200 200 180"
            fill="none"
            stroke="rgba(6, 182, 212, 0.25)"
            strokeWidth="1.5"
            strokeDasharray="4 4"
            animate={{ strokeDashoffset: [0, 20] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
          />
          {/* Glowing node coordinates */}
          <circle cx="100" cy="80" r="4" fill="#a855f7" />
          <circle cx="320" cy="280" r="4" fill="#06b6d4" />
          <circle cx="200" cy="180" r="3" fill="#3b82f6" />
        </svg>

        {/* Flying glowing badges around */}
        <div className="absolute top-[40%] -left-6 z-20 w-10 h-10 rounded-full bg-cyber-purple/10 border border-cyber-purple/40 flex items-center justify-center text-cyber-purple shadow-xl animate-float">
          <Binary className="w-5 h-5" />
        </div>
        <div className="absolute top-[18%] left-[25%] z-20 w-8 h-8 rounded-full bg-cyber-blue/10 border border-cyber-blue/40 flex items-center justify-center text-cyber-blue shadow-xl animate-float" style={{ animationDelay: '1.5s' }}>
          <Sparkles className="w-4 h-4" />
        </div>
        <div className="absolute bottom-[40%] -right-6 z-20 w-10 h-10 rounded-full bg-cyber-cyan/10 border border-cyber-cyan/40 flex items-center justify-center text-cyber-cyan shadow-xl animate-float" style={{ animationDelay: '0.7s' }}>
          <Brain className="w-5 h-5" />
        </div>
      </div>
    </div>
  );
}
