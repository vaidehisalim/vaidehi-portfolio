"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { MapPin, Globe, Heart, School } from "lucide-react";

interface TimelineEvent {
  year: string;
  title: string;
  location: string;
  icon: string;
  content: string;
  accent: string;
  city: string;
  country: string;
}

const JOURNEY_EVENTS: TimelineEvent[] = [
  {
    year: "2007",
    title: "Born in Thiruvananthapuram",
    location: "📍 Thiruvananthapuram, Kerala, India",
    icon: "👶",
    content: "This is where my journey began. Born in the capital city of Kerala, this marked the starting point of my story and the foundation of my future aspirations in engineering, innovation, and technology.",
    accent: "border-blue-500/30 hover:border-blue-500/50 hover:shadow-blue-500/10",
    city: "Thiruvananthapuram",
    country: "India",
  },
  {
    year: "2008–2011",
    title: "Raised in Sharjah",
    location: "📍 Sharjah, United Arab Emirates",
    icon: "🌍",
    content: "Spent my early childhood in Sharjah, where I experienced a multicultural environment that helped shape my curiosity, adaptability, and appreciation for diverse cultures from a young age.",
    accent: "border-purple-500/30 hover:border-purple-500/50 hover:shadow-purple-500/10",
    city: "Sharjah",
    country: "UAE",
  },
  {
    year: "2012–2022",
    title: "Schooling in Ajman",
    location: "📍 Ajman, United Arab Emirates",
    icon: "🎓",
    content: "Completed my primary and secondary education in Ajman, where I developed a strong academic foundation, discovered my passion for science and technology, and nurtured my problem-solving and analytical skills.",
    accent: "border-cyan-500/30 hover:border-cyan-500/50 hover:shadow-cyan-500/10",
    city: "Ajman",
    country: "UAE",
  },
  {
    year: "2023–Present",
    title: "Higher Studies in Thiruvananthapuram",
    location: "📍 Thiruvananthapuram, Kerala, India",
    icon: "🚀",
    content: "Returned to Kerala for higher secondary education and to pursue B.Tech in Electrical and Computer Engineering. Focusing on Embedded AI, TinyML, and UI/UX.",
    accent: "border-indigo-500/30 hover:border-purple-500/50 hover:shadow-purple-500/10",
    city: "Thiruvananthapuram",
    country: "India",
  },
];

export default function Journey() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeStep, setActiveStep] = useState(0);
  const [hoveredLocation, setHoveredLocation] = useState<string | null>(null);

  // Scroll tracking within the Journey section
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Track progress and update active step
  useEffect(() => {
    const unsubscribe = scrollYProgress.on("change", (latest) => {
      if (latest < 0.25) {
        setActiveStep(0);
      } else if (latest >= 0.25 && latest < 0.55) {
        setActiveStep(1);
      } else if (latest >= 0.55 && latest < 0.8) {
        setActiveStep(2);
      } else {
        setActiveStep(3);
      }
    });
    return () => unsubscribe();
  }, [scrollYProgress]);

  // Coordinates mapping on an abstract canvas size 800x480
  const coords = {
    tvm: { x: 550, y: 410, name: "Thiruvananthapuram" },
    sharjah: { x: 235, y: 130, name: "Sharjah" },
    ajman: { x: 242, y: 120, name: "Ajman" },
  };

  // Detailed info cards mapping on hover
  const locationInfo: Record<string, { year: string; city: string; country: string; milestone: string }> = {
    tvm: {
      year: "2007 & 2023–Present",
      city: "Thiruvananthapuram, Kerala",
      country: "India",
      milestone: "Birthplace and current undergrad B.Tech (ECE) college location.",
    },
    sharjah: {
      year: "2008–2011",
      city: "Sharjah",
      country: "UAE",
      milestone: "First international relocation, started early schooling.",
    },
    ajman: {
      year: "2012–2022",
      city: "Ajman",
      country: "UAE",
      milestone: "Completed grade schooling and Class X at International Indian School.",
    },
  };

  // Curved Flight trails coordinates
  const path1 = "M 550 410 C 450 300, 330 200, 235 130";
  const path2 = "M 235 130 C 237 127, 239 123, 242 120";
  const path3 = "M 242 120 C 330 200, 450 300, 550 410";

  // Dynamic zoom focus translation vectors
  const getMapTransform = () => {
    if (activeStep === 0) return { scale: 1.1, x: -110, y: -60 }; // Focus India (Origins)
    if (activeStep === 1) return { scale: 1.6, x: 170, y: 110 }; // Focus Sharjah
    if (activeStep === 2) return { scale: 2.1, x: 210, y: 150 }; // Focus Ajman close
    return { scale: 1.1, x: -110, y: -60 }; // Focus India (Present college stage)
  };

  const transform = getMapTransform();

  return (
    <section id="journey" className="relative w-full">
      {/* Scroll timeline container (400vh for scroll distance tracking) */}
      <div ref={containerRef} className="relative h-[400vh] w-full">
        
        {/* Sticky viewport frame wrapper */}
        <div className="sticky top-0 left-0 h-screen w-full flex flex-col lg:flex-row overflow-hidden bg-[#050816] z-10">
          
          {/* Subtle scrolling grid background layer */}
          <div className="grid-bg absolute inset-0 opacity-[0.05] pointer-events-none" />

          {/* Left Panel: Geographic interactive visual map */}
          <div className="relative w-full lg:w-1/2 h-[50vh] lg:h-full flex flex-col items-center justify-center border-b lg:border-b-0 lg:border-r border-white/5 p-4 lg:p-10">
            
            {/* Map title header details */}
            <div className="absolute top-6 left-6 lg:top-10 lg:left-10 z-20">
              <h3 className="text-lg sm:text-xl font-bold text-white font-display uppercase tracking-widest text-glow">
                Journey Across Borders
              </h3>
              <p className="text-xs text-zinc-500 mt-1 max-w-xs sm:max-w-md">
                Tracing the places that shaped my academic and personal journey.
              </p>
            </div>

            {/* Ambient background blur glows */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[300px] w-[300px] rounded-full bg-cyan-500/5 blur-[90px] pointer-events-none" />

            {/* Map wrapper container card */}
            <div className="relative w-full max-w-[620px] aspect-[4/3] rounded-3xl border border-white/10 bg-black/40 backdrop-blur-md p-4 lg:p-6 overflow-hidden flex items-center justify-center">
              
              {/* Dynamic absolute information card on hover */}
              <div className="absolute bottom-4 left-4 right-4 sm:right-auto sm:left-4 sm:max-w-[280px] z-30">
                <AnimatePresence mode="wait">
                  {hoveredLocation && locationInfo[hoveredLocation] ? (
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.95 }}
                      transition={{ duration: 0.2 }}
                      className="p-4 rounded-xl border border-cyan-500/30 bg-[#050816]/90 backdrop-blur-md shadow-lg shadow-cyan-950/20"
                    >
                      <span className="text-[10px] font-mono font-bold tracking-wider text-cyan-300 block uppercase">
                        📍 {locationInfo[hoveredLocation].city}
                      </span>
                      <div className="flex items-baseline justify-between mt-1">
                        <h4 className="text-xs font-mono font-semibold text-zinc-500">
                          {locationInfo[hoveredLocation].country}
                        </h4>
                        <span className="text-[10px] font-mono text-purple-300 font-bold bg-purple-500/10 border border-purple-500/20 px-1.5 py-0.5 rounded">
                          {locationInfo[hoveredLocation].year}
                        </span>
                      </div>
                      <p className="text-xs text-zinc-300 leading-relaxed mt-2.5">
                        {locationInfo[hoveredLocation].milestone}
                      </p>
                    </motion.div>
                  ) : (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 0.6 }}
                      className="hidden sm:block text-[10px] font-mono text-zinc-500 uppercase tracking-widest"
                    >
                      Hover over coordinates to view details
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Animating Canvas Outline */}
              <motion.div
                animate={{
                  scale: transform.scale,
                  x: transform.x,
                  y: transform.y,
                }}
                transition={{ type: "spring", stiffness: 80, damping: 22 }}
                className="w-full h-full origin-center select-none"
              >
                <svg viewBox="0 0 800 480" className="w-full h-full text-zinc-800">
                  <defs>
                    <linearGradient id="pathGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#a855f7" stopOpacity="0.2" />
                      <stop offset="50%" stopColor="#c084fc" stopOpacity="0.8" />
                      <stop offset="100%" stopColor="#06b6d4" stopOpacity="0.8" />
                    </linearGradient>
                  </defs>

                  {/* Geographically accurate SVG representation map of India */}
                  <path
                    d="M 500,80 L 520,70 L 530,90 L 565,115 L 595,120 L 580,150 L 610,165 L 595,200 L 620,230 L 650,220 L 660,240 L 680,240 L 670,265 L 650,270 L 630,290 L 600,295 L 585,340 L 570,410 L 550,440 L 540,410 L 525,350 L 515,310 L 485,315 L 460,295 L 465,265 L 490,260 L 500,245 L 495,215 L 515,190 L 530,195 L 535,160 L 520,135 L 505,110 Z"
                    fill="rgba(6, 182, 212, 0.02)"
                    stroke="rgba(6, 182, 212, 0.15)"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  {/* Glowing text country labels */}
                  <text x="590" y="270" fill="rgba(6, 182, 212, 0.25)" className="text-[11px] font-bold font-mono tracking-widest">
                    INDIA
                  </text>

                  {/* Geographically accurate SVG representation map of UAE */}
                  <path
                    d="M 120,230 C 125,205 155,195 180,190 C 205,185 215,160 225,145 C 235,130 245,115 250,95 L 265,110 L 260,135 C 265,155 275,170 280,185 L 275,210 C 255,235 225,245 190,250 C 160,255 130,245 120,230 Z"
                    fill="rgba(168, 85, 247, 0.02)"
                    stroke="rgba(168, 85, 247, 0.15)"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <text x="145" y="225" fill="rgba(168, 85, 247, 0.25)" className="text-[9px] font-bold font-mono tracking-widest">
                    UNITED ARAB EMIRATES
                  </text>

                  {/* Connecting Flight Paths */}
                  {/* Path 1: India -> Sharjah */}
                  <path
                    id="flight-path-1"
                    d={path1}
                    fill="none"
                    stroke={activeStep >= 1 ? "url(#pathGradient)" : "rgba(255,255,255,0.03)"}
                    strokeWidth="2"
                    strokeDasharray={activeStep >= 1 ? "6, 6" : "none"}
                    className="flight-trail transition-colors duration-500"
                  />

                  {/* Path 2: Sharjah -> Ajman */}
                  <path
                    id="flight-path-2"
                    d={path2}
                    fill="none"
                    stroke={activeStep >= 2 ? "url(#pathGradient)" : "rgba(255,255,255,0.03)"}
                    strokeWidth="2.5"
                    strokeDasharray={activeStep >= 2 ? "3, 3" : "none"}
                    className="flight-trail transition-colors duration-500"
                  />

                  {/* Path 3: Ajman -> India */}
                  <path
                    id="flight-path-3"
                    d={path3}
                    fill="none"
                    stroke={activeStep >= 3 ? "url(#pathGradient)" : "rgba(255,255,255,0.03)"}
                    strokeWidth="2"
                    strokeDasharray={activeStep >= 3 ? "6, 6" : "none"}
                    className="flight-trail transition-colors duration-500"
                  />

                  {/* Bouncing glowing pulse node along path */}
                  {activeStep === 1 && (
                    <g>
                      <circle r="5" fill="#a855f7" className="shadow-glow">
                        <animateMotion dur="3.5s" repeatCount="indefinite">
                          <mpath href="#flight-path-1" />
                        </animateMotion>
                      </circle>
                    </g>
                  )}

                  {activeStep === 2 && (
                    <g>
                      <circle r="4" fill="#a855f7" className="shadow-glow">
                        <animateMotion dur="2.5s" repeatCount="indefinite">
                          <mpath href="#flight-path-2" />
                        </animateMotion>
                      </circle>
                    </g>
                  )}

                  {activeStep === 3 && (
                    <g>
                      <circle r="5" fill="#06b6d4" className="shadow-glow">
                        <animateMotion dur="3.5s" repeatCount="indefinite">
                          <mpath href="#flight-path-3" />
                        </animateMotion>
                      </circle>
                    </g>
                  )}

                  {/* Glowing Pins Group */}
                  {/* Pin 1: TVM */}
                  <g
                    transform={`translate(${coords.tvm.x}, ${coords.tvm.y})`}
                    className="cursor-pointer"
                    onMouseEnter={() => setHoveredLocation("tvm")}
                    onMouseLeave={() => setHoveredLocation(null)}
                  >
                    <circle
                      r="12"
                      fill="rgba(6, 182, 212, 0.15)"
                      className="animate-ping"
                      style={{ animationDuration: "3s" }}
                    />
                    <circle
                      r="5"
                      fill={activeStep === 0 || activeStep === 3 ? "#06b6d4" : "#4b5563"}
                      stroke="#050816"
                      strokeWidth="1.5"
                    />
                    <text y="-14" textAnchor="middle" fill="white" className="text-[10px] font-bold font-display">
                      TVM
                    </text>
                  </g>

                  {/* Pin 2: Sharjah */}
                  <g
                    transform={`translate(${coords.sharjah.x}, ${coords.sharjah.y})`}
                    className="cursor-pointer"
                    onMouseEnter={() => setHoveredLocation("sharjah")}
                    onMouseLeave={() => setHoveredLocation(null)}
                  >
                    <circle
                      r="12"
                      fill="rgba(168, 85, 247, 0.15)"
                      className="animate-ping"
                      style={{ animationDuration: "3s" }}
                    />
                    <circle
                      r="5"
                      fill={activeStep === 1 ? "#a855f7" : "#4b5563"}
                      stroke="#050816"
                      strokeWidth="1.5"
                    />
                    <text y="-14" textAnchor="middle" fill="white" className="text-[10px] font-bold font-display">
                      Sharjah
                    </text>
                  </g>

                  {/* Pin 3: Ajman */}
                  <g
                    transform={`translate(${coords.ajman.x}, ${coords.ajman.y})`}
                    className="cursor-pointer"
                    onMouseEnter={() => setHoveredLocation("ajman")}
                    onMouseLeave={() => setHoveredLocation(null)}
                  >
                    <circle
                      r="12"
                      fill="rgba(168, 85, 247, 0.15)"
                      className="animate-ping"
                      style={{ animationDuration: "3s" }}
                    />
                    <circle
                      r="5"
                      fill={activeStep === 2 ? "#a855f7" : "#4b5563"}
                      stroke="#050816"
                      strokeWidth="1.5"
                    />
                    <text x="14" y="3" textAnchor="start" fill="white" className="text-[10px] font-bold font-display">
                      Ajman
                    </text>
                  </g>
                </svg>
              </motion.div>
            </div>

          </div>

          {/* Right panel: Narrative timeline text cards */}
          <div className="w-full lg:w-1/2 h-[50vh] lg:h-full overflow-hidden flex flex-col justify-center px-6 lg:px-12 py-10 relative">
            
            {/* Ambient vignette gradient fade at top and bottom to make cards fade out at the edges */}
            <div className="absolute top-0 left-0 right-0 h-20 bg-gradient-to-b from-[#050816] to-transparent z-20 pointer-events-none" />
            <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-[#050816] to-transparent z-20 pointer-events-none" />

            <div className="max-w-md w-full mx-auto h-[400px] overflow-hidden relative flex items-center">
              <motion.div
                animate={{
                  y: -activeStep * 272 + 80,
                }}
                transition={{ type: "spring", stiffness: 100, damping: 20 }}
                className="w-full space-y-8 absolute top-0"
              >
                {JOURNEY_EVENTS.map((event, index) => {
                  const isActive = activeStep === index;
                  
                  return (
                    <motion.div
                      key={event.year}
                      animate={{
                        opacity: isActive ? 1 : 0.15,
                        scale: isActive ? 1.02 : 0.98,
                      }}
                      transition={{ duration: 0.3 }}
                      whileHover={{ y: -4, transition: { duration: 0.2 } }}
                      className={`p-6 rounded-2xl border transition-all duration-300 cursor-pointer h-[240px] flex flex-col justify-between ${
                        isActive
                          ? `bg-gradient-to-br ${
                              index === 0
                                ? "from-blue-950/20 to-zinc-950/20 border-blue-500/40 shadow-blue-500/5"
                                : index === 1
                                ? "from-purple-950/20 to-zinc-950/20 border-purple-500/40 shadow-purple-500/5"
                                : index === 2
                                ? "from-cyan-950/20 to-zinc-950/20 border-cyan-500/40 shadow-cyan-500/5"
                                : "from-blue-950/20 to-purple-950/20 border-indigo-500/40 shadow-purple-500/5"
                            } shadow-lg`
                          : "border-white/5 bg-transparent"
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <span className={`text-2xl font-extrabold font-display ${
                            isActive 
                              ? index === 0 
                                ? "text-blue-400" 
                                : index === 1 
                                ? "text-purple-400" 
                                : index === 2 
                                ? "text-cyan-400" 
                                : "bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent"
                              : "text-gray-500"
                          }`}>
                            {event.year}
                          </span>
                          <span className="text-xl">{event.icon}</span>
                        </div>

                        <h3 className="text-base font-bold text-white mb-1 font-display">
                          {event.title}
                        </h3>

                        <div className="text-[10px] text-zinc-400 mb-2 font-mono">
                          {event.location}
                        </div>
                      </div>

                      <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed overflow-y-auto no-scrollbar max-h-[110px]">
                        {event.content}
                      </p>
                    </motion.div>
                  );
                })}
              </motion.div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
