"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Zap } from "lucide-react";

const facts = [
  "Cepheus is a circumpolar constellation, visible year-round in the north.",
  "It's home to the Garnet Star, one of the largest known stars.",
  "Delta Cephei is the prototype for Cepheid variables, used to measure cosmic distance.",
  "Named after the mythological King of Aethiopia."
];

export default function FunkyFactCard({ isMobile }: { isMobile: boolean }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % facts.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <motion.div
      drag={!isMobile} // Disable dragging on mobile
      dragMomentum={false}
      animate={isMobile ? { y: [0, -10, 0] } : { 
        x: [0, -30, 20, -10, 0],
        y: [0, 40, -20, 10, 0],
        rotate: [-2, 3, -1, 2, -2] 
      }}
      transition={isMobile ? { duration: 4, repeat: Infinity } : { duration: 25, repeat: Infinity, ease: "linear" }}
      className="absolute top-[15%] right-[5%] z-50 w-56 md:w-64 cursor-grab active:cursor-grabbing pointer-events-auto hidden sm:block"
    >
      <div className="bg-white/10 backdrop-blur-xl border-2 border-[#b2ff05] rounded-2xl p-4 shadow-[6px_6px_0px_0px_rgba(178,255,5,0.8)]">
        <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-10 h-3 bg-purple-500/50 backdrop-blur-md rotate-[-5deg]" />
        <div className="flex items-center gap-2 mb-2">
          <Zap className="w-4 h-4 text-[#b2ff05] fill-[#b2ff05]" />
          <h3 className="font-mono font-bold text-white tracking-widest uppercase text-xs">
            Space Fact
          </h3>
        </div>
        <div className="h-20 flex items-center">
          <AnimatePresence mode="wait">
            <motion.p
              key={index}
              initial={{ opacity: 0, scale: 0.9, filter: "blur(2px)" }}
              animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
              exit={{ opacity: 0, scale: 1.1, filter: "blur(2px)" }}
              transition={{ duration: 0.3 }}
              className="text-gray-200 text-xs md:text-sm leading-relaxed font-sans font-medium"
            >
              {facts[index]}
            </motion.p>
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  );
}