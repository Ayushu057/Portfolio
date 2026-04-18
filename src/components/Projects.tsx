import React from 'react';
import { motion, useMotionValue, useTransform } from 'motion/react';
import { resumeData } from '../data';
import { ExternalLink, Github, Folder, Code } from 'lucide-react';

const ProjectCard: React.FC<{ project: any; index: number }> = ({ project, index }) => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useTransform(y, [-100, 100], [10, -10]);
  const rotateY = useTransform(x, [-100, 100], [-10, 10]);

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

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      viewport={{ once: true }}
      style={{ perspective: 1000 }}
      onMouseMove={handleMouse}
      onMouseLeave={handleMouseLeave}
      className="group relative"
    >
      <motion.div
        style={{ rotateX, rotateY }}
        className="relative overflow-hidden border border-white/10 bg-white/5 p-6 sm:p-8 backdrop-blur-xl transition-all group-hover:border-[#00F0FF]/30 group-hover:bg-white/10 h-full"
      >
        <div className="flex items-center justify-between mb-6">
          <div className="flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center border border-white/10 text-[#00F0FF]">
            <Folder className="h-5 w-5 sm:h-6 sm:w-6" />
          </div>
          <div className="flex gap-4">
            <a href={project.link} target="_blank" rel="noopener noreferrer" className="text-white/40 hover:text-[#00F0FF] transition-colors">
              <Github className="h-5 w-5" />
            </a>
            <a href={project.link} target="_blank" rel="noopener noreferrer" className="text-white/40 hover:text-[#00F0FF] transition-colors">
              <ExternalLink className="h-5 w-5" />
            </a>
          </div>
        </div>

        <h3 className="text-xl sm:text-2xl font-black leading-tight text-white uppercase tracking-tight group-hover:text-[#00F0FF] transition-colors min-h-[4rem]">
          {project.title}
        </h3>
        
        <p className="mt-2 font-mono text-[10px] uppercase tracking-[2px] text-white/40 mb-6 font-bold">
          {project.duration}
        </p>

        <ul className="mb-8 space-y-3">
          {project.description.map((bullet: string, i: number) => (
            <li key={i} className="flex gap-2 text-sm text-white/60 leading-relaxed">
              <span className="text-[#00F0FF] mt-1 shrink-0">•</span>
              {bullet}
            </li>
          ))}
        </ul>

        <div className="flex flex-wrap gap-2 mt-auto">
          {project.technologies.map((tech: string, i: number) => (
            <span key={i} className="flex items-center gap-1.5 px-3 py-1 text-[10px] font-bold uppercase tracking-wider bg-white/5 border border-white/10 text-white/40 group-hover:border-[#00F0FF]/20 group-hover:text-[#00F0FF]/60 transition-all">
              <Code className="h-3 w-3" />
              {tech}
            </span>
          ))}
        </div>
        
        <div className="absolute -right-20 -bottom-20 h-40 w-40 rounded-full bg-[#00F0FF]/5 blur-[60px] opacity-0 group-hover:opacity-100 transition-opacity" />
      </motion.div>
    </motion.div>
  );
};

const Projects: React.FC = () => {
  return (
    <section id="projects" className="py-24 border-t border-white/5">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <span className="mb-4 block font-mono text-[10px] sm:text-sm uppercase tracking-[4px] text-[#00F0FF]">Portfolio</span>
          <h2 className="mb-4 text-3xl font-extrabold tracking-[-2px] text-white uppercase sm:text-7xl">Selected Projects</h2>
          <div className="h-1 w-20 bg-[#00F0FF]" />
        </motion.div>

        <div className="grid gap-8 md:grid-cols-2 lg:gap-12">
          {resumeData.projects.map((project, index) => (
            <ProjectCard key={index} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
