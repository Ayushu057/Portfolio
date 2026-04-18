import React, { useState } from 'react';
import { motion, useMotionValue, useTransform } from 'motion/react';
import { resumeData } from '../data';
import { ChevronDown, FileText, ArrowRight, Sparkles } from 'lucide-react';

const Hero: React.FC = () => {
  const { basics } = resumeData;
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useTransform(y, [-500, 500], [5, -5]);
  const rotateY = useTransform(x, [-800, 800], [-5, 5]);

  function handleMouse(event: React.MouseEvent) {
    const rect = event.currentTarget.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    x.set(event.clientX - centerX);
    y.set(event.clientY - centerY);
  }

  function handleMouseLeave() {
    x.set(0);
    y.set(0);
  }

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section 
      id="hero" 
      className="relative flex min-h-screen items-center justify-center pt-20 overflow-hidden"
      onMouseMove={handleMouse}
      onMouseLeave={handleMouseLeave}
    >
      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          style={{ rotateX, rotateY, perspective: 2000 }}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="max-w-5xl"
        >
          <div className="flex flex-col gap-2">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, delay: 0.5 }}
              className="flex items-center gap-3 mt-4 mb-6"
            >
              <div className="h-px w-8 bg-[#00F0FF]" />
              <span className="font-mono text-sm uppercase tracking-[4px] text-[#00F0FF]">
                {basics.title.split('|')[0]}
              </span>
              <Sparkles className="h-4 w-4 text-[#00F0FF]" />
            </motion.div>
            
            <div className="relative mb-8 sm:mb-12">
              <h1 className="text-6xl font-black leading-none tracking-[-0.05em] uppercase sm:text-9xl lg:text-[10rem]">
                <motion.span 
                  className="block text-[#00F0FF] drop-shadow-[0_10px_10px_rgba(0,0,0,0.5)]"
                  whileHover={{ skewX: -5, x: 20, textShadow: "0 0 30px rgba(0,240,255,0.4)" }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  {basics.name.split(' ')[0]}
                </motion.span>
                <motion.span 
                  className="block text-transparent transition-all duration-500"
                  style={{ WebkitTextStroke: '1px rgba(255,255,255,0.4)', textShadow: '0 0 10px rgba(255,255,255,0.05)' }}
                  animate={{ 
                    WebkitTextStroke: ['1px rgba(255,255,255,0.3)', '1px rgba(255,255,255,0.7)', '1px rgba(255,255,255,0.3)'],
                  }}
                  whileHover={{ skewX: 5, x: -20, WebkitTextStroke: '2px rgba(255,255,255,1)', textShadow: "0 0 30px rgba(255,255,255,0.4)" }}
                  transition={{ 
                    WebkitTextStroke: { duration: 3, repeat: Infinity, ease: "easeInOut" },
                    type: "spring", 
                    stiffness: 300 
                  }}
                >
                  {basics.name.split(' ')[1]}
                </motion.span>
              </h1>
              
              <div className="absolute -left-12 top-1/2 -z-10 -translate-y-1/2 select-none font-black text-[12rem] sm:text-[20rem] leading-none text-white/[0.015] pointer-events-none italic">
                ANALYST
              </div>
            </div>

            <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:gap-20">
              <p className="max-w-[500px] text-base leading-relaxed text-white/50 sm:text-xl font-medium">
                {basics.summary.split('.')[0]}. {basics.summary.split('.')[1]}.
              </p>

              <div className="flex flex-col gap-4 sm:flex-row pb-2">
                <motion.button
                  whileHover={{ y: -5, boxShadow: "0 10px 40px -10px rgba(0,240,255,0.5)" }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => scrollToSection('projects')}
                  className="group flex items-center justify-center gap-2 rounded bg-white px-8 py-4 sm:px-10 sm:py-5 text-[11px] sm:text-[13px] font-black uppercase tracking-[3px] text-black transition-all hover:bg-[#00F0FF]"
                >
                  View Work
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </motion.button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Decorative Blur Blips */}
      <div className="absolute top-1/4 right-0 h-96 w-96 rounded-full bg-[#00F0FF]/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-0 h-96 w-96 rounded-full bg-[#7000FF]/5 blur-[120px] pointer-events-none" />

      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 cursor-pointer opacity-30 z-10"
        onClick={() => scrollToSection('projects')}
      >
        <ChevronDown className="h-6 w-6 text-white" />
      </motion.div>
    </section>
  );
};

export default Hero;
