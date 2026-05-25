'use client';

import { motion } from 'framer-motion';
import { Activity, BarChart3, Droplet, Zap, TrendingUp, CheckCircle2, PieChart } from 'lucide-react';

export default function DashboardMockup() {
  return (
    <section id="scanner" className="relative py-16 md:py-32 px-4 sm:px-6 bg-[#050505]/40 border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#38bdf8]/20 bg-[#38bdf8]/5 mb-8 backdrop-blur-md">
            <BarChart3 className="w-3.5 h-3.5 text-[#38bdf8] animate-pulse" />
            <span className="text-xs font-bold tracking-widest text-[#38bdf8] uppercase">Enterprise Analytics Dashboard</span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6 text-white">
            Real-Time <span className="text-glow-blue text-[#38bdf8]">Impact Metrics</span>
          </h2>
          <p className="text-zinc-400 max-w-2xl mx-auto text-lg leading-relaxed">
            Watch your sustainability metrics update in real-time as EcoMind processes each scan, calculates impact, and syncs with your ESG infrastructure.
          </p>
        </motion.div>

        {/* Main Dashboard Card */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="max-w-6xl mx-auto glass-panel-premium p-1 rounded-2xl sm:rounded-3xl box-glow overflow-hidden border border-white/10 hover:border-[#38bdf8]/20 transition-all"
        >
          <div className="bg-[#0a0a0a] rounded-[28px] overflow-hidden border border-white/5">
            {/* Browser Header */}
            <div className="flex items-center justify-between px-4 sm:px-8 py-4 sm:py-5 border-b border-white/10 bg-gradient-to-r from-black/50 to-[#38bdf8]/5">
              <div className="flex gap-2.5">
                <motion.div className="w-3 h-3 rounded-full bg-red-500/80 hover:bg-red-500 transition-colors" />
                <motion.div className="w-3 h-3 rounded-full bg-yellow-500/80 hover:bg-yellow-500 transition-colors" />
                <motion.div className="w-3 h-3 rounded-full bg-emerald-500/80 hover:bg-emerald-500 transition-colors" />
              </div>
              <div className="text-xs font-mono text-zinc-400 tracking-widest uppercase">ecomind.enterprise/dashboard</div>
              <div className="w-12" />
            </div>
            
            {/* Dashboard Body */}
            <div className="p-4 sm:p-8 md:p-12 relative">
              {/* Animated top border accent */}
              <motion.div 
                className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#38bdf8] to-transparent"
                animate={{ opacity: [0.3, 0.6, 0.3] }}
                transition={{ duration: 3, repeat: Infinity }}
              />
              
              <div className="flex flex-col lg:flex-row gap-6 lg:gap-12">
                {/* Chart Area */}
                <div className="flex-1 glass-panel p-4 sm:p-8 rounded-2xl bg-white/5 border border-white/5 hover:border-[#38bdf8]/20 transition-all">
                  <div className="flex items-center justify-between mb-8">
                    <div>
                      <h3 className="font-bold text-white flex items-center gap-2 text-lg mb-1">
                        <Activity className="w-5 h-5 text-[#38bdf8]" />
                        Emissions Impact Trajectory
                      </h3>
                      <p className="text-xs text-zinc-500">24-hour rolling average</p>
                    </div>
                    <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#38bdf8]/10 border border-[#38bdf8]/20">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#38bdf8] animate-pulse" />
                      <span className="text-xs font-bold text-[#38bdf8]">Real-time</span>
                    </div>
                  </div>
                  
                  <div className="h-40 sm:h-56 flex items-end justify-between gap-2.5 relative">
                    {/* Grid lines */}
                    <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(56,189,248,0.05)_1px,transparent_1px)] bg-[size:100%_20%] pointer-events-none" />
                    
                    {[40, 70, 55, 90, 60, 100, 30, 80].map((height, i) => (
                      <motion.div 
                        key={i}
                        initial={{ height: 0, opacity: 0 }}
                        whileInView={{ height: `${height}%`, opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: i * 0.12, ease: "easeOut" }}
                        className="flex-1 relative group cursor-pointer"
                      >
                        <div className="w-full h-full bg-gradient-to-t from-[#38bdf8]/40 via-[#38bdf8]/60 to-[#38bdf8]/80 rounded-t-lg hover:from-[#38bdf8]/50 hover:via-[#38bdf8]/70 hover:to-[#38bdf8]/90 transition-all duration-300" />
                        <div className="absolute -top-6 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity text-xs font-bold text-[#38bdf8] bg-black/80 px-2 py-1 rounded whitespace-nowrap">
                          {height}%
                        </div>
                      </motion.div>
                    ))}
                  </div>
                  <p className="text-[10px] text-zinc-600 mt-4 text-center">CO₂ Offset Index (% of target)</p>
                </div>
                
                {/* Metrics Column */}
                <div className="w-full lg:w-96 flex flex-col gap-4">
                  {[
                    { title: "Carbon Offset", value: "-24%", icon: Zap, color: 'text-[#38bdf8]', bg: 'bg-[#38bdf8]/10', border: 'border-[#38bdf8]/20' },
                    { title: "Water Preserved", value: "8.2M L", icon: Droplet, color: 'text-accent', bg: 'bg-accent/10', border: 'border-accent/20' },
                    { title: "Energy Saved", value: "1,204 kW", icon: TrendingUp, color: 'text-yellow-400', bg: 'bg-yellow-400/10', border: 'border-yellow-400/20' },
                  ].map((stat, i) => (
                    <motion.div 
                      key={i}
                      initial={{ opacity: 0, x: 30 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: 0.3 + (i * 0.1), ease: "easeOut" }}
                      whileHover={{ y: -4, transition: { duration: 0.2 } }}
                      className="glass-panel p-4 sm:p-6 rounded-xl bg-white/5 border border-white/5 hover:border-white/10 transition-all group cursor-pointer"
                    >
                      <div className="flex items-start gap-4">
                        <div className={`w-12 h-12 rounded-lg ${stat.bg} border ${stat.border} flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300`}>
                          <stat.icon className={`w-6 h-6 ${stat.color}`} />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-xs text-zinc-500 uppercase font-bold tracking-wider mb-1">{stat.title}</p>
                          <p className={`text-3xl font-bold ${stat.color}`}>{stat.value}</p>
                        </div>
                      </div>
                    </motion.div>
                  ))}

                  {/* Status Footer */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.6 }}
                    className="glass-panel p-4 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center gap-2"
                  >
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                    <div>
                      <p className="text-xs font-bold text-emerald-400">All Systems Operational</p>
                      <p className="text-[10px] text-emerald-300/70">ISO 14001 compliance verified</p>
                    </div>
                  </motion.div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-12"
        >
          <p className="text-zinc-500 text-sm mb-6">Ready to see these metrics in your facility?</p>
          <a href="/get-started" className="inline-flex items-center gap-2 px-8 py-3 rounded-xl font-bold text-white bg-accent hover:bg-accent-dark transition-all box-glow hover:-translate-y-1">
            Start Free Trial <TrendingUp className="w-4 h-4" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
