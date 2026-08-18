"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Lock, X, ChevronLeft, Copy, Check } from "lucide-react";

type ViewState = "initial" | "fresh" | "existing";

export const PromptModal = ({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) => {
  const [view, setView] = useState<ViewState>("initial");
  const [copied, setCopied] = useState(false);

  const promptText = `You are a senior frontend developer specializing in modern React applications with pixel-perfect UI implementation. Create a developer portfolio website matching the exact design system.

## Tech Stack Required
- React 18+ with TypeScript
- Vite for build tooling
- Tailwind CSS for styling
- Framer Motion for animations

## Color System
:root {
  --background: #09090b;
  --text-color: #fafafa;
  --text-muted: #a1a1aa;
}`;

  const handleCopy = () => {
    navigator.clipboard.writeText(promptText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-end justify-start p-4 md:p-8 pointer-events-none font-sn">
          <motion.div
            layout
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="bg-bg-primary border border-border-dashed rounded-[18px] overflow-hidden shadow-2xl pointer-events-auto"
          >
            {/* Header Area */}
            <div className="flex items-center justify-between p-4 pb-1">
              {view !== "initial" ? (
                <button 
                  onClick={() => setView("initial")}
                  className="flex items-center gap-1 text-[11px] text-text-primary/50 hover:text-text-primary transition-colors"
                >
                  <ChevronLeft size={12} /> Back
                </button>
              ) : (
                <div />
              )}
              <button 
                onClick={onClose}
                className="p-1 text-text-primary/50 hover:text-text-primary transition-colors"
              >
                <X size={16} />
              </button>
            </div>

            <div className="px-5 pb-6">
              <AnimatePresence mode="wait">
                {view === "initial" ? (
                  <motion.div
                    key="initial"
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 10 }}
                    className="flex flex-col items-center text-center w-[220px] md:w-[240px]"
                  >
                    <div className="w-9 h-9 bg-text-primary/5 rounded-lg flex items-center justify-center mb-3 border border-border-dashed">
                      <Lock size={15} className="text-text-primary/60" />
                    </div>
                    
                    <h3 className="text-[14px] font-medium text-text-primary mb-1 tracking-tight">
                      Repository is private
                    </h3>
                    <p className="text-[11px] text-text-primary/60 mb-5 leading-tight">
                      Get the prompt to recreate <br /> this design system.
                    </p>

                    <div className="flex flex-col gap-2 w-full px-2">
                      <button
                        onClick={() => setView("fresh")}
                        className="w-full py-1.5 bg-text-primary text-bg-primary font-semibold rounded-md text-[11px] hover:opacity-90 transition-opacity"
                      >
                        Fresh Project
                      </button>
                      <button
                        onClick={() => setView("existing")}
                        className="w-full py-1.5 bg-text-primary/5 text-text-primary font-medium rounded-md text-[11px] border border-border-dashed hover:bg-text-primary/10 transition-colors"
                      >
                        Existing Project
                      </button>
                    </div>
                    
                    <div className="mt-4 flex items-center gap-2 opacity-20">
                        <span className="text-[7px] text-text-primary uppercase tracking-widest font-medium">React • TS • Tailwind</span>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key="prompt"
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    className="w-full max-w-[320px] min-w-[280px]"
                  >
                    <h3 className="text-[15px] font-medium text-text-primary mb-0.5">
                      {view === "fresh" ? "Fresh Project" : "Existing Project"}
                    </h3>
                    <p className="text-[11px] text-text-primary/50 mb-4">
                      Complete design system patterns
                    </p>

                    {/* SCROLLABLE CONTAINER */}
                    <div className="relative bg-text-primary/[0.03] border border-border-dashed rounded-lg mb-4 overflow-hidden">
                      <div className="max-h-[160px] overflow-y-auto p-3 scrollbar-hide">
                        <pre className="whitespace-pre-wrap font-mono text-[10px] leading-relaxed text-text-primary/70">
                          {promptText}
                        </pre>
                      </div>
                      <div className="absolute bottom-0 left-0 right-0 h-8 pointer-events-none bg-gradient-to-t from-bg-primary to-transparent" />
                    </div>

                    <button
                      onClick={handleCopy}
                      className="w-full py-2.5 bg-text-primary text-bg-primary font-bold rounded-lg text-[12px] flex items-center justify-center gap-2 hover:opacity-90 transition-all active:scale-[0.97]"
                    >
                      {copied ? (
                        <><Check size={14} /> Copied</>
                      ) : (
                        <><Copy size={14} /> Copy Prompt</>
                      )}
                    </button>
                    
                    <p className="mt-4 text-center text-[9px] text-text-primary/40 font-medium tracking-[0.2em] uppercase">
                        gauravgoswami.com
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};