import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { HelpCircle, ChevronDown, MessageSquareCode } from 'lucide-react';

export default function FAQ() {
  const faqs = [
    {
      id: 'faq-who',
      question: 'Who is eligible to participate in OSF HackOne 2K26?',
      answer: 'Any student currently enrolled in an undergraduate (UG), postgraduate (PG), or diploma course in India is eligible to join. We welcome thinkers, designers, coders, and system engineers from all streams (Engineering, Arts, Science, Commerce).',
      category: 'Eligibility',
    },
    {
      id: 'faq-teamsize',
      question: 'Do I need a team, or can I participate solo?',
      answer: 'You can participate solo or in teams of up to 4 members. If you join solo, you can seek out teammates during our dedicated Team Formation window (16 June – 19 June) using the OSF dashboard matching nodes.',
      category: 'Formations',
    },
    {
      id: 'faq-fees',
      question: 'What is the registration fee for OSF HackOne?',
      answer: "There are absolutely zero registration or entry charges. It is completely free of cost, sponsored by Our Startup Freelancer and our partner ecosystem.",
      category: 'Cost',
    },
    {
      id: 'faq-location',
      question: 'Is this hackathon online or in-person?',
      answer: 'The event is completely virtual and online. You can code comfortably from anywhere. Interaction, mentoring sessions, and checkpoints will be held over Discord and the official OSF dashboard, with final evaluation pitch videos uploaded to GitHub/Vimeo.',
      category: 'Venue',
    },
    {
      id: 'faq-intellectual',
      question: 'Who owns the intellectual property of the built projects?',
      answer: 'The participating developers own 100% of the Intellectual Property (IP) for any project built during OSF HackOne. You are free to open-source it or turn it into a commercial startup!',
      category: 'IP Rights',
    },
    {
      id: 'faq-evaluation',
      question: 'What are the main parameters of judging?',
      answer: 'Submissions are assessed out of 100 points: Concept innovation (25%), Technical complexity & architecture (25%), Practicality & design polish (25%), and Pitch presentation quality (25%).',
      category: 'Judging',
    },
  ];

  const [openId, setOpenId] = useState<string | null>(null);

  const toggleFaq = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section id="faq" className="relative py-28 bg-cyber-dark z-10 overflow-hidden border-t border-white/5">
      {/* Background neon blobs */}
      <div className="absolute top-[30%] right-[10%] w-72 h-72 bg-cyber-purple/5 rounded-full blur-[110px] pointer-events-none" />
      <div className="absolute bottom-[20%] left-[8%] w-80 h-80 bg-cyber-cyan/5 rounded-full blur-[115px] pointer-events-none" />

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        
        {/* Header Block */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-cyber-cyan/30 bg-cyber-cyan/10 text-xs text-cyan-300 font-mono tracking-wider font-semibold uppercase shadow-[0_0_15px_rgba(6,182,212,0.1)]">
            <HelpCircle className="w-3.5 h-3.5 animate-bounce" />
            SUPPORT_ANSWERS
          </div>
          
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white font-sans">
            Frequently Asked <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyber-cyan to-cyber-purple">Questions</span>
          </h2>
          
          <p className="text-gray-400 text-sm sm:text-base font-mono max-w-md mx-auto">
            Got queries? We have answers. If you still have bottlenecks, connect directly through our support channel.
          </p>
        </div>

        {/* Accordions */}
        <div className="max-w-4xl mx-auto space-y-4">
          {faqs.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div
                key={faq.id}
                className={`glass rounded-2xl border transition-all duration-300 overflow-hidden ${
                  isOpen 
                    ? 'border-cyber-purple bg-cyber-purple/5 shadow-[0_0_20px_rgba(168,85,247,0.15)]' 
                    : 'border-white/10 hover:border-white/20'
                }`}
              >
                {/* Trigger Button */}
                <button
                  onClick={() => toggleFaq(faq.id)}
                  className="w-full text-left px-6 py-5 flex items-center justify-between gap-4 cursor-pointer focus:outline-none"
                >
                  <div className="flex items-center gap-3.5">
                    <span className="text-[10px] font-mono uppercase bg-white/5 text-gray-500 rounded border border-white/5 px-2 py-0.5 shrink-0">
                      {faq.category}
                    </span>
                    <h4 className={`text-sm sm:text-base font-bold font-sans tracking-tight transition-colors ${isOpen ? 'text-cyber-purple' : 'text-gray-200'}`}>
                      {faq.question}
                    </h4>
                  </div>
                  <ChevronDown className={`w-5 h-5 text-gray-400 shrink-0 transform transition-transform duration-300 ${isOpen ? 'rotate-180 text-cyber-purple' : ''}`} />
                </button>

                {/* Collapsible Content */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="px-6 pb-6 pt-1 border-t border-white/5 text-xs sm:text-sm text-gray-300 font-sans leading-relaxed">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* Direct Contact Button */}
        <div className="mt-12 text-center">
          <div className="inline-flex flex-col sm:flex-row items-center gap-4 p-5 rounded-2xl glass border border-white/10 max-w-xl mx-auto">
            <div className="w-10 h-10 rounded-xl bg-cyber-purple/10 border border-cyber-purple/20 flex items-center justify-center text-cyber-purple">
              <MessageSquareCode className="w-5 h-5" />
            </div>
            <div className="text-left space-y-1">
              <div className="text-sm font-bold text-gray-200 font-sans">Still have unanswered queries?</div>
              <div className="text-xs text-gray-400 font-mono">Talk to our live student success nodes on the support pipeline.</div>
            </div>
            <a
              href="https://osfhackathon.in/login"
              className="px-4.5 py-2 rounded-xl text-xs font-bold font-sans bg-cyber-purple hover:bg-purple-600 text-white shadow-md transition-all shrink-0"
            >
              Raise Ticket
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}
