import React from 'react';
import { motion } from 'motion/react';
import { resumeData } from '../data';

const Skills: React.FC = () => {
  return (
    <section id="skills" className="py-24 bg-white/[0.02]">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-20 text-center"
        >
          <span className="font-mono text-[10px] uppercase tracking-[4px] text-[#00F0FF] mb-4 block">Expertise Array</span>
          <h2 className="text-5xl font-black tracking-[-2px] text-white uppercase sm:text-7xl">Technical Arsenal</h2>
          <div className="mx-auto mt-6 h-1 w-20 bg-[#00F0FF]" />
        </motion.div>

        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-3">
          {resumeData.skills.map((skillGroup, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="relative border border-white/10 bg-white/5 p-6 sm:p-10 backdrop-blur-sm"
            >
          <div className="absolute -top-3 left-6 border border-[#00F0FF] bg-black px-4 py-1 text-[#00F0FF]">
            <span className="text-[10px] font-bold uppercase tracking-[2px]">{skillGroup.category}</span>
          </div>
          
          <div className="mt-4 flex flex-wrap gap-3">
            {skillGroup.items.map((skill, sIndex) => (
              <span
                key={sIndex}
                className="font-mono text-sm uppercase tracking-wider text-white/60 transition-colors hover:text-[#00F0FF]"
              >
                {skill}
              </span>
            ))}
          </div>
        </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
