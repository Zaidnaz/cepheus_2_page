"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Calendar, MapPin, Trophy, Camera, TerminalSquare, Sparkles, Activity } from "lucide-react";
import RocketScene from "@/components/RocketScene";
import AmbientSpace from "@/components/AmbientSpace";
import FunkyFactCard from "@/components/FunkyFactCard";
import Countdown from "@/components/Countdown";
import HiddenTerminal from "@/components/HiddenTerminal";
import TiltCard from "@/components/TiltCard";
import Navbar from "@/components/Navbar";

const KONAMI_CODE = ["ArrowUp", "ArrowUp", "ArrowDown", "ArrowDown", "ArrowLeft", "ArrowRight", "ArrowLeft", "ArrowRight", "b", "a"];

const DevfolioIcon = () => (
  <svg className="w-6 h-6 fill-current" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 115.46 123.46">
    <path d="M115.46 68a55.43 55.43 0 0 1-50.85 55.11S28.12 124 16 123a12.6 12.6 0 0 1-10.09-7.5 15.85 15.85 0 0 0 5.36 1.5c4 .34 10.72.51 20.13.51 13.82 0 28.84-.38 29-.38h.26a60.14 60.14 0 0 0 54.72-52.47c.05 1.05.08 2.18.08 3.34z" />
    <path d="M110.93 55.87A55.43 55.43 0 0 1 60.08 111s-36.48.92-48.58-.12C5 110.29.15 104.22 0 97.52l.2-83.84C.38 7 5.26 1.2 11.54.33 23.64-.67 60.08.12 60.08.12a55.43 55.43 0 0 1 50.85 55.75z" />
  </svg>
);

// Upgraded Section Header with Orbitron Font
const SectionHeader = ({ title }: { title: string }) => (
  <motion.h2 
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-100px" }}
    className="font-orbitron text-4xl md:text-5xl font-black mb-12 text-center tracking-wider"
  >
    <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-500">{title}</span>
  </motion.h2>
);

export default function CepheusLanding() {
  const [appState, setAppState] = useState<'calibrating' | 'launch' | 'ready'>('calibrating');
  const [warpSpeed, setWarpSpeed] = useState(false);
  const [terminalOpen, setTerminalOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  // Mobile Tracking (Removed Mouse Tracking for Native Cursor)
  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    handleResize(); 
    window.addEventListener("resize", handleResize);
    
    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  // Calibrating Loader
  useEffect(() => {
    if (appState === 'calibrating') {
      const timer = setTimeout(() => setAppState('launch'), 2500);
      return () => clearTimeout(timer);
    }
  }, [appState]);

  // Konami Code listener
  useEffect(() => {
    let keySequence: string[] = [];
    const handleKeyDown = (e: KeyboardEvent) => {
      keySequence.push(e.key);
      keySequence = keySequence.slice(-KONAMI_CODE.length);
      if (keySequence.join(",") === KONAMI_CODE.join(",")) {
        setWarpSpeed(true);
        setTimeout(() => setWarpSpeed(false), 5000);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    // Removed cursor-none
    <main className="bg-[#0a001a] text-white overflow-x-hidden relative font-sans">
      
      <AnimatePresence mode="wait">
        
        {/* STAGE 1: CALIBRATING */}
        {appState === 'calibrating' && (
          <motion.div 
            key="calibrating"
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#0a001a]"
          >
            <Activity className="w-12 h-12 text-[#b2ff05] animate-pulse mb-4" />
            <div className="text-sm font-mono tracking-[0.3em] text-purple-300">CALIBRATING SENSORS...</div>
            <div className="w-48 h-1 bg-white/10 mt-4 rounded-full overflow-hidden">
              <motion.div initial={{ width: 0 }} animate={{ width: "100%" }} transition={{ duration: 2.5, ease: "linear" }} className="h-full bg-[#b2ff05]" />
            </div>
          </motion.div>
        )}

        {/* STAGE 2: ROCKET LAUNCH */}
        {appState === 'launch' && (
          <motion.div key="launch" exit={{ opacity: 0, transition: { duration: 1 } }} className="fixed inset-0 z-50">
            <RocketScene onComplete={() => setAppState('ready')} />
            <motion.div 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              transition={{ delay: 1, duration: 1 }}
              className="absolute bottom-32 md:bottom-1/4 left-1/2 -translate-x-1/2 w-full px-4 text-center z-[60] pointer-events-none"
            >
              <span className="text-base md:text-2xl font-orbitron font-bold tracking-[0.1em] md:tracking-[0.3em] text-purple-300 drop-shadow-xl">
                IGNITING CEPHEUS...
              </span>
            </motion.div>
          </motion.div>
        )}

        {/* STAGE 3: FULL WEBSITE */}
        {appState === 'ready' && (
          <motion.div
            key="ready"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.5 }}
            className="relative w-full"
          >
            {/* 3D Background - Fixed behind everything */}
            <AmbientSpace warpSpeed={warpSpeed} isMobile={isMobile} />
            
            {/* Floating UI Elements */}
            <FunkyFactCard isMobile={isMobile} />
            <HiddenTerminal isOpen={terminalOpen} onClose={() => setTerminalOpen(false)} />
            <Navbar />

            {/* Scrollable Content Container */}
            <div className="relative z-10 w-full pt-16 md:pt-0">
              
              {/* --- SECTION 1: HOME --- */}
              <section id="home" className="min-h-screen flex flex-col items-center justify-center pb-12 px-4 relative">
                
                {/* Header Logos in Document Flow */}
                <div className="w-full flex justify-between items-center opacity-90 max-w-7xl mx-auto mb-16 md:mb-12 mt-12 md:mt-32">
                  <div className="flex items-center">
                    <img src="/atria-logo.png" alt="Atria" className="h-10 md:h-14 w-auto object-contain" />
                  </div>
                  <div className="flex flex-col md:flex-row items-end md:items-center gap-3 md:gap-4">
                    <img src="/gdg-logo.png" alt="GDG" className="h-6 md:h-10 w-auto object-contain" />
                    <img src="/codeclub-logo.png" alt="Code Club" className="h-6 md:h-10 w-auto object-contain" />
                  </div>
                </div>

                {/* Easter Egg Teaser */}
                <motion.div 
                  initial={{ opacity: 0, y: -20 }} animate={{ opacity: 0.7, y: 0 }} transition={{ delay: 2, duration: 1 }}
                  className="flex items-center gap-2 pointer-events-none bg-white/5 px-4 py-1.5 rounded-full border border-[#b2ff05]/30 backdrop-blur-md mb-8"
                >
                  <Sparkles className="w-3 h-3 text-[#b2ff05]" />
                  <span className="text-[10px] md:text-xs font-mono tracking-[0.2em] text-[#b2ff05] uppercase whitespace-nowrap">
                    Easter Eggs Detected
                  </span>
                </motion.div>

                {/* Main Hero */}
                <div className="text-center max-w-4xl mx-auto pointer-events-none flex-1 flex flex-col justify-center">
                  <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.2 }} className="inline-block mb-4 px-4 py-1.5 rounded-full border border-purple-500/30 bg-purple-500/10 backdrop-blur-sm text-purple-300 text-sm font-mono self-center">
                    Launch Sequence Initiated
                  </motion.div>
                  
                  <motion.h1 
                    initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.4 }} 
                    className="font-orbitron text-6xl md:text-8xl lg:text-9xl font-black tracking-widest mb-2 drop-shadow-2xl"
                  >
                    <motion.span animate={{ opacity: [1, 0.8, 1], x: [0, -2, 2, 0] }} transition={{ duration: 0.15, repeat: Infinity, repeatDelay: 5 }} className="text-white inline-block">
                      CEPH
                    </motion.span>
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-[#b2ff05]">EUS</span>
                    <span className="block font-orbitron text-4xl md:text-6xl mt-2 text-gray-300">2026</span>
                  </motion.h1>

                  <Countdown />

                  <motion.p initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.6 }} className="text-base md:text-xl text-gray-400 mt-8 mb-8 max-w-2xl mx-auto px-4 leading-relaxed font-light">
                    Join the ultimate space-themed hackathon. Build the future, solve complex problems, and elevate your skills to the cosmos.
                  </motion.p>

                  <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.8 }} className="flex flex-col items-center justify-center pointer-events-auto gap-4">
                    <a href="https://cepheus-2.devfolio.co/overview" target="_blank" rel="noopener noreferrer" className="group relative flex items-center gap-3 px-8 py-4 bg-[#3770FF] hover:bg-[#2054D8] text-white font-semibold rounded-xl transition-all shadow-[0_0_30px_rgba(55,112,255,0.4)] hover:-translate-y-1">
                      <DevfolioIcon />
                      <span className="text-lg">Apply with Devfolio</span>
                    </a>

                    <a href="https://anywhere-astronaut.netlify.app/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-6 py-2.5 text-[#b2ff05] hover:text-black hover:bg-[#b2ff05] text-sm font-bold font-mono transition-colors group border border-[#b2ff05]/50 rounded-full mt-2">
                      <Camera className="w-4 h-4" />
                      <span>Take a photo with our AR Astronaut</span>
                      <span className="group-hover:translate-x-1 transition-transform">→</span>
                    </a>
                  </motion.div>
                </div>
              </section>

              {/* --- SECTION 2: ABOUT US --- */}
              <section id="about" className="min-h-screen flex flex-col items-center justify-center py-24 px-4 md:px-8 max-w-5xl mx-auto">
                <SectionHeader title="About The Mission" />
                <div className="bg-white/5 border border-white/10 backdrop-blur-xl p-8 md:p-12 rounded-3xl shadow-2xl text-center">
                  <p className="text-gray-300 text-lg md:text-xl leading-relaxed">
                    [Dummy Data] Cepheus 2.0 is more than just a hackathon. It is a 48-hour launchpad for developers, designers, and visionaries. We provide the fuel; you build the rocket. Stay tuned for full mission details!
                  </p>
                </div>
              </section>

              {/* --- SECTION 3: TRACKS --- */}
              <section id="tracks" className="min-h-screen flex flex-col items-center justify-center py-24 px-4 md:px-8 max-w-6xl mx-auto">
                <SectionHeader title="Hackathon Tracks" />
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full">
                  {[1, 2, 3, 4, 5, 6].map((track) => (
                    <div key={track} className="bg-black/40 border border-purple-500/20 backdrop-blur-md p-8 rounded-2xl hover:border-purple-500/50 transition-colors">
                      <h3 className="font-orbitron text-2xl font-bold mb-2 text-purple-300">Track {track}</h3>
                      <p className="text-gray-400 text-sm">Theme description incoming. Prepare your specialized skills for this sector.</p>
                    </div>
                  ))}
                </div>
              </section>

              {/* --- SECTION 4: PRIZES --- */}
              <section id="prizes" className="min-h-[80vh] flex flex-col items-center justify-center py-24 px-4 md:px-8 max-w-6xl mx-auto">
                <SectionHeader title="The Spoils" />
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full pointer-events-none">
                  <TiltCard>
                    <div className="h-full bg-white/5 border border-white/10 backdrop-blur-xl p-8 rounded-3xl shadow-2xl flex flex-col items-center text-center">
                      <Trophy className="w-12 h-12 text-[#b2ff05] mb-6" />
                      <h3 className="font-orbitron text-3xl font-bold mb-3">₹50K Prize</h3>
                      <p className="text-gray-400 leading-relaxed">Top tier hardware, cash bounties, and exclusive swags for the ultimate conquerors.</p>
                    </div>
                  </TiltCard>
                  <TiltCard>
                    <div className="h-full bg-white/5 border border-white/10 backdrop-blur-xl p-8 rounded-3xl shadow-2xl flex flex-col items-center text-center">
                      <Calendar className="w-12 h-12 text-purple-400 mb-6" />
                      <h3 className="font-orbitron text-3xl font-bold mb-3">22-23 April</h3>
                      <p className="text-gray-400 leading-relaxed">48 hours of uninterrupted building, innovation, and intense problem-solving.</p>
                    </div>
                  </TiltCard>
                  <TiltCard>
                    <div className="h-full bg-white/5 border border-white/10 backdrop-blur-xl p-8 rounded-3xl shadow-2xl flex flex-col items-center text-center">
                      <MapPin className="w-12 h-12 text-blue-400 mb-6" />
                      <h3 className="font-orbitron text-2xl font-bold mb-3">Atria Institute</h3>
                      <p className="text-gray-400 leading-relaxed">ASKB Campus, Anand Nagar, Bengaluru - 560024. Your physical launch base.</p>
                    </div>
                  </TiltCard>
                </div>
              </section>

              {/* --- SECTION 5: SPONSORS --- */}
              <section id="sponsors" className="min-h-[60vh] flex flex-col items-center justify-center py-24 px-4">
                <SectionHeader title="Our Sponsors" />
                <div className="flex flex-wrap justify-center gap-8 opacity-50 grayscale">
                  <div className="w-40 h-20 bg-white/10 rounded-lg flex items-center justify-center backdrop-blur-md">Sponsor Logo</div>
                  <div className="w-40 h-20 bg-white/10 rounded-lg flex items-center justify-center backdrop-blur-md">Sponsor Logo</div>
                  <div className="w-40 h-20 bg-white/10 rounded-lg flex items-center justify-center backdrop-blur-md">Sponsor Logo</div>
                </div>
              </section>

              {/* --- SECTION 6: TEAMS --- */}
              <section id="teams" className="min-h-[60vh] flex flex-col items-center justify-center py-24 px-4">
                <SectionHeader title="Command Crew" />
                <p className="text-gray-400 italic">Crew manifests are currently classified. Check back soon.</p>
              </section>

              {/* --- SECTION 7: FAQS --- */}
              <section id="faqs" className="min-h-screen flex flex-col items-center justify-center py-24 px-4 md:px-8 max-w-4xl mx-auto w-full">
                <SectionHeader title="Transmission Logs (FAQ)" />
                <div className="w-full flex flex-col gap-4">
                  {[1, 2, 3, 4].map((faq) => (
                    <div key={faq} className="bg-white/5 border border-white/10 backdrop-blur-md p-6 rounded-xl w-full">
                      <h4 className="font-bold text-lg mb-2 text-white">Dummy Question {faq}?</h4>
                      <p className="text-gray-400 text-sm">Dummy answer for the transmission log. We will update these data nodes shortly.</p>
                    </div>
                  ))}
                </div>
              </section>

              {/* --- SECTION 8: CONTACT US (Footer) --- */}
              <section id="contact" className="py-24 px-4 flex flex-col items-center justify-center border-t border-white/10 bg-black/40 backdrop-blur-lg">
                <SectionHeader title="Communicate" />
                
                <button 
                  onClick={() => setTerminalOpen(!terminalOpen)}
                  className="mb-12 text-purple-400/50 hover:text-[#b2ff05] font-mono tracking-[0.2em] flex items-center gap-2 transition-colors cursor-pointer pointer-events-auto"
                >
                  <TerminalSquare className="w-5 h-5" />
                  Access Root Terminal
                </button>

                <div className="flex flex-col md:flex-row justify-center items-center gap-8 md:gap-16 text-sm md:text-base pointer-events-auto">
                  <div className="flex flex-col items-center gap-2">
                    <span className="text-gray-500 font-mono uppercase tracking-widest text-xs">Node Alpha</span>
                    <span className="font-orbitron font-bold text-lg tracking-wider">Mahamad Zaid</span> 
                    <a href="tel:+919535670776" className="text-purple-300 hover:text-[#b2ff05] transition-colors">+91 95356 70776</a>
                  </div>
                  <div className="flex flex-col items-center gap-2">
                    <span className="text-gray-500 font-mono uppercase tracking-widest text-xs">Node Bravo</span>
                    <span className="font-orbitron font-bold text-lg tracking-wider">Sulaiman Shariff</span> 
                    <a href="tel:+918792345338" className="text-purple-300 hover:text-[#b2ff05] transition-colors">+91 87923 45338</a>
                  </div>
                </div>
                
                <p className="mt-16 text-gray-600 font-mono text-xs uppercase tracking-widest text-center">
                  End of Transmission // CEPHEUS 2026
                </p>
              </section>

            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}