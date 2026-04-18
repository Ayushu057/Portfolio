import React from 'react';
import { motion } from 'motion/react';
import { resumeData } from '../data';
import { GraduationCap, Calendar } from 'lucide-react';

const Education: React.FC = () => {
  return (
    <section id="education" className="py-24 border-t border-white/5">
      <div className="container mx-auto px-6">
        <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="relative overflow-hidden border border-white/10 bg-white/5 p-6 sm:p-12 backdrop-blur-xl"
            >
          <div className="flex flex-col gap-10 lg:flex-row lg:items-center">
            <div className="lg:flex-1">
              <div className="inline-flex items-center gap-2 border border-[#00F0FF]/20 px-4 py-1.5 ">
                <GraduationCap className="h-4 w-4 text-[#00F0FF]" />
                <span className="text-[9px] sm:text-[10px] font-bold uppercase tracking-[4px] text-white">Academic Foundation</span>
              </div>
              <h2 className="mt-8 text-3xl font-black tracking-[-2px] text-white mb-8 uppercase sm:text-7xl">Education</h2>
              
              {resumeData.education.map((edu, index) => (
                <div key={index} className="space-y-3">
                  <h3 className="text-2xl sm:text-3xl font-black text-white leading-tight uppercase tracking-tight">{edu.institution}</h3>
                  <p className="text-lg sm:text-xl text-[#00F0FF] font-mono tracking-tight uppercase">{edu.degree}</p>
                  <div className="flex items-center gap-2 text-white/40 font-mono text-[10px] sm:text-xs uppercase tracking-widest">
                    <Calendar className="h-3.5 w-3.5" />
                    {edu.dates}
                  </div>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-4 lg:w-1/3">
              <div className="bg-white/5 p-6 sm:p-8 text-center border border-white/10">
                <p className="text-4xl sm:text-5xl font-black text-white italic">4th</p>
                <p className="text-[9px] sm:text-[10px] uppercase font-mono tracking-widest text-[#00F0FF] mt-2">Year Status</p>
              </div>
              <div className="bg-white/5 p-6 sm:p-8 text-center border border-white/10">
                <p className="text-4xl sm:text-5xl font-black text-white italic">AI</p>
                <p className="text-[9px] sm:text-[10px] uppercase font-mono tracking-widest text-[#00F0FF] mt-2">Specialized</p>
              </div>
            </div>
          </div>
          
          <div className="absolute -left-20 -top-20 h-64 w-64 rounded-full bg-white/5 blur-[100px]" />
          <div className="absolute -right-20 -bottom-20 h-64 w-64 rounded-full bg-white/5 blur-[100px]" />
        </motion.div>
      </div>
    </section>
  );
};

export default Education;
