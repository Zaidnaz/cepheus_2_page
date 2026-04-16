"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Terminal as TerminalIcon, X } from "lucide-react";

export default function HiddenTerminal({ isOpen, onClose }: { isOpen: boolean, onClose: () => void }) {
  const [history, setHistory] = useState<string[]>(["Welcome to CEPHEUS-OS v2.0.", "Type 'help' for available commands."]);
  const [input, setInput] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) inputRef.current?.focus();
  }, [isOpen]);

  const handleCommand = (e: React.FormEvent) => {
    e.preventDefault();
    const cmd = input.trim().toLowerCase();
    const newHistory = [...history, `root@cepheus:~# ${cmd}`];

    switch (cmd) {
      case "help":
        newHistory.push("Available commands: whoami, sudo give_prize, ping gdg, clear");
        break;
      case "whoami":
        newHistory.push("You are a builder. The cosmos awaits.");
        break;
      case "sudo give_prize":
        newHistory.push("Access Denied: You must build something awesome first.");
        break;
      case "ping gdg":
        newHistory.push("Pong! GDG On Campus is ready.");
        break;
      case "clear":
        setHistory([]);
        setInput("");
        return;
      case "":
        break;
      default:
        newHistory.push(`Command not found: ${cmd}`);
    }

    setHistory(newHistory);
    setInput("");
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.95 }}
          drag
          dragMomentum={false}
          className="fixed bottom-24 right-4 md:right-8 w-[90vw] md:w-96 bg-black/80 backdrop-blur-xl border border-gray-700 rounded-lg shadow-2xl z-50 overflow-hidden font-mono text-sm pointer-events-auto"
        >
          <div className="bg-gray-900 px-4 py-2 flex justify-between items-center border-b border-gray-700 cursor-grab active:cursor-grabbing">
            <div className="flex items-center gap-2 text-gray-400">
              <TerminalIcon className="w-4 h-4" />
              <span>cepheus-terminal</span>
            </div>
            <button onClick={onClose} className="text-gray-400 hover:text-white"><X className="w-4 h-4" /></button>
          </div>
          <div className="p-4 h-64 overflow-y-auto text-green-400 flex flex-col gap-1">
            {history.map((line, i) => <div key={i}>{line}</div>)}
            <form onSubmit={handleCommand} className="flex gap-2 mt-2">
              <span>root@cepheus:~#</span>
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                className="bg-transparent outline-none flex-1 text-white caret-green-400"
                autoComplete="off"
              />
            </form>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}