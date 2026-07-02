"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Mail, FileText } from "lucide-react";
import { Github, Linkedin } from "./BrandIcons";
import dynamic from "next/dynamic";

const ThreeBg = dynamic(() => import("./ThreeBg"), { ssr: false });

const INTERESTS = ["Embedded AI", "Software Development", "TinyML", "IoT"];

export default function Hero() {
  const [typedText, setTypedText] = useState("");
  const [interestIndex, setInterestIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    const currentWord = INTERESTS[interestIndex];
    const typingSpeed = isDeleting ? 30 : 65;

    if (!isDeleting && typedText === currentWord) {
      // Wait before starting to delete
      timer = setTimeout(() => setIsDeleting(true), 1500);
    } else if (isDeleting && typedText === "") {
      setIsDeleting(false);
      setInterestIndex((prev) => (prev + 1) % INTERESTS.length);
    } else {
      timer = setTimeout(() => {
        setTypedText(
          isDeleting
            ? currentWord.substring(0, typedText.length - 1)
            : currentWord.substring(0, typedText.length + 1)
        );
      }, typingSpeed);
    }

    return () => clearTimeout(timer);
  }, [typedText, isDeleting, interestIndex]);

  return (
    <section
      id="home"
      className="relative flex min-h-screen w-full flex-col justify-center overflow-hidden pt-20"
    >
      {/* Background Grids and Parallax circuit textures */}
      <div className="absolute inset-0 bg-[#050816] z-[-2]" />
      
      {/* Scrolling Grid Overlay */}
      <div className="grid-bg absolute inset-0 z-[-1] opacity-[0.15] dark:opacity-[0.18]" />
      
      {/* Glowing background circles (blobs) */}
      <div className="absolute top-[20%] left-[10%] h-[300px] w-[300px] rounded-full bg-blue-500/10 blur-[100px] animate-blob-float" />
      <div className="absolute bottom-[20%] right-[10%] h-[300px] w-[300px] rounded-full bg-purple-500/10 blur-[100px] animate-blob-float [animation-delay:4s]" />
      
      {/* Interactive 3D Wireframe Canvas */}
      <ThreeBg />

      {/* Hero Content Container */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full z-10 flex flex-col items-start lg:grid lg:grid-cols-12 gap-8 lg:items-center">
        {/* Left text pane */}
        <div className="flex flex-col space-y-6 lg:col-span-8">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center space-x-2 rounded-full border border-purple-500/20 bg-purple-500/5 px-4 py-1.5 text-xs font-semibold tracking-wide text-purple-300"
          >
            <span className="flex h-2 w-2 rounded-full bg-purple-400 animate-pulse" />
            <span>Open for Research & Internships</span>
          </motion.div>

          <div className="space-y-3">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-base font-semibold tracking-wider text-gray-400 uppercase font-display"
            >
              Hi, I'm
            </motion.h2>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              style={{ fontFamily: '"Century Gothic", "Avenir Next", Avenir, Futura, sans-serif' }}
              className="text-3xl font-extrabold sm:text-5xl lg:text-6xl tracking-tight text-white py-2 whitespace-nowrap uppercase"
            >
              <span className="bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent">
                VAIDEHI SALIM
              </span>
            </motion.h1>

            <motion.h3
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-blue-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent"
            >
              Electrical & Computer Engineering Student
            </motion.h3>
          </div>

          {/* Typing interest selector */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex h-8 items-center space-x-2 text-md sm:text-lg font-mono text-cyan-300"
          >
            <span className="text-gray-500">&gt;</span>
            <span>Focus:</span>
            <span className="border-r-2 border-cyan-400 pr-1 animate-pulse">
              {typedText}
            </span>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="max-w-xl text-gray-400 text-sm sm:text-base leading-relaxed"
          >
            Passionate about building intelligent embedded systems, AI-powered applications,
            TinyML models, and innovative technology that solves real-world problems. Currently
            exploring the boundaries of hardware and AI integration.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="flex flex-wrap gap-4 pt-4"
          >
            <button
              onClick={() => {
                const element = document.getElementById("projects");
                if (element) element.scrollIntoView({ behavior: "smooth" });
              }}
              className="group relative flex items-center justify-center space-x-2 rounded-full bg-gradient-to-r from-blue-500 via-purple-600 to-cyan-500 px-6 py-3 text-sm font-semibold text-white shadow-lg transition-transform hover:scale-[1.03] active:scale-[0.98]"
            >
              <span>View Projects</span>
              <ArrowUpRight size={16} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>

            <a
              href="/resume.pdf"
              download
              className="flex items-center justify-center space-x-2 rounded-full border border-white/15 bg-white/5 px-6 py-3 text-sm font-semibold text-white backdrop-blur-sm transition-all hover:bg-white/10 hover:border-white/25 active:scale-[0.98]"
            >
              <FileText size={16} />
              <span>Download Resume</span>
            </a>

            <button
              onClick={() => {
                const element = document.getElementById("contact");
                if (element) element.scrollIntoView({ behavior: "smooth" });
              }}
              className="flex items-center justify-center space-x-2 rounded-full border border-purple-500/30 bg-purple-500/5 px-6 py-3 text-sm font-semibold text-purple-300 transition-all hover:bg-purple-500/12 hover:border-purple-500/50"
            >
              <span>Contact Me</span>
            </button>
          </motion.div>

          {/* Social connections */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.7 }}
            className="flex items-center space-x-4 pt-2 text-gray-400"
          >
            <a
              href="https://github.com/vaidehisalim"
              target="_blank"
              rel="noreferrer"
              className="hover:text-white transition-colors"
              aria-label="GitHub"
            >
              <Github size={20} />
            </a>
            <a
              href="https://www.linkedin.com/in/vaidehi-salim-046096371/"
              target="_blank"
              rel="noreferrer"
              className="hover:text-white transition-colors"
              aria-label="LinkedIn"
            >
              <Linkedin size={20} />
            </a>
            <a
              href="mailto:vaidehisalim@gmail.com"
              className="hover:text-white transition-colors"
              aria-label="Email"
            >
              <Mail size={20} />
            </a>
          </motion.div>
        </div>

        {/* Right side empty on desktop - lets the 3D ESP32 board stand out */}
        <div className="hidden lg:block lg:col-span-4 h-[400px]" />
      </div>
    </section>
  );
}
