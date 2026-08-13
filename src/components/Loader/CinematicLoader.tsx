import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface LoaderProps {
  onLoadingComplete: () => void;
}

export const CinematicLoader: React.FC<LoaderProps> = ({ onLoadingComplete }) => {
  const [progress, setProgress] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(() => {
            setIsFinished(true);
            setTimeout(onLoadingComplete, 800);
          }, 300);
          return 100;
        }
        return prev + Math.floor(Math.random() * 8) + 4;
      });
    }, 60);

    return () => clearInterval(timer);
  }, [onLoadingComplete]);

  return (
    <AnimatePresence>
      {!isFinished && (
        <motion.div
          exit={{ opacity: 0, scale: 1.05 }}
          transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#050816] text-white overflow-hidden"
        >
          {/* Cyberpunk Grid Background */}
          <div className="absolute inset-0 cyber-grid opacity-20 pointer-events-none" />

          {/* Glowing Radial Background Pulse */}
          <div className="absolute w-[600px] h-[600px] rounded-full bg-gradient-to-tr from-[#00E5FF]/20 via-[#7C3AED]/20 to-transparent blur-3xl animate-pulse-slow" />

          {/* Central Energy Ring Container */}
          <div className="relative flex items-center justify-center w-72 h-72">
            {/* Outer Spinning Neon Ring 1 */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
              className="absolute inset-0 rounded-full border-2 border-transparent border-t-[#00E5FF] border-r-[#7C3AED] shadow-neonCyan"
            />

            {/* Inner Reverse Spinning Ring 2 */}
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 6, repeat: Infinity, ease: 'linear' }}
              className="absolute inset-4 rounded-full border-2 border-transparent border-b-[#00FFB2] border-l-[#00E5FF] shadow-neonPurple opacity-80"
            />

            {/* Pulsing Light Rays Overlay */}
            <div className="absolute inset-0 rounded-full bg-[#00E5FF]/5 blur-xl animate-ping" />

            {/* BRAND LOGO REVEAL */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.6 }}
              className="flex flex-col items-center justify-center z-10"
            >
              <span className="text-4xl font-space font-extrabold tracking-widest text-gradient-cyan">
                HP
              </span>
              <span className="text-xs font-sora font-semibold text-cyan-300 tracking-wider mt-1">
                HESHUL PATEL
              </span>
            </motion.div>
          </div>

          {/* Progress Bar & Digital Counter */}
          <div className="relative mt-12 w-72 flex flex-col items-center">
            {/* Percentage Text */}
            <div className="flex items-center justify-between w-full mb-2 font-space text-sm">
              <span className="text-gray-400 tracking-widest uppercase text-xs">Initializing System</span>
              <span className="text-[#00E5FF] font-bold tracking-widest">{progress}%</span>
            </div>

            {/* Progress Bar Track */}
            <div className="w-full h-1.5 rounded-full bg-slate-900 overflow-hidden border border-cyan-500/20 p-0.5">
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-[#00E5FF] via-[#7C3AED] to-[#00FFB2]"
                style={{ width: `${progress}%` }}
                transition={{ ease: 'easeOut' }}
              />
            </div>

            <p className="mt-4 text-[11px] font-inter text-gray-500 tracking-wider">
              Full Stack • Digital Growth • 3D Portfolio
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
