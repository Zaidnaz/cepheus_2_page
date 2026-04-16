"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles } from "lucide-react";

const cepheusFacts = [
  "Cepheus is named after the mythological King of Aethiopia.",
  "Delta Cephei is a critical 'standard candle' used by astronomers to measure the true scale of the universe.",
  "It is home to the Garnet Star (Mu Cephei), a red supergiant so massive it could swallow Jupiter's orbit.",
  "It is a circumpolar constellation—meaning it never sets below the horizon in the northern hemisphere."
];

export default function InteractiveSpace() {
  const [factIndex, setFactIndex] = useState(0);

  // Auto-cycle through the facts every 6 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setFactIndex((prev) => (prev + 1) % cepheusFacts.length);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
      
      {/* --- FLOATING / DRAGGABLE ASTRONAUT 1 --- */}
      <motion.div
        drag
        dragMomentum={false}
        animate={{ y: [0, -20, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-[20%] left-[10%] w-24 h-24 md:w-32 md:h-32 pointer-events-auto cursor-grab active:cursor-grabbing hover:scale-110"
      >
        <img 
          src="https://cdn-icons-png.flaticon.com/512/1198/1198305.png" 
          alt="Astronaut" 
          className="w-full h-full filter invert drop-shadow-[0_0_15px_rgba(255,255,255,0.3)]" 
        />
      </motion.div>

      {/* --- FLOATING / DRAGGABLE ASTRONAUT 2 --- */}
      <motion.div
        drag
        dragMomentum={false}
        animate={{ y: [0, 25, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="absolute top-[60%] right-[10%] w-28 h-28 md:w-40 md:h-40 pointer-events-auto cursor-grab active:cursor-grabbing hover:scale-110"
      >
        <img 
          src="https://cdn-icons-png.flaticon.com/512/1198/1198305.png" 
          alt="Astronaut" 
          className="w-full h-full filter invert drop-shadow-[0_0_15px_rgba(255,255,255,0.3)] scale-x-[-1]" 
        />
      </motion.div>

      {/* --- AUTO-ROTATING FACTS (Bottom Left) --- */}
      <div className="absolute bottom-8 left-8 max-w-xs md:max-w-sm pointer-events-none z-50">
        <AnimatePresence mode="wait">
          <motion.div
            key={factIndex}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.5 }}
            className="bg-black/40 backdrop-blur-md border border-purple-500/30 p-4 rounded-xl shadow-[0_0_30px_rgba(147,51,234,0.15)]"
          >
            <div className="flex items-center gap-2 mb-2">
              <Sparkles className="w-4 h-4 text-purple-400" />
              <span className="text-xs font-mono text-purple-300 uppercase tracking-wider">
                Cepheus Data Log
              </span>
            </div>
            <p className="text-sm text-gray-300 leading-relaxed">
              {cepheusFacts[factIndex]}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}