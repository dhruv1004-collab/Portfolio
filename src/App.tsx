"use client"

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Github, Linkedin, Twitter as XIcon } from "lucide-react"; // Added imports for the footer

import Particles from "./components/Particles";
import Orb from "./components/Orb";
import Hello from "./components/Hello";
import Time from "./components/Time";
import HeaderRight from "./components/HeaderRight";
import { TryIt } from "./components/TryIt";
import ProfileCard from "./components/ProfileCard";
import { StatusCards } from "./components/StatusCards";
import { useTheme } from "./components/ThemeProvider";
import { GitHubActivity } from "./components/GithubActivity";
import MacOSDock from "./components/MacOsDock";
import { Projects } from "./components/Projects";
import Stacks from "./components/Stacks";
import { Contact } from "./components/Contact";
import { BottomStatusCards } from "./components/BottomStatusCards";
import MyLocationMap from "./components/MyLocationMap";
// 1. Import the modal
import { PromptModal } from "./components/PromptModal"; 

const App: React.FC = () => {
  const [showHello, setShowHello] = useState(true);
  // 2. Add state for the modal
  const [showPrompt, setShowPrompt] = useState(false); 
  const { theme } = useTheme();

  // Footer links data
  const footerLinks = [
    { id: "github", name: "GitHub", icon: <Github size={15} />, url: "https://github.com/ggoswami777" },
    { id: "linkedin", name: "LinkedIn", icon: <Linkedin size={15} />, url: "https://www.linkedin.com/in/gaurav-goswami-4567a1364" },
    { id: "twitter", name: "Twitter", icon: <XIcon size={15} />, url: "https://x.com/gauravnickk777" }
  ];

  // 3. Show the modal automatically after the "Hello" screen ends
  useEffect(() => {
    if (!showHello) {
      const timer = setTimeout(() => setShowPrompt(true), 1500); // Small delay for effect
      return () => clearTimeout(timer);
    }
  }, [showHello]);

  const handleAppClick = (id: string) => {
    if (id === "home") {
      const homeSection = document.getElementById("home");
      homeSection?.scrollIntoView({ behavior: "smooth" });
    }
    if (id === "projects") {
      const projectsSection = document.getElementById("projects");
      projectsSection?.scrollIntoView({ behavior: "smooth" });
    }
    if (id === "stack") {
      const stackSection = document.getElementById("stack");
      stackSection?.scrollIntoView({ behavior: "smooth" });
    }
    if (id === "contact") {
      const contactSection = document.getElementById("contact");
      contactSection?.scrollIntoView({ behavior: "smooth" });
    }
  };

  useEffect(() => {
    if (showHello) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [showHello]);

  return (
    <div className="relative min-h-screen bg-bg-primary text-text-primary overflow-x-hidden transition-colors duration-500">
      
      <div className="pointer-events-none absolute inset-0 z-0">
        <div className="absolute top-[80px] left-0 right-0 border-t border-dashed border-border-dashed" />
        <div className="hidden md:block absolute left-[18%] top-0 h-full border-l border-dashed border-border-dashed" />
        <div className="hidden md:block absolute right-[18%] top-0 h-full border-l border-dashed border-border-dashed" />
      </div>

      {theme === "dark" ? (
        <>
          <div className="fixed inset-0 z-0 overflow-hidden">
            <Orb
              hoverIntensity={0.5}
              rotateOnHover={true}
              hue={0}
              forceHoverState={false}
              backgroundColor="#000000"
            />
          </div>
          <Particles
            quantity={150} 
            staticity={100}
            ease={70}
            size={0.4}
            color="#ffffff"
          />
        </>
      ) : (
        <Particles
          quantity={200} 
          staticity={100}
          ease={70}
          size={0.3}
          color="#000000"
        />
      )}

      <AnimatePresence>
        {showHello && (
          <motion.div 
            key="hello-screen"
            className="fixed inset-0 z-[100] flex items-center justify-center bg-bg-primary"
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Hello onDone={() => setTimeout(() => setShowHello(false), 800)} />
          </motion.div>
        )}
      </AnimatePresence>

      {!showHello && (
        <motion.div
          initial={{ opacity: 0, y: -50 }} 
          animate={{ opacity: 1, y: 0 }}   
          transition={{ 
            duration: 1, 
            ease: [0.22, 1, 0.36, 1], 
            delay: 0.2 
          }}
        >
          <header id="home" className="relative z-50 w-full flex flex-row justify-between items-start pt-6 px-4 md:px-[18%]">
            <div className="px-2 sm:px-5">
              <Time />
            </div>
            <div className="px-2 sm:px-5">
              <HeaderRight />
            </div>
          </header>

          <main className="relative z-20 px-2 sm:px-4 md:px-[18%] pt-7 md:pt-10 pb-32">
            <div className="w-full">
              <TryIt />
              <ProfileCard />
              <StatusCards />
            </div>

            <div className="mt-8 sm:mt-12 mb-5 px-4">
              <div className="w-full border-t border-dashed border-border-dashed opacity-50" />
            </div>

            <div className="overflow-x-auto no-scrollbar md:py-4 px-2 md:px-10">
               <GitHubActivity />
            </div>

            <div className="mt-3 mb-2 px-4">
              <div className="w-full border-t border-dashed border-border-dashed opacity-50" />
            </div>
            <div className=" no-scrollbar md:py-4 px-2 md:px-10">
               <Projects/>
            </div>
            <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 1 }}
            className="mt-12 mb-20 text-center px-4"
          >
            <p className="text-sm md:text-base font-sn italic opacity-70 text-text-primary">
              Make sure to star the projects you like. Check out my other cool work on my{" "}
              <a 
                href="https://github.com/ggoswami777" 
                target="_blank" 
                rel="noopener noreferrer"
                className="font-bold underline decoration-dashed underline-offset-4 hover:opacity-100 transition-opacity"
              >
                GitHub
              </a>
            </p>
          </motion.div>

          <div className="w-full border-t border-dashed border-border-dashed opacity-50" />
          <div className=" no-scrollbar md:py-4 px-2 md:px-10">
               <Stacks/>
            </div>
            <div className="mt-3 mb-2 px-4">
              <div className="w-full border-t border-dashed border-border-dashed opacity-50" />
            </div>
            <div className=" no-scrollbar md:py-4 px-2 md:px-10">
               <Contact/>
            </div>
            <div className="w-full border-t border-dashed border-border-dashed opacity-50" />
            <div className=" no-scrollbar px-2 justify-center items-center md:px-10 mt-6">
               <BottomStatusCards/>
            </div>
            <div className=" no-scrollbar px-2 justify-center items-center md:px-10 mt-6">
               <MyLocationMap/>
            </div>

            {/* --- NEW FOOTER SECTION --- */}
            <footer className="mt-24 mb-6 w-full flex flex-col items-center justify-center">
              <div className="flex items-center gap-6 mb-6">
                {footerLinks.map((link) => (
                  <a
                    key={link.id}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-[13px] font-medium text-text-primary/50 hover:text-text-primary transition-colors duration-200"
                  >
                    {link.icon}
                    {link.name}
                  </a>
                ))}
              </div>
              <div className="mt-3 mb-2 px-4">
              <div className="w-full border-t border-dashed border-border-dashed opacity-50" />
            </div>
             

            <div className="hidden md:block">
              <MacOSDock onAppClick={handleAppClick}/>
            </div>
             <p className="text-[11px] text-text-primary/30 font-medium">
                © {new Date().getFullYear()} Gaurav Goswami. All rights reserved.
              </p>
            </footer>
          </main>
        </motion.div>
      )}

    
      <PromptModal 
        isOpen={showPrompt} 
        onClose={() => setShowPrompt(false)} 
      />
    </div>
  );
};

export default App;