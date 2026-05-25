'use client';

import { motion } from 'framer-motion';
import { ShieldCheck, BarChart3, Cpu, Activity } from 'lucide-react';

export default function MetricsStrip() {
  const metrics = [
    { label: 'Global Impact', value: '142M t', subtext: 'CO₂ Offset', icon: BarChart3, accent: 'text-accent', color: 'from-accent/20' },
    { label: 'Enterprise Customers', value: '12.8K', subtext: 'Active Facilities', icon: ShieldCheck, accent: 'text-[#38bdf8]', color: 'from-[#38bdf8]/20' },
    { label: 'Processing Speed', value: '< 85ms', subtext: 'Per Classification', icon: Cpu, accent: 'text-yellow-400', color: 'from-yellow-400/20' },
    { label: 'Real-Time Nodes', value: '1.2M+', subtext: 'Active Connections', icon: Activity, accent: 'text-emerald-400', color: 'from-emerald-400/20' }
  ];

  return (
    <section className="relative border-y border-white/5 bg-gradient-to-r from-[#0a0a0a]/60 via-[#0a0a0a]/40 to-[#0a0a0a]/60 backdrop-blur-xl py-12 overflow-hidden">
      {/* Subtle background glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[200px] bg-[#38bdf8]/5 blur-[100px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-6">
          {metrics.map((m, i) => {
            const Icon = m.icon;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
                className="group"
              >
                <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-br from-white/3 to-transparent border border-white/5 hover:border-white/10 transition-all duration-300 hover:bg-white/5 relative overflow-hidden h-full">
                  {/* Hover gradient background */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${m.color} to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none`} />

                  {/* Content */}
                  <div className="flex items-start gap-3 relative z-10">
                    <motion.div 
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      className={`w-11 h-11 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center flex-shrink-0 group-hover:border-${m.accent.split('-')[1]}/30 transition-all duration-300`}
                    >
                      <Icon className={`w-5 h-5 ${m.accent}`} />
                    </motion.div>
                    <div className="flex-1 min-w-0">
                      <p className="text-[9px] text-zinc-600 uppercase tracking-widest font-bold mb-1">{m.label}</p>
                      <p className="text-2xl lg:text-xl font-black text-white font-mono group-hover:scale-105 transition-transform duration-300 origin-left">{m.value}</p>
                      <p className="text-[10px] text-zinc-500 mt-0.5">{m.subtext}</p>
                    </div>
                  </div>

                  {/* Right accent bar */}
                  <motion.div
                    className={`absolute right-0 top-0 bottom-0 w-1 bg-gradient-to-b ${m.color} to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300`}
                  />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
