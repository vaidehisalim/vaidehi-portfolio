"use client";

import { motion as motionElement } from "framer-motion";
import { ExternalLink, Cpu, Music, Droplet, Monitor, DollarSign, ListOrdered, Globe2, BookOpen } from "lucide-react";

interface ProjectItem {
  title: string;
  category: string;
  desc: string;
  tags: string[];
  github?: string;
  demo?: string;
  icon: any;
  featured: boolean;
}

const PROJECTS_DATA: ProjectItem[] = [
  {
    title: "Interactive Virtual Pet using ESP32-S3-Box",
    category: "Embedded AI & Hardware",
    desc: "An interactive virtual pet featuring a touchscreen LCD and accelerometer-based controls. Implemented a finite state machine (FSM) to manage pet behaviors (Happy, Excited, Sleeping, Eating) with tilt-based controls and touch interactions.",
    tags: ["ESP32-S3", "LovyanGFX", "I2C", "IMU Integration", "C++", "FSM", "Arduino IDE"],
    icon: Cpu,
    featured: true,
  },
  {
    title: "Touch-Activated Musical Instrument",
    category: "Embedded Systems",
    desc: "A touch-sensitive electronic musical instrument using an Arduino Uno. Programmed to detect touch on eight capacitive touch pads, each mapped to a unique musical note, generating audio output through a piezo buzzer.",
    tags: ["Arduino Uno", "Capacitive Touch", "Piezo Buzzer", "C++", "Sensors"],
    icon: Music,
    featured: true,
  },
  {
    title: "Atmospheric Water Harvesting System Design",
    category: "Sustainable Engineering",
    desc: "Conducted public surveys and analyzed feasibility data to propose a sustainable water generation solution supported by data-driven insights.",
    tags: ["Sustainable Design", "Survey Analysis", "Feasibility", "Data-Driven Insights"],
    icon: Droplet,
    featured: true,
  },
  {
    title: "Smart Queue Management System for Printing",
    category: "Concept & Design",
    desc: "Proposed a digital queue mechanism for printing areas featuring token generation, real-time tracking, and priority handling to improve user efficiency.",
    tags: ["System Design", "Workflow Planning", "Concept"],
    icon: ListOrdered,
    featured: false,
  },
  {
    title: "Cyber Cafe Management System",
    category: "Software Development",
    desc: "A console-based application in Python to manage customer entries, system usage tracking, and automated billing calculation.",
    tags: ["Python", "Structured Coding", "Data Storage"],
    github: "https://github.com/vaidehisalim",
    icon: Monitor,
    featured: false,
  },
  {
    title: "Payroll Management System",
    category: "Software Development",
    desc: "Designed and built a console-based payroll calculator in C. Integrates allowance computation and local file handling for data persistence.",
    tags: ["C Programming", "File Handling", "Salary Math"],
    github: "https://github.com/vaidehisalim",
    icon: DollarSign,
    featured: false,
  },
  {
    title: "Website Development Project",
    category: "Web Development",
    desc: "Designed, implemented and hosted a live website focusing on clean user interface, accessibility, and simple navigation structure.",
    tags: ["HTML", "CSS", "JavaScript", "Responsive Design"],
    github: "https://github.com/vaidehisalim",
    icon: Globe2,
    featured: false,
  },
  {
    title: "Practice Programs Portfolio",
    category: "Core Coding",
    desc: "A repository of foundational programs in C and Python covering loops, memory allocation, arrays, and algorithms, showing core problem solving skills.",
    tags: ["C", "Python", "Algorithms", "Debugging"],
    github: "https://github.com/vaidehisalim",
    icon: BookOpen,
    featured: false,
  },
];

export default function Projects() {
  const featuredProjects = PROJECTS_DATA.filter((p) => p.featured);
  const otherProjects = PROJECTS_DATA.filter((p) => !p.featured);

  return (
    <section id="projects" className="relative w-full py-24">
      {/* Glow behind cards */}
      <div className="absolute bottom-1/3 right-1/4 h-[300px] w-[300px] rounded-full bg-blue-500/5 blur-[100px] pointer-events-none" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col mb-16">
          <motionElement.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5 }}
            className="text-xs font-semibold uppercase tracking-widest text-cyan-400"
          >
            03 / Showcase Portfolio
          </motionElement.div>
          <motionElement.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mt-2 text-3xl font-bold sm:text-4xl text-white font-display"
          >
            Featured Projects
          </motionElement.h2>
        </div>

        {/* Featured Projects: 3-column / grid dynamic */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {featuredProjects.map((project, i) => (
            <motionElement.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="group relative rounded-3xl border border-white/5 bg-white/5 backdrop-blur-md p-6 sm:p-8 flex flex-col justify-between overflow-hidden shadow-lg hover:border-purple-500/20 hover:shadow-purple-500/5 transition-all duration-300"
            >
              {/* Card top border glow line */}
              <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-blue-500 via-purple-500 to-cyan-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              
              <div>
                {/* Icon & Category */}
                <div className="flex items-center justify-between mb-6">
                  <div className="p-3 rounded-2xl bg-gradient-to-br from-blue-500/10 to-purple-500/10 text-cyan-400 border border-white/5 group-hover:scale-110 transition-transform duration-300">
                    <project.icon size={22} />
                  </div>
                  <span className="text-xs font-semibold tracking-wide text-zinc-500 uppercase">
                    {project.category}
                  </span>
                </div>

                {/* Title & Description */}
                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-purple-300 transition-colors font-display">
                  {project.title}
                </h3>
                <p className="text-sm text-zinc-400 leading-relaxed mb-6">
                  {project.desc}
                </p>
              </div>

              <div>
                {/* Tags */}
                <div className="flex flex-wrap gap-1.5 mb-6">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md bg-white/5 border border-white/10 px-2 py-0.5 text-xs text-zinc-300 font-mono"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Footer Buttons */}
                {project.demo && (
                  <div className="flex items-center space-x-3 pt-4 border-t border-white/5">
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center space-x-2 rounded-full bg-cyan-500/10 border border-cyan-500/20 px-4 py-2 text-xs font-semibold text-cyan-300 hover:bg-cyan-500/25 transition-all"
                    >
                      <ExternalLink size={14} />
                      <span>Live Demo</span>
                    </a>
                  </div>
                )}
              </div>
            </motionElement.div>
          ))}
        </div>

        {/* Other Projects Sub-Header */}
        <motionElement.h3
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-lg font-bold text-zinc-300 mb-6 font-display uppercase tracking-widest"
        >
          More Projects & Practice
        </motionElement.h3>

        {/* Other Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {otherProjects.map((project, i) => (
            <motionElement.div
              key={project.title}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className="group relative rounded-2xl border border-white/5 bg-[#0a0f24]/30 p-5 flex flex-col justify-between hover:border-cyan-500/20 transition-all duration-300"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="text-zinc-500 group-hover:text-cyan-400 transition-colors">
                    <project.icon size={18} />
                  </div>
                  <span className="text-[10px] font-semibold text-zinc-500 uppercase tracking-wider">
                    {project.category}
                  </span>
                </div>
                
                <h4 className="text-md font-bold text-white group-hover:text-purple-300 transition-colors mb-2 font-display">
                  {project.title}
                </h4>
                <p className="text-xs text-zinc-400 leading-relaxed mb-4">
                  {project.desc}
                </p>
              </div>

              <div>
                <div className="flex flex-wrap gap-1 mb-4">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md bg-white/5 px-2 py-0.5 text-[10px] text-zinc-400 font-mono"
                    >
                      {tag}
                    </span>
                  ))}
                </div>


              </div>
            </motionElement.div>
          ))}
        </div>

      </div>
    </section>
  );
}
