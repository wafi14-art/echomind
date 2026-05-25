'use client';

import { motion } from 'framer-motion';
import { ShieldCheck, Award, Zap, HeartHandshake } from 'lucide-react';

export default function EnterpriseTrust() {
  const certifications = [
    { title: 'ISO 14001 Compliant', desc: 'Conforms to global environmental management standards.', icon: ShieldCheck },
    { title: 'GHG Protocol Aligned', desc: 'Direct mapping of emissions values to Scope 1, 2, and 3 classifications.', icon: Award },
    { title: 'ESG Audit Ready', desc: 'Instantly export raw telemetry logs formatted for corporate compliance audits.', icon: Zap },
    { title: 'Circular Economy Partner', desc: 'Directly supports waste reduction milestones and local recycling schemes.', icon: HeartHandshake }
  ];

  return (
    <section className="py-12 md:py-20 px-4 sm:px-6 relative border-t border-white/5 bg-[#050505]/20">
      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Compliance Certification Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-16">
          {certifications.map((c, i) => {
            const Icon = c.icon;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="glass-panel p-5 sm:p-6 rounded-2xl bg-white/[0.02] border border-white/5 flex items-start gap-4 hover:bg-white/5 transition-colors"
              >
                <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
                  <Icon className="w-4 h-4 text-accent" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-1">{c.title}</h4>
                  <p className="text-[11px] text-zinc-500 leading-relaxed">{c.desc}</p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Corporate Trust Badge Row */}
        <div className="flex flex-col items-center justify-center gap-6 border-t border-white/5 pt-12">
          <p className="text-[10px] text-zinc-500 uppercase tracking-[0.2em] font-extrabold text-center">
            Powering Sustainability at scale
          </p>
          <div className="flex flex-wrap items-center justify-center gap-12 md:gap-20 opacity-30 grayscale hover:opacity-40 transition-opacity duration-300">
            {/* Minimalist SVG abstract corporate logos */}
            <svg className="h-6 text-white" viewBox="0 0 120 24" fill="currentColor">
              <rect x="0" y="4" width="20" height="16" rx="2" />
              <text x="32" y="18" className="font-sans font-black tracking-widest text-sm uppercase">NEXUS</text>
            </svg>
            <svg className="h-6 text-white" viewBox="0 0 120 24" fill="currentColor">
              <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" fill="none" />
              <text x="32" y="18" className="font-sans font-black tracking-widest text-sm uppercase">CORE</text>
            </svg>
            <svg className="h-6 text-white" viewBox="0 0 120 24" fill="currentColor">
              <polygon points="12,2 22,22 2,22" stroke="currentColor" strokeWidth="2" fill="none" />
              <text x="32" y="18" className="font-sans font-black tracking-widest text-sm uppercase">APEX</text>
            </svg>
            <svg className="h-6 text-white" viewBox="0 0 120 24" fill="currentColor">
              <rect x="2" y="2" width="20" height="20" stroke="currentColor" strokeWidth="2" fill="none" transform="rotate(45 12 12)" />
              <text x="32" y="18" className="font-sans font-black tracking-widest text-sm uppercase">VERTEX</text>
            </svg>
          </div>
        </div>

      </div>
    </section>
  );
}
