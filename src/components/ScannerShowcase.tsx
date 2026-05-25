'use client';

import { motion } from 'framer-motion';
import { ScanLine, CheckCircle2, Shield, Brain, Sparkles, Database, Cpu, TrendingUp } from 'lucide-react';

export default function ScannerShowcase() {
  const springConfig = { type: "spring" as const, stiffness: 80, damping: 15 };

  return (
    <section className="py-16 md:py-32 px-4 sm:px-6 relative overflow-hidden border-t border-white/5 bg-[#050505]/40">
      {/* Enhanced Background glow */}
      <div className="absolute top-[20%] left-[5%] w-[700px] h-[400px] bg-accent/4 blur-[200px] rounded-full pointer-events-none" />
      <div className="absolute bottom-[10%] right-[5%] w-[650px] h-[380px] bg-[#38bdf8]/3 blur-[180px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center lg:text-left mb-20 max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={springConfig}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#38bdf8]/20 bg-[#38bdf8]/5 mb-6 backdrop-blur-md"
          >
            <Cpu className="w-3.5 h-3.5 text-[#38bdf8] animate-pulse" />
            <span className="text-xs font-bold tracking-widest text-[#38bdf8] uppercase">Visual Intelligence Engine</span>
          </motion.div>
          
          <motion.h2 
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ ...springConfig, delay: 0.05 }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6 text-white leading-[1.1]"
          >
            See EcoMind AI in <span className="text-glow text-accent">Real-Time Action</span>
          </motion.h2>
          
          <motion.p 
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ ...springConfig, delay: 0.1 }}
            className="text-zinc-400 text-lg leading-relaxed"
          >
            Watch our Hybrid AI pipeline parse images through Gemini Vision, cross-reference with deterministic taxonomy, and deliver enterprise-grade compliance data — all in milliseconds.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          {/* Left Side: Cinematic Live Scanning Simulator */}
          <div className="lg:col-span-5 relative group">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative aspect-[4/3] sm:aspect-square w-full rounded-2xl sm:rounded-[2.5rem] overflow-hidden border border-white/10 bg-[#070707] shadow-[0_0_60px_rgba(0,0,0,0.8)] group-hover:border-accent/20 transition-all duration-500"
            >
              {/* Simulated Image */}
              <div 
                className="absolute inset-0 bg-cover bg-center opacity-75 group-hover:opacity-85 transition-opacity duration-500"
                style={{ backgroundImage: `url('https://images.unsplash.com/photo-1523362628745-0c100150b504?q=80&w=600&auto=format&fit=crop')` }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />

              {/* Scanning Laser Line with glow */}
              <motion.div
                className="absolute left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-accent to-transparent z-20"
                animate={{ top: ['10%', '90%', '10%'] }}
                transition={{ duration: 3.5, repeat: Infinity, ease: "linear" }}
              />
              <motion.div
                className="absolute left-0 right-0 h-[12px] bg-gradient-to-r from-transparent via-accent to-transparent blur-[8px] opacity-60 z-19"
                animate={{ top: ['10%', '90%', '10%'] }}
                transition={{ duration: 3.5, repeat: Infinity, ease: "linear" }}
              />

              {/* Scanner Grid Overlay */}
              <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:40px_40px]" />

              {/* Live Status Overlays */}
              <div className="absolute top-6 left-6 z-20 flex flex-col gap-2.5">
                <motion.span 
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-black/75 border border-white/10 text-[10px] uppercase font-bold tracking-widest text-zinc-400 backdrop-blur-md"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
                  RAW CAMERA FEED
                </motion.span>
                <motion.span 
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 }}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#38bdf8]/10 border border-[#38bdf8]/30 text-[10px] uppercase font-bold tracking-widest text-[#38bdf8] backdrop-blur-md"
                >
                  <Brain className="w-3 h-3 text-[#38bdf8]" />
                  GEMINI VISION ACTIVE
                </motion.span>
              </div>

              {/* Detection Box Overlay with enhanced animation */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: [0.5, 0.85, 0.5], scale: [0.92, 1.02, 0.92] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="absolute top-[20%] left-[20%] w-[60%] h-[60%] border-2 border-accent rounded-3xl z-10 flex items-center justify-center bg-gradient-to-br from-accent/10 to-accent/5"
              >
                {/* Corner brackets */}
                <div className="absolute top-[-10px] left-[-10px] w-6 h-6 border-t-3 border-l-3 border-accent" />
                <div className="absolute top-[-10px] right-[-10px] w-6 h-6 border-t-3 border-r-3 border-accent" />
                <div className="absolute bottom-[-10px] left-[-10px] w-6 h-6 border-b-3 border-l-3 border-accent" />
                <div className="absolute bottom-[-10px] right-[-10px] w-6 h-6 border-b-3 border-r-3 border-accent" />
                
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                  className="absolute inset-0 rounded-3xl border border-accent opacity-20"
                />
                
                <span className="text-[11px] font-mono font-bold tracking-widest text-accent uppercase bg-black/80 px-3 py-1 rounded-lg border border-accent/30 backdrop-blur-md relative z-10">
                  DETECTED: PET PLASTIC
                </span>
              </motion.div>

              {/* Success Banner */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ ...springConfig, delay: 0.2 }}
                className="absolute bottom-6 left-6 right-6 z-20 flex items-center justify-between px-5 py-4 rounded-xl bg-gradient-to-r from-black/85 to-black/70 border border-white/10 backdrop-blur-lg"
              >
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-accent flex-shrink-0" />
                  <div>
                    <p className="text-[9px] text-zinc-500 uppercase tracking-wider font-bold">Classification Result</p>
                    <p className="text-sm font-bold text-white tracking-wide">PET Plastic Bottle</p>
                  </div>
                </div>
                <span className="text-[11px] font-bold text-accent font-mono">98% Confidence</span>
              </motion.div>
            </motion.div>
          </div>

          {/* Right Side: Structured Classification Details (Enterprise Output) */}
          <div className="lg:col-span-7 space-y-6">
            {/* Main Classification Card */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={springConfig}
              className="glass-panel-premium p-5 sm:p-8 rounded-2xl sm:rounded-[2.5rem] border border-white/10 bg-white/5 backdrop-blur-3xl relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-64 h-64 bg-[#38bdf8]/4 blur-[80px] rounded-full pointer-events-none" />

              <div className="flex items-start justify-between border-b border-white/5 pb-8 mb-8 relative z-10">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <Database className="w-4 h-4 text-[#38bdf8]" />
                    <p className="text-[10px] text-[#38bdf8] uppercase tracking-widest font-extrabold">Taxonomy Enrichment Layer</p>
                  </div>
                  <h3 className="text-2xl md:text-3xl font-bold text-white">
                    Polyethylene Terephthalate
                  </h3>
                  <p className="text-xs text-zinc-500 mt-2">PET Plastic • Material Group: Thermoplastic</p>
                </div>
                <div className="w-12 h-12 rounded-xl bg-accent/10 border border-accent/30 flex items-center justify-center flex-shrink-0">
                  <Shield className="w-6 h-6 text-accent" />
                </div>
              </div>

              {/* Metrics Grid */}
              <div className="grid grid-cols-2 gap-4 mb-8 relative z-10">
                <div className="p-4 sm:p-5 rounded-xl bg-white/5 border border-white/5 hover:border-accent/20 transition-all duration-300">
                  <p className="text-[10px] text-zinc-500 uppercase font-bold tracking-wider mb-2">Recyclability Index</p>
                  <p className="text-3xl font-extrabold text-accent">92%</p>
                  <div className="w-full h-2 bg-white/10 rounded-full mt-4 overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      whileInView={{ width: '92%' }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: 0.3 }}
                      className="h-full bg-gradient-to-r from-accent to-accent/70 rounded-full"
                    />
                  </div>
                </div>

                <div className="p-4 sm:p-5 rounded-xl bg-white/5 border border-white/5 hover:border-[#38bdf8]/20 transition-all duration-300">
                  <p className="text-[10px] text-zinc-500 uppercase font-bold tracking-wider mb-2">Environmental Severity</p>
                  <p className="text-3xl font-extrabold text-[#38bdf8]">18 / 100</p>
                  <div className="w-full h-2 bg-white/10 rounded-full mt-4 overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      whileInView={{ width: '18%' }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: 0.4 }}
                      className="h-full bg-gradient-to-r from-[#38bdf8] to-[#38bdf8]/70 rounded-full"
                    />
                  </div>
                </div>
              </div>

              {/* Directives */}
              <div className="space-y-4 relative z-10">
                <div className="p-4 rounded-xl border border-accent/20 bg-accent/8 hover:bg-accent/10 transition-colors">
                  <h4 className="text-xs font-bold text-accent uppercase tracking-wider mb-2 flex items-center gap-1.5">
                    <TrendingUp className="w-4 h-4" />
                    Recycling Directive
                  </h4>
                  <p className="text-xs text-zinc-300 leading-relaxed">
                    Rinse container and dispose in Plastic Recycling Stream [PET_RECYCLE]. Compatible with most municipal programs.
                  </p>
                </div>

                <div className="p-4 rounded-xl border border-[#38bdf8]/20 bg-[#38bdf8]/8 hover:bg-[#38bdf8]/10 transition-colors">
                  <h4 className="text-xs font-bold text-[#38bdf8] uppercase tracking-wider mb-2 flex items-center gap-1.5">
                    <Sparkles className="w-4 h-4" />
                    Sustainability Impact
                  </h4>
                  <p className="text-xs text-zinc-300 leading-relaxed">
                    CO₂ offset: +1.8 kg. Contributes +2.4 points to ESG benchmark. Energy saved in recycling: ~0.6 kWh.
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Features Row */}
            <div className="grid grid-cols-2 gap-4">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ ...springConfig, delay: 0.1 }}
                className="glass-panel p-5 rounded-xl border border-white/5 text-center hover:border-accent/20 transition-all"
              >
                <div className="text-xs text-zinc-500 uppercase font-bold tracking-wider mb-2">Processing Speed</div>
                <p className="text-2xl font-bold text-accent">48ms</p>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ ...springConfig, delay: 0.15 }}
                className="glass-panel p-5 rounded-xl border border-white/5 text-center hover:border-[#38bdf8]/20 transition-all"
              >
                <div className="text-xs text-zinc-500 uppercase font-bold tracking-wider mb-2">Accuracy Rate</div>
                <p className="text-2xl font-bold text-[#38bdf8]">98.7%</p>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
