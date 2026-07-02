"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Award, BookOpen, Calendar, GraduationCap, ChevronLeft, ChevronRight, CheckCircle } from "lucide-react";

interface EducationItem {
  institution: string;
  location: string;
  degree: string;
  period: string;
  details: string;
}

const EDUCATION_DATA: EducationItem[] = [
  {
    institution: "International Indian School",
    location: "Ajman, UAE",
    degree: "Class X (CBSE)",
    period: "Completed 2023",
    details: "Completed my secondary education, building a strong academic foundation in Mathematics, Science, and analytical thinking while studying in the UAE.",
  },
  {
    institution: "Christ Nagar Senior Secondary School",
    location: "Thiruvananthapuram, India",
    degree: "Class XI & XII (CBSE)",
    period: "Completed 2025",
    details: "Completed higher secondary education with a Science stream, strengthening my foundation in Physics, Chemistry, Mathematics, and Computer Science while preparing for an engineering career.",
  },
  {
    institution: "Mar Baselios College of Engineering & Technology",
    location: "Thiruvananthapuram, India",
    degree: "B.Tech in Electrical & Computer Engineering",
    period: "2025 – 2029 (Expected)",
    details: "Currently pursuing my undergraduate degree with a focus on Embedded Systems, Software Development, Artificial Intelligence, IoT, TinyML, Digital Electronics, and Human-Centered Engineering. Actively building hands-on projects, participating in technical communities, and preparing for a career in research and advanced engineering.",
  },
];

interface CertItem {
  title: string;
  org: string;
  period: string;
  details: string[];
}

const CERTS_DATA: CertItem[] = [
  {
    title: "µLearn - Active Member",
    org: "Mulearn Foundation",
    period: "2025 - Present",
    details: [
      "Completed µSprint 2025 with 30 days of consistent learning challenges.",
      "Participated in micro-learning sprints, skill badge tracks.",
    ],
  },
  {
    title: "Indian Society for Technical Education (ISTE)",
    org: "ISTE Student Chapter",
    period: "2025 - Present",
    details: [
      "Student Member.",
      "Active participant in technical workshops and engineering community outreach.",
    ],
  },
  {
    title: "Embedded AI & AIoT Intern",
    org: "IICT GmbH Training Academy",
    period: "June 2026 – July 2026",
    details: [
      "Built TinyML based Virtual Pet on ESP32-S3 Box.",
      "Deployed Human Activity Recognition models using Edge Impulse.",
    ],
  },
];

export default function Education() {
  const [carouselIndex, setCarouselIndex] = useState(0);
  const carouselRef = useRef<HTMLDivElement>(null);

  const prevSlide = () => {
    setCarouselIndex((prev) => (prev === 0 ? CERTS_DATA.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCarouselIndex((prev) => (prev === CERTS_DATA.length - 1 ? 0 : prev + 1));
  };

  return (
    <section id="education" className="relative w-full py-24 bg-[#050816]">
      {/* Background decoration */}
      <div className="absolute top-1/4 right-1/3 h-[250px] w-[250px] rounded-full bg-purple-500/5 blur-[100px] pointer-events-none" />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Split Section Layout: Left Education Timeline, Right Certifications Carousel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          
          {/* Left Column: Education (7 columns) */}
          <div className="lg:col-span-7 flex flex-col">
            <div className="flex flex-col mb-12">
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                className="text-xs font-semibold uppercase tracking-widest text-cyan-400 font-display"
              >
                05 / Academic Foundation
              </motion.div>
              <h2 className="mt-2 text-3xl font-bold text-white font-display">
                Education
              </h2>
            </div>

            {/* Timeline nodes */}
            <div className="relative border-l border-zinc-800 ml-4 py-2 space-y-12">
              {EDUCATION_DATA.map((item, index) => (
                <div key={item.institution} className="relative pl-8">
                  {/* Timeline connector dot */}
                  <motion.div
                    initial={{ scale: 0.5, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                    className="absolute left-[-6px] top-1.5 h-3 w-3 rounded-full bg-cyan-400 border-2 border-[#050816]"
                  />
                  
                  {/* Card panel */}
                  <motion.div
                    initial={{ opacity: 0, x: -15 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="p-5 rounded-2xl border border-white/5 bg-[#0a0f24]/20 hover:border-cyan-500/10 transition-colors"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <h3 className="text-md font-bold text-white font-display">
                        {item.degree}
                      </h3>
                      <span className="inline-flex items-center space-x-1 text-xs text-cyan-300 font-medium">
                        <Calendar size={12} />
                        <span>{item.period}</span>
                      </span>
                    </div>

                    <h4 className="text-sm font-semibold text-purple-300">
                      {item.institution}
                    </h4>
                    <p className="text-xs text-zinc-500 font-mono mt-0.5">
                      📍 {item.location}
                    </p>
                    <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed mt-3">
                      {item.details}
                    </p>
                  </motion.div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Certifications & Memberships Carousel (5 columns) */}
          <div className="lg:col-span-5 flex flex-col">
            <div className="flex flex-col mb-12">
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                className="text-xs font-semibold uppercase tracking-widest text-purple-400 font-display"
              >
                06 / Certifications & Chapters
              </motion.div>
              <h2 className="mt-2 text-3xl font-bold text-white font-display">
                Memberships
              </h2>
            </div>

            {/* Carousel Container */}
            <div className="relative w-full aspect-[4/3] sm:aspect-[4/3] rounded-3xl border border-white/5 bg-white/5 backdrop-blur-md p-6 sm:p-8 flex flex-col justify-between overflow-hidden shadow-lg">
              
              {/* Carousel controls */}
              <div className="absolute top-4 right-4 flex items-center space-x-2 z-20">
                <button
                  onClick={prevSlide}
                  className="p-1.5 rounded-full border border-white/10 bg-white/5 hover:bg-white/10 text-white transition-all active:scale-95"
                  aria-label="Previous slide"
                >
                  <ChevronLeft size={16} />
                </button>
                <button
                  onClick={nextSlide}
                  className="p-1.5 rounded-full border border-white/10 bg-white/5 hover:bg-white/10 text-white transition-all active:scale-95"
                  aria-label="Next slide"
                >
                  <ChevronRight size={16} />
                </button>
              </div>

              {/* Slider content */}
              <div ref={carouselRef} className="h-full flex flex-col justify-between pt-6">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={carouselIndex}
                    initial={{ opacity: 0, x: 15 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -15 }}
                    transition={{ duration: 0.3 }}
                    className="flex flex-col h-full justify-between"
                  >
                    <div>
                      {/* Top badge */}
                      <div className="flex items-center space-x-2 text-xs font-mono text-purple-300 uppercase tracking-wider mb-4">
                        <Award size={14} className="text-cyan-400" />
                        <span>{CERTS_DATA[carouselIndex].org}</span>
                      </div>

                      <h3 className="text-lg font-bold text-white font-display leading-tight mb-4">
                        {CERTS_DATA[carouselIndex].title}
                      </h3>

                      {/* Details lists */}
                      <div className="space-y-2.5">
                        {CERTS_DATA[carouselIndex].details.map((detail, i) => (
                          <div key={i} className="flex items-start space-x-2.5 text-xs sm:text-sm text-zinc-300">
                            <CheckCircle size={14} className="text-cyan-400 shrink-0 mt-0.5" />
                            <span>{detail}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Timeline period indicator */}
                    <div className="text-xs text-zinc-500 font-mono pt-4 mt-4 border-t border-white/5">
                      Validity: {CERTS_DATA[carouselIndex].period}
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Carousel indicators dots */}
              <div className="absolute bottom-4 left-6 sm:left-8 flex space-x-1.5 z-20">
                {CERTS_DATA.map((_, i) => (
                  <span
                    key={i}
                    className={`h-1 rounded-full transition-all duration-300 ${
                      carouselIndex === i ? "w-4 bg-cyan-400" : "w-1.5 bg-zinc-700"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
