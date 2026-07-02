"use client";

import { motion } from "framer-motion";
import { Cpu, Code2, Layers, Binary, Wrench, Settings } from "lucide-react";

interface Skill {
  name: string;
  level?: string;
}

interface SkillCategory {
  title: string;
  icon: any;
  glowColor: string; // Tailwind glow border color class
  skills: string[];
}

const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: "Programming",
    icon: Code2,
    glowColor: "hover:border-blue-500/30 hover:shadow-blue-500/10",
    skills: ["C", "C++", "Python", "Arduino (C++)"],
  },
  {
    title: "Embedded Hardware",
    icon: Cpu,
    glowColor: "hover:border-purple-500/30 hover:shadow-purple-500/10",
    skills: ["ESP32", "Arduino Uno", "Embedded C", "I2C", "Sensors", "IMU", "Capacitive Touch"],
  },
  {
    title: "TinyML & AI",
    icon: Binary,
    glowColor: "hover:border-cyan-500/30 hover:shadow-cyan-500/10",
    skills: ["Edge Impulse", "Machine Learning", "Neural Nets", "Signal Processing"],
  },
  {
    title: "Libraries",
    icon: Layers,
    glowColor: "hover:border-blue-500/30 hover:shadow-blue-500/10",
    skills: ["LovyanGFX", "Wire", "SPI"],
  },
  {
    title: "Tools & IDEs",
    icon: Wrench,
    glowColor: "hover:border-purple-500/30 hover:shadow-purple-500/10",
    skills: ["Git", "GitHub", "Figma", "Arduino IDE", "VS Code"],
  },
  {
    title: "Concepts",
    icon: Settings,
    glowColor: "hover:border-cyan-500/30 hover:shadow-cyan-500/10",
    skills: ["Embedded Systems", "Hardware Interfacing", "Real-Time Programming", "AIoT", "Software Dev"],
  },
];

const CORE_COMPETENCIES = [
  "Embedded Systems",
  "Embedded AI",
  "TinyML",
  "Human Activity Recognition",
  "Sensor Interfacing",
  "ESP32 Programming",
  "Arduino Programming",
  "Problem Solving",
  "Debugging",
  "IoT Development",
  "Research",
  "AI Technologies",
];

export default function Skills() {
  return (
    <section id="skills" className="relative w-full py-24 bg-[#050816]">
      {/* Background blobs */}
      <div className="absolute top-1/3 left-1/3 h-[250px] w-[250px] rounded-full bg-cyan-500/5 blur-[90px] pointer-events-none" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col mb-16 items-center text-center">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-xs font-semibold uppercase tracking-widest text-cyan-400"
          >
            04 / Technical Capabilities
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-2 text-3xl font-bold sm:text-4xl text-white font-display"
          >
            Skills & Competencies
          </motion.h2>
        </div>

        {/* Categories grid: 2-column or 3-column */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {SKILL_CATEGORIES.map((cat, catIndex) => (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: catIndex * 0.1 }}
              className="p-6 rounded-2xl border border-white/5 bg-[#0a0f24]/30 backdrop-blur-sm"
            >
              {/* Category Header */}
              <div className="flex items-center space-x-3 mb-6">
                <div className="p-2 rounded-lg bg-white/5 text-cyan-400 border border-white/5">
                  <cat.icon size={18} />
                </div>
                <h3 className="text-md font-bold text-white font-display">
                  {cat.title}
                </h3>
              </div>

              {/* Floating Bubbles Container */}
              <div className="flex flex-wrap gap-2.5">
                {cat.skills.map((skill, skillIndex) => {
                  // Generate minor variations in floating animation to make them bob asynchronously
                  const floatDuration = 4 + (skillIndex % 3) * 1.2;
                  const floatDelay = (skillIndex % 4) * 0.4;
                  
                  return (
                    <motion.span
                      key={skill}
                      animate={{
                        y: [0, -6, 0],
                      }}
                      transition={{
                        duration: floatDuration,
                        repeat: Infinity,
                        repeatType: "reverse",
                        ease: "easeInOut",
                        delay: floatDelay,
                      }}
                      whileHover={{
                        scale: 1.08,
                        y: -3,
                        boxShadow: "0 4px 15px rgba(6, 182, 212, 0.15)",
                      }}
                      className={`inline-block rounded-full bg-white/5 border border-white/10 px-3.5 py-1.5 text-xs text-zinc-300 font-medium cursor-pointer transition-all hover:bg-gradient-to-r hover:from-blue-500/20 hover:via-purple-500/20 hover:to-cyan-400/20 hover:border-cyan-500/30 hover:text-white`}
                    >
                      {skill}
                    </motion.span>
                  );
                })}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Subheader: Core Competencies */}
        <div className="flex flex-col mb-10 mt-8 items-center text-center">
          <motion.h3
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-lg font-bold text-zinc-300 uppercase tracking-widest font-display"
          >
            Core Competencies
          </motion.h3>
        </div>

        {/* Competencies glass grids */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {CORE_COMPETENCIES.map((comp, i) => (
            <motion.div
              key={comp}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.04 }}
              className="group relative p-4 rounded-xl border border-white/5 bg-white/5 backdrop-blur-md text-center hover:border-purple-500/30 hover:shadow-purple-500/5 transition-all duration-300 overflow-hidden"
            >
              {/* Corner accent glow indicator */}
              <div className="absolute top-0 right-0 h-1.5 w-1.5 bg-gradient-to-br from-blue-400 to-cyan-400 opacity-30 group-hover:opacity-100 group-hover:scale-150 transition-all rounded-bl-sm" />
              
              <span className="text-xs sm:text-sm font-semibold text-zinc-300 group-hover:text-white transition-colors">
                {comp}
              </span>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
