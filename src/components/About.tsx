"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Cpu, Code2, BrainCircuit, Network, Lightbulb, Rocket, Palette, Plane } from "lucide-react";
import Image from "next/image";

// Count Up component for stats
function Counter({ value, suffix = "" }: { value: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    if (!isInView) return;
    
    let start = 0;
    const duration = 1.5; // seconds
    const end = value;
    const increment = Math.ceil(end / (duration * 60)); // 60fps
    
    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(start);
      }
    }, 1000 / 60);

    return () => clearInterval(timer);
  }, [isInView, value]);

  return (
    <span ref={ref} className="font-display">
      {count}
      {suffix}
    </span>
  );
}

const INTERESTS = [
  { name: "🤖 Embedded AI & TinyML", icon: Cpu, desc: "Building intelligent edge AI applications." },
  { name: "💻 Software Development", icon: Code2, desc: "Creating scalable and efficient software solutions." },
  { name: "🎨 UI/UX Design", icon: Palette, desc: "Designing intuitive and user-centered digital experiences." },
  { name: "🌐 IoT & AIoT", icon: Network, desc: "Developing connected smart systems with edge intelligence." },
  { name: "✈️ Aviation & Aerospace", icon: Plane, desc: "Passionate about avionics, aerospace systems, and next-generation aviation technologies." },
  { name: "🚀 Space Technology & Research", icon: Rocket, desc: "Aspiring to contribute to VSSC, ISRO, DRDO, and advanced research in intelligent systems." },
];

export default function About() {
  // Generate random data for the mock GitHub activity map
  const [activityDots, setActivityDots] = useState<number[]>([]);
  useEffect(() => {
    const dots = Array.from({ length: 48 }, () => Math.floor(Math.random() * 4));
    setActivityDots(dots);
  }, []);

  return (
    <section id="about" className="relative w-full py-24 overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col mb-16">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5 }}
            className="text-xs font-semibold uppercase tracking-widest text-cyan-400"
          >
            01 / Professional Profile
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mt-2 text-3xl font-bold sm:text-4xl text-white font-display"
          >
            About Me
          </motion.h2>
        </div>

        {/* Split Layout */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16 items-start">
          
          {/* Left Side: Photo Frame */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 flex justify-center"
          >
            <div className="relative group w-full max-w-[360px] aspect-[3/4] rounded-2xl overflow-hidden glass-card p-2 border border-white/10 hover:border-purple-500/30 transition-all duration-500">
              
              {/* Glow border ring */}
              <div className="absolute inset-0 z-0 bg-gradient-to-tr from-blue-500/20 via-purple-500/20 to-cyan-400/20 opacity-0 group-hover:opacity-100 transition-opacity duration-700 blur-[8px]" />

              <div className="relative w-full h-full rounded-xl overflow-hidden z-10">
                <Image
                  src="/vaidehi.jpg"
                  alt="Vaidehi Salim"
                  fill
                  className="object-cover object-center group-hover:scale-[1.03] transition-transform duration-700 ease-out filter brightness-[0.95]"
                  priority
                />
                
                {/* Visual grid overlay to match WWDC look */}
                <div className="absolute inset-0 bg-gradient-to-t from-bg-dark/80 via-transparent to-transparent pointer-events-none" />
                <div className="absolute inset-0 border border-white/5 rounded-xl pointer-events-none" />
              </div>
            </div>
          </motion.div>

          {/* Right Side: Details & Highlight items */}
          <div className="lg:col-span-7 flex flex-col space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5 }}
            >
              <h3 className="text-xl font-bold text-white mb-3 font-display">
                Vaidehi Salim
              </h3>
              <p className="text-gray-400 text-sm sm:text-base leading-relaxed">
                Hi, I'm Vaidehi Salim, a second-year B.Tech student in Electrical & Computer Engineering with a passion for building intelligent technologies that bridge hardware, software, and user experience. My interests span Embedded Systems, Artificial Intelligence, TinyML, IoT, Software Development, UI/UX Design, and the aviation and aerospace industry. I enjoy creating innovative solutions that are both technically efficient and user-centric.
              </p>
              <p className="text-gray-400 text-sm sm:text-base leading-relaxed mt-4">
                I'm driven by curiosity, continuous learning, and hands-on problem solving. Whether it's developing embedded systems, designing intuitive user interfaces, or exploring AI-powered applications, I enjoy transforming ideas into meaningful projects that solve real-world challenges.
              </p>
              <p className="text-gray-400 text-sm sm:text-base leading-relaxed mt-4">
                My long-term aspiration is to become an Embedded AI Engineer and Researcher, contributing to organizations such as VSSC, ISRO, DRDO, or leading aviation and aerospace companies. I aim to work on cutting-edge technologies in intelligent systems, avionics, embedded computing, and next-generation software while continuously growing as an engineer and innovator dedicated to creating impactful technology.
              </p>
            </motion.div>

            {/* Interest Matrix */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
              {INTERESTS.map((interest, i) => (
                <motion.div
                  key={interest.name}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.05 }}
                  className="flex items-start space-x-3 p-3 rounded-xl border border-white/5 bg-white/5 backdrop-blur-sm"
                >
                  <div className="p-2 rounded-lg bg-gradient-to-br from-blue-500/10 to-purple-500/10 text-cyan-400 border border-white/5">
                    <interest.icon size={18} />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-white">{interest.name}</h4>
                    <p className="text-xs text-gray-400 mt-0.5">{interest.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-4 md:grid-cols-5 mt-16 pt-8 border-t border-white/5">
          
          {/* Card 1: Projects */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0 }}
            className="flex flex-col p-4 rounded-2xl glass-card text-center"
          >
            <span className="text-3xl sm:text-4xl font-extrabold text-white font-display">
              <Counter value={10} suffix="+" />
            </span>
            <span className="text-xs text-gray-400 mt-2">Projects Created</span>
          </motion.div>

          {/* Card 2: Internships */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="flex flex-col p-4 rounded-2xl glass-card text-center"
          >
            <span className="text-3xl sm:text-4xl font-extrabold text-white font-display">
              <Counter value={1} />
            </span>
            <span className="text-xs text-gray-400 mt-2">Internships Completed</span>
          </motion.div>

          {/* Card 3: Technologies */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex flex-col p-4 rounded-2xl glass-card text-center"
          >
            <span className="text-3xl sm:text-4xl font-extrabold text-white font-display">
              <Counter value={12} suffix="+" />
            </span>
            <span className="text-xs text-gray-400 mt-2">Core Tools & Skills</span>
          </motion.div>

          {/* Card 4: Learning Hours */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-col p-4 rounded-2xl glass-card text-center"
          >
            <span className="text-3xl sm:text-4xl font-extrabold text-white font-display">
              <Counter value={400} suffix="+" />
            </span>
            <span className="text-xs text-gray-400 mt-2">Training Hours</span>
          </motion.div>

          {/* Card 5: GitHub contributions */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="col-span-2 md:col-span-1 flex flex-col p-4 rounded-2xl glass-card justify-between"
          >
            <div className="flex items-center justify-between text-xs text-gray-400 mb-2">
              <span>GitHub Status</span>
              <span className="h-1.5 w-1.5 rounded-full bg-green-400" />
            </div>
            
            {/* Grid display */}
            <div className="grid grid-cols-8 gap-1.5 mx-auto">
              {activityDots.map((level, i) => {
                let colorClass = "bg-zinc-800";
                if (level === 1) colorClass = "bg-green-950";
                if (level === 2) colorClass = "bg-green-700";
                if (level === 3) colorClass = "bg-green-400";
                
                return (
                  <span
                    key={i}
                    className={`h-2 w-2 rounded-sm transition-all hover:scale-125 ${colorClass}`}
                    style={{ transitionDelay: `${i * 10}ms` }}
                  />
                );
              })}
            </div>
            <span className="text-[10px] text-gray-500 mt-2 text-center">Active contributions tracker</span>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
