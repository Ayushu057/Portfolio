import React from 'react';
import { motion } from 'motion/react';
import { resumeData } from '../data';
import { Mail, MapPin, ExternalLink, ArrowUp } from 'lucide-react';

const Footer: React.FC = () => {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer className="py-24 border-t border-white/5 bg-black/40">
      <div className="container mx-auto px-6">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-black font-bold text-xl mb-6">
              AU
            </div>
            <h2 className="text-3xl font-bold text-white tracking-tight mb-4">Let's build the future of data together.</h2>
            <p className="text-gray-500 max-w-sm mb-8">Currently exploring new opportunities in Data Analytics & Business Intelligence.</p>
            
            <div className="space-y-4">
              <a href={`mailto:${resumeData.basics.email}`} className="flex items-center gap-3 text-white transition-colors hover:text-gray-400">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/5 border border-white/10">
                  <Mail className="h-4 w-4" />
                </div>
                {resumeData.basics.email}
              </a>
              <div className="flex items-center gap-3 text-white/80 transition-colors">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/5 border border-white/10">
                  <span className="text-xs font-mono">TEL</span>
                </div>
                {resumeData.basics.phone}
              </div>
              <div className="flex items-center gap-3 text-gray-400">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/5 border border-white/10">
                  <MapPin className="h-4 w-4" />
                </div>
                {resumeData.basics.location}
              </div>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-12">
            <div>
              <h3 className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/50 mb-6">Navigation</h3>
              <ul className="space-y-4">
                {['Experience', 'Skills', 'Achievements', 'Education'].map((item) => (
                  <li key={item}>
                    <a href={`#${item.toLowerCase()}`} className="text-sm font-medium text-gray-400 hover:text-white transition-colors">{item}</a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/50 mb-6">Presence</h3>
              <ul className="space-y-4">
                {resumeData.basics.links.map((link) => (
                  <li key={link.name}>
                    <a href={link.url} target="_blank" rel="noopener noreferrer" className="flex items-center justify-between group text-sm font-medium text-gray-400 hover:text-white transition-colors">
                      {link.name}
                      <ExternalLink className="h-3 w-3 opacity-0 transition-opacity group-hover:opacity-100" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-24 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <div className="text-[11px] uppercase tracking-[1px] text-white/40 mb-2 font-mono">Portfolio Terminal Progress</div>
            <div className="w-[300px] h-1 bg-white/5 relative">
              <motion.div 
                initial={{ width: 0 }}
                whileInView={{ width: '85%' }}
                transition={{ duration: 2, ease: "easeOut" }}
                className="absolute left-0 top-0 h-full bg-[#00F0FF] shadow-[0_0_10px_#00F0FF]" 
              />
            </div>
          </div>
          
          <div className="flex gap-8">
            {resumeData.basics.links.map((link) => (
                <a key={link.name} href={link.url} target="_blank" rel="noopener noreferrer" className="text-[12px] font-bold uppercase tracking-[2px] text-white/40 hover:text-[#00F0FF] transition-colors">
                    {link.name}
                </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
