'use client';

import { motion } from 'framer-motion';
import { Quote, Sparkles } from 'lucide-react';

export default function Testimonials() {
  const reviews = [
    {
      quote: "EcoMind transformed our compliance processing flow. We mapped waste streams directly to ESG report fields in hours instead of weeks, all thanks to their Hybrid AI taxonomies.",
      author: "Sarah Jenkins",
      role: "VP of Sustainability",
      company: "Nexus Logistics",
      color: "border-accent/10 hover:border-accent/30"
    },
    {
      quote: "The visual intelligence scanner is remarkably robust. Even in high-demand periods, the system operates deterministically, providing precise, certifiable carbon offset telemetry.",
      author: "Dr. Marcus Chen",
      role: "Director of Circular Economy",
      company: "Vertex Manufacturing",
      color: "border-[#38bdf8]/10 hover:border-[#38bdf8]/30"
    },
    {
      quote: "Automated ISO 14001 compliance tracking has reduced our audit prep overhead by over 70%. Highly recommend the dashboard metrics suite.",
      author: "Helena Rostova",
      role: "Lead ESG Architect",
      company: "Apex Resources",
      color: "border-accent/10 hover:border-accent/30"
    }
  ];

  return (
    <section className="py-12 md:py-24 px-4 sm:px-6 relative overflow-hidden bg-[#050505]/40">
      {/* Background ambient highlights */}
      <div className="absolute top-[40%] right-[-10%] w-[500px] h-[300px] bg-accent/4 blur-[130px] rounded-full pointer-events-none" />
      <div className="absolute bottom-[10%] left-[-10%] w-[500px] h-[300px] bg-[#38bdf8]/3 blur-[130px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-white/10 bg-white/5 mb-6 backdrop-blur-md">
            <Quote className="w-3.5 h-3.5 text-accent animate-pulse" />
            <span className="text-xs font-bold tracking-widest text-zinc-300 uppercase font-mono">Feedback</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4 text-white">
            Trust from <span className="text-glow text-accent">Sustainability Leaders</span>
          </h2>
          <p className="text-zinc-400 max-w-xl mx-auto leading-relaxed text-sm md:text-base">
            See how international enterprise organizations leverage EcoMind to reach net-zero milestones.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {reviews.map((r, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              whileHover={{ y: -6 }}
              className={`glass-panel p-6 sm:p-8 rounded-2xl sm:rounded-[2rem] bg-white/3 border transition-all duration-300 relative flex flex-col justify-between group overflow-hidden ${r.color}`}
            >
              {/* Subtle accent hover overlay */}
              <div className="absolute inset-0 bg-gradient-to-b from-white/[0.01] to-transparent pointer-events-none" />

              <div>
                <Quote className="w-8 h-8 text-zinc-700/60 mb-6 shrink-0" />
                <p className="text-sm text-zinc-300 leading-relaxed italic mb-8 relative z-10">
                  "{r.quote}"
                </p>
              </div>

              <div className="border-t border-white/5 pt-6 flex items-center justify-between">
                <div>
                  <h4 className="text-sm font-bold text-white tracking-wide">{r.author}</h4>
                  <p className="text-[11px] text-zinc-500 font-semibold">{r.role}</p>
                </div>
                <span className="text-[10px] font-bold text-accent uppercase tracking-widest font-mono bg-accent/5 px-2.5 py-1 rounded border border-accent/10 group-hover:border-accent/25 transition-colors">
                  {r.company}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
