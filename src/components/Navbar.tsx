import React, { useState, useEffect } from 'react';
import { motion, useScroll, useSpring } from 'motion/react';
import { Menu, X, Github, Linkedin, Mail } from 'lucide-react';
import { resumeData } from '../data';
import { cn } from '../lib/utils';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Projects', href: '#projects' },
    { name: 'Experience', href: '#experience' },
    { name: 'Skills', href: '#skills' },
    { name: 'Certs', href: '#certifications' },
    { name: 'Education', href: '#education' },
  ];

  const socialLinks = [
    { name: 'GitHub', icon: Github, url: resumeData.basics.links.find(l => l.name === 'GitHub')?.url },
    { name: 'LinkedIn', icon: Linkedin, url: resumeData.basics.links.find(l => l.name === 'LinkedIn')?.url },
  ];

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b",
          isScrolled 
            ? "py-4 bg-black/60 backdrop-blur-lg border-white/10" 
            : "py-6 bg-transparent border-transparent"
        )}
      >
        <div className="container mx-auto px-6 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="flex h-10 w-12 items-center justify-center border font-mono border-[#00F0FF] text-[#00F0FF] font-bold text-lg tracking-[-2px]">
              AU
            </div>
            <div className="hidden sm:block">
              <p className="text-sm font-bold tracking-tight text-white uppercase">{resumeData.basics.name}</p>
              <p className="text-[10px] font-mono text-gray-400 uppercase tracking-widest leading-none">SYSTEMS OPERATIONAL / 2026</p>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-[12px] font-semibold uppercase tracking-[2px] text-gray-400 transition-colors hover:text-white"
              >
                {link.name}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden sm:flex items-center gap-4 border-r border-white/10 pr-4 mr-2">
              {socialLinks.map((social) => (
                social.url && (
                  <a key={social.name} href={social.url} target="_blank" rel="noopener noreferrer" className="text-gray-400 transition-colors hover:text-[#00F0FF]">
                    <social.icon className="h-4 w-4" />
                  </a>
                )
              ))}
            </div>
            
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="flex md:hidden items-center justify-center h-10 w-10 rounded-full bg-white/5 border border-white/10 text-white"
            >
              {isOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>

            <a
              href={`mailto:${resumeData.basics.email}`}
              className="hidden lg:flex items-center gap-2 rounded bg-white px-5 py-2.5 text-xs font-bold text-black uppercase tracking-wider transition-all hover:bg-[#00F0FF] hover:shadow-[0_0_20px_rgba(0,240,255,0.3)]"
            >
              <Mail className="h-3.5 w-3.5" />
              Connect
            </a>
          </div>
        </div>

        <motion.div
          className="absolute bottom-0 left-0 right-0 h-[2px] bg-white origin-left"
          style={{ scaleX }}
        />
      </motion.nav>

      <motion.div
        initial={false}
        animate={isOpen ? { opacity: 1, x: 0 } : { opacity: 0, x: '100%' }}
        className="fixed inset-0 z-[49] md:hidden bg-black/95 backdrop-blur-2xl flex flex-col items-center justify-center p-8 pt-24"
      >
        <div className="flex flex-col gap-8 text-center">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="text-4xl font-bold text-white tracking-tighter"
            >
              {link.name}
            </a>
          ))}
          <div className="h-[1px] w-full bg-white/10 my-4" />
          <div className="flex justify-center gap-8">
            {socialLinks.map((social) => (
              social.url && (
                <a key={social.name} href={social.url} target="_blank" rel="noopener noreferrer" className="text-white">
                  <social.icon className="h-8 w-8" />
                </a>
              )
            ))}
          </div>
        </div>
      </motion.div>
    </>
  );
};

export default Navbar;
