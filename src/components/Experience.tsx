"use client";

import { motion } from "framer-motion";
import { Briefcase, Calendar, CheckCircle2, Cpu, BrainCircuit, HardDrive } from "lucide-react";

export default function Experience() {
  const achievements = [
    {
      text: "Developed a TinyML-based Interactive Virtual Pet on ESP32-S3-BOX-3.",
      icon: Cpu,
    },
    {
      text: "Built and deployed Human Activity Recognition (HAR) models using Edge Impulse and Arduino IDE.",
      icon: BrainCircuit,
    },
    {
      text: "Integrated accelerometer sensor telemetry (ICM42607) for gesture recognition and tilt-based controls.",
      icon: HardDrive,
    },
  ];

  return (
    <section id="experience" className="relative w-full py-24 bg-[#050816]">
      {/* Background radial glow */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 h-[350px] w-[350px] rounded-full bg-purple-500/5 blur-[120px] pointer-events-none" />

      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col mb-16 items-center text-center">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5 }}
            className="text-xs font-semibold uppercase tracking-widest text-cyan-400"
          >
            02 / Professional Experience
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mt-2 text-3xl font-bold sm:text-4xl text-white font-display"
          >
            Work Experience
          </motion.h2>
        </div>

        {/* Vertical Timeline Container */}
        <div className="relative border-l border-zinc-800 ml-4 md:ml-32 py-4 space-y-12">
          
          {/* Timeline node */}
          <div className="relative pl-8 md:pl-12">
            
            {/* Timeline dot */}
            <motion.div
              initial={{ scale: 0.5, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ type: "spring", stiffness: 200, delay: 0.1 }}
              className="absolute left-[-9px] top-1.5 h-[18px] w-[18px] rounded-full bg-gradient-to-r from-blue-500 to-purple-500 border border-[#050816] flex items-center justify-center shadow-lg shadow-purple-500/20"
            >
              <div className="h-2 w-2 rounded-full bg-white" />
            </motion.div>

            {/* Date label on the left side for larger screens */}
            <div className="hidden md:block absolute left-[-260px] top-1 w-48 text-right">
              <span className="inline-flex items-center space-x-1.5 rounded-full bg-white/5 border border-white/10 px-3 py-1 text-xs text-cyan-300 font-semibold tracking-wide">
                <Calendar size={12} />
                <span>June 2026 – July 2026</span>
              </span>
            </div>

            {/* Content card */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              className="p-6 sm:p-8 rounded-2xl border border-white/5 bg-white/5 backdrop-blur-md relative"
            >
              {/* Date tag for small screens */}
              <div className="md:hidden inline-flex items-center space-x-1.5 rounded-full bg-white/5 border border-white/10 px-2.5 py-0.5 text-xs text-cyan-300 font-semibold tracking-wide mb-3">
                <Calendar size={11} />
                <span>June 2026 – July 2026</span>
              </div>

              {/* Title and Company */}
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4">
                <div>
                  <h3 className="text-xl font-bold text-white font-display">
                    Embedded AI & AIoT Intern
                  </h3>
                  <p className="text-md font-medium text-purple-300 mt-0.5">
                    IICT GmbH – Training Academy
                  </p>
                </div>
                <div className="mt-3 sm:mt-0 flex items-center space-x-2 text-xs font-mono text-zinc-500">
                  <Briefcase size={12} />
                  <span>Remote / Germany (Academic Partner)</span>
                </div>
              </div>

              {/* Achievements Checklist */}
              <div className="space-y-4 pt-2">
                {achievements.map((item, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: i * 0.1 }}
                    className="flex items-start space-x-3 text-sm sm:text-base text-zinc-300"
                  >
                    <div className="p-1 rounded-md bg-gradient-to-br from-blue-500/10 to-purple-500/10 text-cyan-400 mt-0.5 border border-white/5">
                      <item.icon size={14} className="shrink-0" />
                    </div>
                    <span>{item.text}</span>
                  </motion.div>
                ))}
              </div>

              {/* Skill chips */}
              <div className="flex flex-wrap gap-2 pt-6 mt-4 border-t border-white/5">
                {["TinyML", "ESP32-S3-Box", "Edge Impulse", "Arduino IDE", "Embedded AI", "IMU Gestures"].map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-cyan-500/5 border border-cyan-500/20 px-3 py-1 text-xs text-cyan-300 font-mono"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
