import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { resumeData } from '../data';
import { Briefcase, MapPin, Calendar, Plus, Minus, Zap } from 'lucide-react';
import { cn } from '../lib/utils';

const Experience: React.FC = () => {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(0);

  return (
    <section id="experience" className="py-24">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <span className="mb-4 block font-mono text-[10px] sm:text-sm uppercase tracking-[4px] text-[#00F0FF]">Chronicles</span>
          <h2 className="mb-4 text-3xl font-extrabold tracking-[-2px] text-white uppercase sm:text-7xl">Experience</h2>
          <div className="h-1 w-20 bg-[#00F0FF]" />
        </motion.div>

        <div className="space-y-6">
          {resumeData.experience.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className={cn(
                "group overflow-hidden rounded-2xl sm:rounded-3xl border transition-all duration-500",
                expandedIndex === index 
                  ? "border-white/20 bg-white/5 backdrop-blur-md" 
                  : "border-white/5 bg-transparent hover:border-white/10 hover:bg-white/[0.02]"
              )}
            >
              <button
                onClick={() => setExpandedIndex(expandedIndex === index ? null : index)}
                className="flex w-full flex-col p-5 sm:p-8 text-left sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="flex items-center gap-4 sm:gap-6">
                  <div className="flex h-12 w-12 sm:h-16 sm:w-16 shrink-0 items-center justify-center border border-[#00F0FF]/20 text-[#00F0FF] transition-colors group-hover:bg-[#00F0FF]/10">
                    <Briefcase className="h-5 w-5 sm:h-6 sm:w-6" />
                  </div>
                  <div>
                    <h3 className="text-lg sm:text-2xl font-black text-white uppercase tracking-tight leading-none">{exp.role}</h3>
                    <p className="mt-1 font-mono text-[9px] sm:text-[10px] uppercase tracking-[2px] text-white/40">{exp.company}</p>
                  </div>
                </div>
                
                <div className="mt-4 flex flex-wrap items-center gap-3 sm:gap-4 text-[10px] sm:text-xs font-medium text-gray-500 sm:mt-0">
                  <div className="flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5" />
                    {exp.dates}
                  </div>
                  <div className="flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5" />
                    {exp.location}
                  </div>
                  <div className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white">
                    {expandedIndex === index ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                  </div>
                </div>
              </button>

              <AnimatePresence>
                {expandedIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.4, ease: "easeInOut" }}
                  >
                    <div className="border-t border-white/10 p-8 pt-0">
                      <div className="mt-8 grid gap-8 lg:grid-cols-3">
                        <div className="lg:col-span-2">
                          <h4 className="mb-4 font-mono text-[10px] uppercase tracking-[0.2em] text-white/50">Core Impact</h4>
                          <ul className="space-y-4">
                            {exp.bullets.map((bullet, bIndex) => (
                              <li key={bIndex} className="flex gap-3 text-gray-400">
                                <Zap className="mt-1 h-3.5 w-3.5 shrink-0 text-white/40" />
                                <span className="leading-relaxed">{bullet}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                        
                        <div className="rounded-2xl bg-white/5 p-6 backdrop-blur-sm border border-white/5">
                          <h4 className="mb-4 font-mono text-[10px] uppercase tracking-[0.2em] text-white/50">Impact Metrics</h4>
                          <div className="space-y-4">
                            <div className="rounded-xl bg-white/5 p-4 border border-white/5">
                              <p className="text-2xl font-bold text-white">500K+</p>
                              <p className="text-[10px] uppercase tracking-wider text-gray-500">Records Processed</p>
                            </div>
                            <div className="rounded-xl bg-white/5 p-4 border border-white/5">
                              <p className="text-2xl font-bold text-white">6+</p>
                              <p className="text-[10px] uppercase tracking-wider text-gray-500">End-to-end Workflows</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
