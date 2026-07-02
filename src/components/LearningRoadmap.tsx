"use client";

import { motion } from "framer-motion";
import { BookOpen, Brain, Code, Cpu, Eye, FileTerminal, Network, Shield } from "lucide-react";

interface RoadmapNode {
  title: string;
  desc: string;
  icon: any;
  status: "Active" | "Queue" | "Completed";
}

const ROADMAP_NODES: RoadmapNode[] = [
  {
    title: "Data Structures & Algorithms (DSA)",
    desc: "Solving LeetCode challenges to build clean, optimal algorithmic patterns and computational efficiency.",
    icon: Code,
    status: "Active",
  },
  {
    title: "System Design & Architecture",
    desc: "Understanding scalable systems, hardware-software partitioning, and high-performance communication protocols.",
    icon: Network,
    status: "Active",
  },
  {
    title: "Embedded AI & TinyML optimization",
    desc: "Optimizing neural networks for sub-milliwatt microcontrollers using Edge Impulse and compiler frameworks.",
    icon: Cpu,
    status: "Active",
  },
  {
    title: "AI Agents",
    desc: "Exploring agentic AI systems, automated workflow designs, and physical hardware agent integrations.",
    icon: Brain,
    status: "Active",
  },
  {
    title: "Modern Web Development",
    desc: "Mastering Next.js, React, and TypeScript to build high-performance data visualizations and IoT device dashboards.",
    icon: FileTerminal,
    status: "Active",
  },
  {
    title: "Advanced C++ & Python core",
    desc: "Deepening memory management, asynchronous execution paradigms, and Object-Oriented design patterns.",
    icon: BookOpen,
    status: "Completed",
  },
];

export default function LearningRoadmap() {
  return (
    <section id="learning" className="relative w-full py-24 bg-[#050816]">
      {/* Background gradients */}
      <div className="absolute top-1/2 left-2/3 h-[250px] w-[250px] rounded-full bg-cyan-500/5 blur-[95px] pointer-events-none" />

      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col mb-20 items-center text-center">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-xs font-semibold uppercase tracking-widest text-cyan-400 font-display"
          >
            07 / Current Pursuits
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-2 text-3xl font-bold sm:text-4xl text-white font-display"
          >
            Learning Roadmap
          </motion.h2>
          <p className="text-zinc-500 text-xs sm:text-sm max-w-md mt-3">
            An interactive track showing what technologies and concepts I am currently researching and mastering.
          </p>
        </div>

        {/* Roadmap Path */}
        <div className="relative">
          {/* Vertical connecting line */}
          <div className="absolute left-6 sm:left-1/2 top-4 bottom-4 w-[2px] bg-zinc-800 -translate-x-1/2 z-0" />

          {/* Road map nodes list */}
          <div className="space-y-16">
            {ROADMAP_NODES.map((node, index) => {
              const isEven = index % 2 === 0;
              
              return (
                <div
                  key={node.title}
                  className={`flex flex-col sm:flex-row items-start sm:items-center relative z-10 w-full ${
                    isEven ? "sm:justify-start" : "sm:justify-end"
                  }`}
                >
                  
                  {/* Glowing Node Circle Indicator */}
                  <div className="absolute left-6 sm:left-1/2 top-4 sm:top-1/2 -translate-x-1/2 -translate-y-1/2 z-20">
                    <motion.div
                      initial={{ scale: 0.8, backgroundColor: "#1c1917", borderColor: "#27272a" }}
                      whileInView={{
                        scale: [1, 1.25, 1.15],
                        backgroundColor: "#050816",
                        borderColor: node.status === "Completed" ? "#a855f7" : "#06b6d4",
                        boxShadow: node.status === "Completed" 
                          ? "0 0 15px rgba(168, 85, 247, 0.4)" 
                          : "0 0 15px rgba(6, 182, 212, 0.4)",
                      }}
                      viewport={{ once: true, margin: "-80px" }}
                      transition={{ duration: 0.6, type: "tween", ease: "easeOut" }}
                      className="h-10 w-10 rounded-full border-2 flex items-center justify-center cursor-pointer"
                    >
                      <node.icon 
                        size={16} 
                        className={node.status === "Completed" ? "text-purple-400" : "text-cyan-400"} 
                      />
                    </motion.div>
                  </div>

                  {/* Narrative bubble panel (shifts left/right alternately) */}
                  <motion.div
                    initial={{ opacity: 0, x: isEven ? -25 : 25 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-80px" }}
                    transition={{ duration: 0.5, delay: 0.1 }}
                    className={`w-full sm:w-[calc(50%-2rem)] pl-16 sm:pl-0 ${
                      isEven ? "sm:pr-8 text-left sm:text-right" : "sm:pl-8 text-left"
                    }`}
                  >
                    <div className="p-5 rounded-2xl border border-white/5 bg-[#0a0f24]/30 backdrop-blur-sm hover:border-white/10 transition-colors">
                      <div className={`flex items-center space-x-2 mb-2 ${
                        isEven ? "justify-start sm:justify-end" : "justify-start"
                      }`}>
                        <span className={`inline-block rounded-md px-2 py-0.5 text-[9px] font-bold tracking-wider uppercase font-mono ${
                          node.status === "Completed" 
                            ? "bg-purple-500/10 text-purple-300 border border-purple-500/20" 
                            : "bg-cyan-500/10 text-cyan-300 border border-cyan-500/20"
                        }`}>
                          {node.status}
                        </span>
                      </div>

                      <h3 className="text-md sm:text-lg font-bold text-white font-display">
                        {node.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed mt-2">
                        {node.desc}
                      </p>
                    </div>
                  </motion.div>

                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
