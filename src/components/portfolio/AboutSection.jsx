import React from 'react';
import { motion } from 'framer-motion';
import { Code, Palette, Zap, Globe } from 'lucide-react';

function SkillCard({ icon: Icon, title, desc, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: 0.3 + index * 0.08 }}
      className="group relative bg-[#1a1a1a] border border-white/5 rounded-xl p-5 hover:border-amber-400/30 transition-colors duration-300 text-center overflow-hidden cursor-default"
    >
      <div className="absolute inset-0 rounded-xl bg-amber-400/0 group-hover:bg-amber-400/[0.04] transition-all duration-500 pointer-events-none" />
      <motion.div
        whileHover={{ scale: 1.15, rotate: 5 }}
        transition={{ type: 'spring', stiffness: 300, damping: 15 }}
        className="inline-block mb-3"
      >
        <Icon className="w-5 h-5 text-amber-400 mx-auto" />
      </motion.div>
      <p className="text-white text-sm font-medium relative z-10">{title}</p>
      <p className="text-white/40 text-xs mt-1.5 relative z-10">{desc}</p>
    </motion.div>
  );
}

export default function AboutSection() {
  const skills = [
    { icon: Code, title: 'Development', desc: 'Clean, performant code that scales' },
    { icon: Palette, title: 'Design', desc: 'Pixel-perfect, modern interfaces' },
    { icon: Zap, title: 'Performance', desc: 'Fast-loading, optimized sites' },
    { icon: Globe, title: 'Full-Stack', desc: 'End-to-end web solutions' },
  ];

  return (
    <section id="about" className="relative bg-[#0f0f0f] py-32 overflow-hidden">
      {/* Background orbs */}
      <motion.div
        className="absolute rounded-full bg-amber-400/[0.06] blur-[100px] pointer-events-none"
        style={{ width: 350, height: 350, top: '5%', left: '-5%' }}
        animate={{ x: [0, 30, -15, 0], y: [0, -30, 15, 0] }}
        transition={{ duration: 17, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute rounded-full bg-amber-300/[0.04] blur-[80px] pointer-events-none"
        style={{ width: 280, height: 280, bottom: '5%', right: '-5%' }}
        animate={{ x: [0, -20, 10, 0], y: [0, 20, -10, 0] }}
        transition={{ duration: 21, repeat: Infinity, ease: 'easeInOut', delay: 6 }}
      />

      <div className="max-w-6xl mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="text-center"
          >
            <p className="text-amber-400 text-sm font-medium tracking-[0.3em] uppercase mb-3">About Me</p>
            <h2 className="text-4xl md:text-5xl font-bold text-white tracking-tight mb-6">
              Building the web,<br />
              <span className="text-white/40">one pixel at a time.</span>
            </h2>
            <p className="text-white/50 leading-relaxed mb-12 max-w-2xl mx-auto">
              I'm Justin Baja, a teenage web developer, passionate about creating beautiful, functional websites that make a real impact. I focus on clean design, smooth user experiences, and code that actually performs. From concept to launch, I handle every part of the process.
            </p>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto">
              {skills.map(({ icon, title, desc }, i) => (
                <SkillCard key={title} icon={icon} title={title} desc={desc} index={i} />
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
