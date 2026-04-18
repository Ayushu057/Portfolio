import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

const Splash: React.FC<{ onComplete: () => void }> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(onComplete, 500);
          return 100;
        }
        return prev + 2;
      });
    }, 20);

    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.8, ease: "easeInOut" }}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-black"
    >
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="mb-8"
      >
        <div className="relative flex h-24 w-24 items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm">
          <span className="text-4xl font-bold tracking-tighter text-white">AU</span>
          <motion.div
            initial={{ top: "100%" }}
            animate={{ top: "0%" }}
            transition={{ duration: 1.5, ease: "linear" }}
            className="absolute left-0 right-0 h-full bg-white/10"
          />
        </div>
      </motion.div>

      <div className="h-[1px] w-48 overflow-hidden rounded-full bg-white/10">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          className="h-full bg-white transition-all duration-100 ease-out"
        />
      </div>
      
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.5 }}
        className="mt-4 font-mono text-[10px] uppercase tracking-[0.2em] text-white"
      >
        Initialising Portfolio v1.0
      </motion.p>
    </motion.div>
  );
};

export default Splash;
