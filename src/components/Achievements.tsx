import React from 'react';
import { motion } from 'motion/react';
import { resumeData } from '../data';
import { Trophy, Star, Target, Award } from 'lucide-react';

const Achievements: React.FC = () => {
  const icons = [Trophy, Star, Target, Award];

  return (
    <section id="achievements" className="py-24">
      <div className="container mx-auto px-6">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end justify-between mb-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="lg:max-w-xl"
          >
            <span className="mb-4 block font-mono text-sm uppercase tracking-[4px] text-[#00F0FF]">Impact & Results</span>
            <h2 className="text-4xl font-black tracking-[-2px] text-white uppercase sm:text-7xl">Achievements</h2>
            <div className="mt-6 h-1 w-20 bg-[#00F0FF]" />
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="flex items-center gap-4 border border-white/10 bg-white/5 p-6 backdrop-blur-sm"
          >
            <div>
              <p className="text-3xl font-black text-white italic">Top 3</p>
              <p className="font-mono text-[9px] uppercase tracking-wider text-[#00F0FF]">Strategic Impact</p>
            </div>
            <div className="h-10 w-[1px] bg-white/10" />
            <div className="flex -space-x-3">
              {[1, 2, 3].map((i) => (
                <div key={i} className="flex h-10 w-10 items-center justify-center border-2 border-black bg-white text-black text-[10px] font-black italic">
                  TH0{i}
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          {resumeData.achievements.map((achievement, index) => {
            const Icon = icons[index % icons.length];
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group relative overflow-hidden bg-white/5 border border-white/10 p-6 sm:p-10 transition-all hover:bg-white/10"
              >
                <div className="absolute left-0 top-0 h-full w-[2px] bg-[#00F0FF] scale-y-0 transition-transform duration-500 group-hover:scale-y-100" />
                
                <div className="flex items-center justify-between mb-8">
                    <div className="flex h-12 w-12 items-center justify-center border border-white/10 text-[#00F0FF]">
                        <Icon className="h-6 w-6" />
                    </div>
                    <span className="font-mono text-3xl font-black text-white/10 group-hover:text-[#00F0FF]/20 transition-colors">0{index + 1}</span>
                </div>
                
                <h3 className="text-2xl font-black leading-tight text-white uppercase tracking-tight">
                  {achievement.item}
                </h3>
                <p className="mt-4 font-mono text-[10px] uppercase tracking-[2px] text-[#00F0FF]">
                  {achievement.context}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Achievements;
