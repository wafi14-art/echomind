'use client';

import { motion } from 'framer-motion';
import { Eye, ShieldCheck, BrainCircuit, LineChart, Cpu, ArrowRight } from 'lucide-react';

export default function WorkflowTimeline() {
  const steps = [
    {
      icon: Eye,
      title: 'Gemini Vision Layer',
      desc: 'Ingests multi-modal image feeds from your cameras and sensors. Runs deep semantic parsing to identify objects, shapes, textures, and material characteristics with enterprise-grade reliability.',
      tag: '01. Ingestion',
      color: 'border-accent bg-accent/5 text-accent',
      accentText: 'text-accent',
      bgGlow: 'from-accent/10'
    },
    {
      icon: ShieldCheck,
      title: 'Hybrid Taxonomy Engine',
      desc: 'Maps detected objects to our deterministic environmental database. Replaces arbitrary AI probabilities with stable, rule-based classifications for compliance and audit trails.',
      tag: '02. Normalization',
      color: 'border-[#38bdf8] bg-[#38bdf8]/5 text-[#38bdf8]',
      accentText: 'text-[#38bdf8]',
      bgGlow: 'from-[#38bdf8]/10'
    },
    {
      icon: BrainCircuit,
      title: 'Sustainability Intelligence Layer',
      desc: 'Calculates precise environmental metrics: CO₂ offsets, recycling points, landfill diversion rates, and water conservation data. All backed by peer-reviewed LCA databases.',
      tag: '03. Calculation',
      color: 'border-accent bg-accent/5 text-accent',
      accentText: 'text-accent',
      bgGlow: 'from-accent/10'
    },
    {
      icon: LineChart,
      title: 'Enterprise Analytics Pipeline',
      desc: 'Syncs data across your facilities and formats records for ESG reporting. Auto-generates ISO 14001 compliance logs and integrates with your existing sustainability infrastructure.',
      tag: '04. Integration',
      color: 'border-[#38bdf8] bg-[#38bdf8]/5 text-[#38bdf8]',
      accentText: 'text-[#38bdf8]',
      bgGlow: 'from-[#38bdf8]/10'
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, type: "spring" as const, stiffness: 100, damping: 15 }
    }
  };

  return (
    <section className="py-16 md:py-32 px-4 sm:px-6 relative border-t border-white/5 bg-[#050505]/40">
      {/* Background radial highlight */}
      <div className="absolute top-[10%] left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-[#38bdf8]/3 blur-[160px] rounded-full pointer-events-none" />
      <div className="absolute bottom-1/4 left-1/3 w-[600px] h-[300px] bg-accent/2 blur-[140px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-24"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-white/10 bg-white/5 mb-8 backdrop-blur-md">
            <Cpu className="w-3.5 h-3.5 text-accent animate-pulse" />
            <span className="text-xs font-bold tracking-widest text-zinc-300 uppercase">Architecture Flow</span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6 text-white leading-tight">
            How <span className="text-glow text-accent">EcoMind AI</span> Works
          </h2>
          <p className="text-zinc-400 max-w-2xl mx-auto text-lg leading-relaxed font-light">
            A secure, multi-stage hybrid pipeline designed to bring deterministic accuracy and enterprise compliance to sustainability monitoring at scale.
          </p>
        </motion.div>

        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {steps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={idx}
                variants={itemVariants}
                whileHover={{ y: -8, transition: { duration: 0.3 } }}
                className="relative group h-full"
              >
                {/* Connecting line for desktop */}
                {idx < 3 && (
                  <div className="hidden lg:block absolute top-[52px] right-[-15px] w-8 h-[2px] bg-gradient-to-r from-white/10 to-transparent z-20 pointer-events-none group-hover:from-[#38bdf8]/30 group-hover:to-transparent transition-all duration-300" />
                )}

                <div className="glass-panel p-6 sm:p-8 rounded-2xl sm:rounded-[2rem] bg-white/5 border border-white/5 hover:border-white/10 transition-all duration-300 hover:bg-white/8 relative flex flex-col justify-between h-full overflow-hidden group">
                  {/* Gradient background on hover */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${step.bgGlow} to-transparent opacity-0 group-hover:opacity-50 transition-opacity duration-500`} />

                  {/* Premium border accent */}
                  <div className={`absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent ${step.color.split(' ')[2]} to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />

                  <div className="relative z-10">
                    {/* Icon with enhanced styling */}
                    <div className="flex items-center justify-between mb-8">
                      <div className={`w-14 h-14 rounded-2xl border-2 flex items-center justify-center transition-all duration-300 shadow-lg ${step.color} group-hover:scale-110`}>
                        <Icon className="w-6 h-6" />
                      </div>
                      <span className="text-[9px] font-mono font-bold tracking-widest text-zinc-600 uppercase bg-white/5 px-2 py-1 rounded-md group-hover:text-zinc-400 group-hover:bg-white/8 transition-all">{step.tag}</span>
                    </div>

                    {/* Content */}
                    <h3 className="text-xl font-bold text-white mb-3 tracking-tight group-hover:text-white/95 transition-colors">{step.title}</h3>
                    <p className="text-sm text-zinc-400 leading-relaxed mb-6 group-hover:text-zinc-300 transition-colors">{step.desc}</p>
                  </div>

                  {/* Learn More button */}
                  <div className={`flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider ${step.accentText} mt-auto opacity-0 group-hover:opacity-100 transition-opacity duration-300 relative z-10`}>
                    Discover more <ArrowRight className="w-3 h-3" />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-20 text-center"
        >
          <p className="text-zinc-500 text-sm mb-6">Want to understand our full technical architecture?</p>
          <a href="/get-started" className="inline-flex items-center gap-2 px-8 py-3 rounded-xl font-bold text-white border border-white/10 bg-white/5 hover:bg-white/10 hover:border-accent/30 transition-all duration-300">
            View Technical Docs <ArrowRight className="w-4 h-4" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
