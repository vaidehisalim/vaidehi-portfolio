"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Send, Mail, FileText, CheckCircle2 } from "lucide-react";
import { Github, Linkedin } from "./BrandIcons";
import confetti from "canvas-confetti";

export default function Contact() {
  const [formState, setFormState] = useState({ name: "", email: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSent, setIsSent] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.name || !formState.email || !formState.message) return;

    setIsSubmitting(true);
    
    // Simulate sending message
    await new Promise((resolve) => setTimeout(resolve, 1500));
    
    setIsSubmitting(false);
    setIsSent(true);
    setFormState({ name: "", email: "", message: "" });
    
    // Premium celebration feedback
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
      colors: ["#3b82f6", "#a855f7", "#06b6d4"],
    });

    // Reset success message after 5 seconds
    setTimeout(() => setIsSent(false), 5000);
  };

  return (
    <section id="contact" className="relative w-full py-24 bg-[#050816] overflow-hidden">
      {/* Background radial glows */}
      <div className="absolute bottom-[-10%] right-[-10%] h-[350px] w-[350px] rounded-full bg-blue-500/5 blur-[120px] pointer-events-none" />
      <div className="absolute top-[10%] left-[-10%] h-[350px] w-[350px] rounded-full bg-purple-500/5 blur-[120px] pointer-events-none" />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Split layout: Left Info & Links, Right Contact Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Left Panel: Contact info (5 columns) */}
          <div className="lg:col-span-5 flex flex-col space-y-8">
            <div className="flex flex-col">
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                className="text-xs font-semibold uppercase tracking-widest text-cyan-400 font-display"
              >
                08 / Let's Connect
              </motion.div>
              <h2 className="mt-2 text-4xl sm:text-5xl font-extrabold text-white font-display leading-tight">
                Let's Build Something Amazing.
              </h2>
            </div>
            
            <p className="text-zinc-400 text-sm sm:text-base leading-relaxed">
              I am always open to discussing new opportunities, internship offers, collaborative research, 
              or hardware prototyping ideas. Feel free to reach out via email or any of my social profiles.
            </p>

            {/* Direct communication buttons */}
            <div className="flex flex-col space-y-4 pt-4">
              {/* Email */}
              <a
                href="mailto:vaidehisalim@gmail.com"
                className="flex items-center space-x-4 p-4 rounded-2xl border border-white/5 bg-white/5 hover:bg-white/10 hover:border-cyan-500/30 transition-all group"
              >
                <div className="p-2.5 rounded-xl bg-[#0a0f24] text-cyan-400 border border-white/5 group-hover:scale-110 transition-transform">
                  <Mail size={18} />
                </div>
                <div>
                  <div className="text-[10px] uppercase font-mono text-zinc-500">Email Address</div>
                  <div className="text-sm font-semibold text-white group-hover:text-cyan-300 transition-colors">
                    vaidehisalim@gmail.com
                  </div>
                </div>
              </a>

              {/* LinkedIn */}
              <a
                href="https://www.linkedin.com/in/vaidehi-salim-046096371/"
                target="_blank"
                rel="noreferrer"
                className="flex items-center space-x-4 p-4 rounded-2xl border border-white/5 bg-white/5 hover:bg-white/10 hover:border-purple-500/30 transition-all group"
              >
                <div className="p-2.5 rounded-xl bg-[#0a0f24] text-purple-400 border border-white/5 group-hover:scale-110 transition-transform">
                  <Linkedin size={18} />
                </div>
                <div>
                  <div className="text-[10px] uppercase font-mono text-zinc-500">LinkedIn Connect</div>
                  <div className="text-sm font-semibold text-white group-hover:text-purple-300 transition-colors">
                    linkedin.com/in/vaidehi-salim-046096371
                  </div>
                </div>
              </a>

              {/* GitHub */}
              <a
                href="https://github.com/vaidehisalim"
                target="_blank"
                rel="noreferrer"
                className="flex items-center space-x-4 p-4 rounded-2xl border border-white/5 bg-white/5 hover:bg-white/10 hover:border-blue-500/30 transition-all group"
              >
                <div className="p-2.5 rounded-xl bg-[#0a0f24] text-blue-400 border border-white/5 group-hover:scale-110 transition-transform">
                  <Github size={18} />
                </div>
                <div>
                  <div className="text-[10px] uppercase font-mono text-zinc-500">GitHub Profile</div>
                  <div className="text-sm font-semibold text-white group-hover:text-blue-300 transition-colors">
                    github.com/vaidehisalim
                  </div>
                </div>
              </a>

              {/* Resume download */}
              <a
                href="/resume.pdf"
                download
                className="flex items-center space-x-4 p-4 rounded-2xl border border-cyan-500/20 bg-cyan-500/5 hover:bg-cyan-500/10 transition-all group"
              >
                <div className="p-2.5 rounded-xl bg-cyan-500/10 text-cyan-300 border border-cyan-500/20 group-hover:scale-110 transition-transform">
                  <FileText size={18} />
                </div>
                <div>
                  <div className="text-[10px] uppercase font-mono text-zinc-500 font-semibold text-cyan-300">Resume Doc</div>
                  <div className="text-sm font-semibold text-white">
                    Download PDF Resume
                  </div>
                </div>
              </a>
            </div>
          </div>

          {/* Right Panel: Glassmorphic Contact Form (7 columns) */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              className="p-8 rounded-3xl border border-white/5 bg-white/5 backdrop-blur-md relative overflow-hidden"
            >
              {/* Form top border glowing accent */}
              <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-blue-500 via-purple-500 to-cyan-400" />

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-xs font-mono uppercase text-zinc-400 mb-2 font-semibold">
                    Your Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    required
                    value={formState.name}
                    onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                    placeholder="Vaidehi Salim"
                    className="w-full rounded-xl border border-white/10 bg-[#050816]/50 px-4 py-3 text-sm text-white placeholder-zinc-600 focus:border-cyan-400 focus:outline-none focus:ring-1 focus:ring-cyan-400 transition-all"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-xs font-mono uppercase text-zinc-400 mb-2 font-semibold">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    required
                    value={formState.email}
                    onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                    placeholder="vaidehisalim@gmail.com"
                    className="w-full rounded-xl border border-white/10 bg-[#050816]/50 px-4 py-3 text-sm text-white placeholder-zinc-600 focus:border-cyan-400 focus:outline-none focus:ring-1 focus:ring-cyan-400 transition-all"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-xs font-mono uppercase text-zinc-400 mb-2 font-semibold">
                    Message
                  </label>
                  <textarea
                    id="message"
                    required
                    rows={4}
                    value={formState.message}
                    onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                    placeholder="Hi Vaidehi, I'd love to chat about a TinyML project we are starting..."
                    className="w-full rounded-xl border border-white/10 bg-[#050816]/50 px-4 py-3 text-sm text-white placeholder-zinc-600 focus:border-cyan-400 focus:outline-none focus:ring-1 focus:ring-cyan-400 transition-all resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting || isSent}
                  className="w-full relative flex items-center justify-center space-x-2 rounded-xl bg-gradient-to-r from-blue-500 via-purple-600 to-cyan-500 py-3 text-sm font-semibold text-white shadow-lg transition-transform hover:scale-[1.01] active:scale-[0.99] disabled:scale-100 disabled:opacity-75 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <span>Sending Message...</span>
                  ) : isSent ? (
                    <div className="flex items-center space-x-2">
                      <CheckCircle2 size={16} className="text-green-300 animate-bounce" />
                      <span>Message Sent successfully!</span>
                    </div>
                  ) : (
                    <>
                      <span>Send Message</span>
                      <Send size={14} />
                    </>
                  )}
                </button>
              </form>
            </motion.div>
          </div>

        </div>

      </div>
    </section>
  );
}
