import React from 'react';
import { motion } from 'motion/react';
import { resumeData } from '../data';
import { Award, ShieldCheck } from 'lucide-react';

const Certifications: React.FC = () => {
  return (
    <section id="certifications" className="py-24 border-t border-white/5">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <span className="mb-4 block font-mono text-[10px] sm:text-sm uppercase tracking-[4px] text-[#00F0FF]">Verification</span>
          <h2 className="text-3xl font-extrabold tracking-[-2px] text-white uppercase sm:text-7xl">Certifications</h2>
          <div className="mt-4 h-1 w-20 bg-[#00F0FF]" />
        </motion.div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {resumeData.certifications.map((cert, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -5, borderColor: 'rgba(0, 240, 255, 0.3)' }}
              className="group relative border border-white/5 bg-white/[0.03] p-6 transition-all hover:bg-white/[0.05]"
            >
              <div className="mb-4 flex h-10 w-10 items-center justify-center border border-white/10 text-white group-hover:text-[#00F0FF] transition-colors">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <p className="text-sm font-bold uppercase tracking-tight text-white/80 group-hover:text-white transition-colors leading-tight">
                {cert.split('–')[0] || cert.split('—')[0] || cert}
              </p>
              <p className="mt-2 font-mono text-[9px] uppercase tracking-widest text-[#00F0FF]/60">
                {cert.split(' – ')[1] || cert.split(' — ')[1] || cert.split(' - ')[1] || 'Verified'}
              </p>
              <Award className="absolute -bottom-2 -right-2 h-12 w-12 text-white/[0.03] transition-colors group-hover:text-[#00F0FF]/5" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certifications;
