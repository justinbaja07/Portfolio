import React, { useRef, useCallback } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown } from 'lucide-react';

export default function HeroSection({ heroBg }) {
  const spotlightRef = useRef(null);

  const handleMouseMove = useCallback((e) => {
    if (!spotlightRef.current) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    spotlightRef.current.style.background = `radial-gradient(700px circle at ${x}px ${y}px, rgba(251,191,36,0.08), transparent 50%)`;
  }, []);

  return (
    <section
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#0a0a0a]"
      onMouseMove={handleMouseMove}
    >
      {/* Background image */}
      <div className="absolute inset-0">
        <img src={heroBg} alt="" className="w-full h-full object-cover opacity-30" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0a]/60 via-transparent to-[#0a0a0a]" />
      </div>

      {/* Grid overlay */}
      <div className="absolute inset-0 opacity-[0.03]" style={{
        backgroundImage: 'linear-gradient(rgba(255,255,255,.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.1) 1px, transparent 1px)',
        backgroundSize: '60px 60px'
      }} />

      {/* Mouse spotlight — updated via ref, no re-renders */}
      <div ref={spotlightRef} className="absolute inset-0 pointer-events-none" />

      {/* Floating orbs */}
      <motion.div
        className="absolute rounded-full bg-amber-400/[0.13] blur-[100px] pointer-events-none"
        style={{ width: 450, height: 450, top: '-10%', left: '-8%' }}
        animate={{ x: [0, 50, -20, 0], y: [0, -60, 30, 0] }}
        transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute rounded-full bg-amber-300/[0.08] blur-[80px] pointer-events-none"
        style={{ width: 320, height: 320, bottom: '5%', right: '-3%' }}
        animate={{ x: [0, -35, 15, 0], y: [0, 45, -25, 0] }}
        transition={{ duration: 19, repeat: Infinity, ease: 'easeInOut', delay: 4 }}
      />
      <motion.div
        className="absolute rounded-full bg-yellow-500/[0.06] blur-[120px] pointer-events-none"
        style={{ width: 260, height: 260, top: '45%', right: '18%' }}
        animate={{ x: [0, 25, -45, 0], y: [0, -25, 12, 0] }}
        transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut', delay: 8 }}
      />

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="text-amber-400 text-sm font-medium tracking-[0.3em] uppercase mb-6">
            Web Developer & Designer
          </p>
          <h1 className="text-5xl sm:text-7xl md:text-8xl font-bold text-white tracking-tight leading-[0.9]">
            Justin
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 to-amber-500">
              Baja
            </span>
          </h1>
          <p className="mt-8 text-white/50 text-lg md:text-xl max-w-xl mx-auto leading-relaxed font-light">
            I craft clean, high-performance websites that look incredible and convert visitors into customers.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="mt-12 flex flex-col sm:flex-row gap-4 justify-center"
        >
          <a href="#work" className="bg-white text-[#0a0a0a] px-8 py-3.5 rounded-full font-medium hover:bg-amber-400 transition-all duration-300 text-sm tracking-wide">
            View My Work
          </a>
          <a href="#contact" className="border border-white/20 text-white px-8 py-3.5 rounded-full font-medium hover:border-white/50 transition-all duration-300 text-sm tracking-wide">
            Get in Touch
          </a>
        </motion.div>
      </div>

      <motion.div
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
      >
        <ArrowDown className="w-5 h-5 text-white/30" />
      </motion.div>
    </section>
  );
}
