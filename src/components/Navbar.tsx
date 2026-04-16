"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Rocket, Menu, X } from "lucide-react";

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Tracks", href: "#tracks" },
  { name: "Prizes", href: "#prizes" },
  { name: "Sponsors", href: "#sponsors" },
  { name: "FAQs", href: "#faqs" },
];

export default function Navbar() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [isOpen, setIsOpen] = useState(false); // Mobile menu state

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsOpen(false); // Close mobile menu after clicking
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <motion.div
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut", delay: 2.5 }}
      className="fixed top-4 md:top-8 left-1/2 -translate-x-1/2 z-[100] w-[95%] max-w-6xl"
    >
      {/* Main Floating Pill */}
      <nav className="relative z-20 flex items-center justify-between bg-[#0a001a]/80 backdrop-blur-xl border border-white/10 rounded-full px-4 py-3 shadow-[0_0_30px_rgba(147,51,234,0.15)]">
        
        {/* Left: Brand Logo */}
        <div className="flex items-center gap-2 pl-2">
          <Rocket className="w-5 h-5 text-[#b2ff05]" />
          <span className="font-orbitron font-bold text-base md:text-lg tracking-widest">
            CEPH<span className="text-[#b2ff05]">EUS</span>
          </span>
        </div>

        {/* Center: Desktop Links (Hidden on Mobile) */}
        <div className="hidden md:flex flex-1 justify-center mx-4">
          <ul className="flex items-center gap-2">
            {navLinks.map((link, index) => (
              <li key={link.name} className="relative">
                <a
                  href={link.href}
                  onClick={(e) => scrollToSection(e, link.href)}
                  onMouseEnter={() => setHoveredIndex(index)}
                  onMouseLeave={() => setHoveredIndex(null)}
                  className={`relative z-10 px-4 py-2 text-sm font-medium transition-colors whitespace-nowrap ${
                    hoveredIndex === index ? "text-white" : "text-gray-400"
                  }`}
                >
                  {link.name}
                </a>
                {hoveredIndex === index && (
                  <motion.div
                    layoutId="nav-hover-pill"
                    className="absolute inset-0 bg-white/10 rounded-full -z-0"
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  />
                )}
              </li>
            ))}
          </ul>
        </div>

        {/* Right: Desktop Action Button & Mobile Hamburger */}
        <div className="flex items-center gap-4 pr-1">
          {/* Devfolio Button (Hidden on Mobile, moved to dropdown) */}
          <a
            href="https://cepheus-2.devfolio.co/overview"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:flex items-center gap-2 px-4 py-2 bg-[#3770FF] hover:bg-[#2054D8] text-white text-sm font-bold rounded-full transition-all shadow-[0_0_15px_rgba(55,112,255,0.4)] whitespace-nowrap"
          >
            Apply with Devfolio
          </a>

          {/* Mobile Hamburger Toggle */}
          <button 
            className="md:hidden p-2 text-gray-300 hover:text-white transition-colors"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile Dropdown Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="absolute top-[110%] left-0 w-full bg-[#0a001a]/95 backdrop-blur-2xl border border-white/10 rounded-3xl p-4 shadow-2xl flex flex-col gap-2 md:hidden"
          >
            <ul className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    onClick={(e) => scrollToSection(e, link.href)}
                    className="block px-4 py-3 text-base font-medium text-gray-300 hover:text-white hover:bg-white/5 rounded-xl transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-2 pt-4 border-t border-white/10 flex justify-center">
              <a
                href="https://cepheus-2.devfolio.co/overview"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full text-center py-3 bg-[#3770FF] hover:bg-[#2054D8] text-white text-base font-bold rounded-xl transition-all shadow-[0_0_15px_rgba(55,112,255,0.4)]"
              >
                Apply with Devfolio
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}