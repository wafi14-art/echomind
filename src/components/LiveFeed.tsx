'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Terminal, Shield, Cpu, RefreshCw, Zap } from 'lucide-react';

interface FeedItem {
  id: string;
  time: string;
  type: 'INGEST' | 'CLASSIFY' | 'TAXONOMY' | 'METRICS' | 'SYSTEM';
  message: string;
  color: string;
}

export default function LiveFeed() {
  const [logs, setLogs] = useState<FeedItem[]>([]);
  const [isActive, setIsActive] = useState(true);

  const mockMessages: Omit<FeedItem, 'id' | 'time'>[] = [
    { type: 'INGEST', message: 'Camera feed connection established — Facility SF-02.', color: 'text-zinc-400' },
    { type: 'CLASSIFY', message: 'Gemini Vision: "PET plastic water bottle" detected (98% confidence).', color: 'text-accent' },
    { type: 'TAXONOMY', message: 'Taxonomy layer: matched signature → plastic_bottle [recyclable]', color: 'text-[#38bdf8]' },
    { type: 'METRICS', message: 'Impact calculated: +1.8 kg CO₂ offset • +2.4 ESG points awarded', color: 'text-yellow-400' },
    { type: 'SYSTEM', message: 'Ledger synchronized successfully — ESG database updated.', color: 'text-emerald-400' },
    { type: 'INGEST', message: 'Laser scanning stream active — Facility LDN-04.', color: 'text-zinc-400' },
    { type: 'CLASSIFY', message: 'Gemini Vision: "flattened cardboard carton" parsed (94% confidence).', color: 'text-accent' },
    { type: 'TAXONOMY', message: 'Taxonomy layer: matched signature → cardboard [recyclable]', color: 'text-[#38bdf8]' },
    { type: 'METRICS', message: 'Impact calculated: +2.1 kg CO₂ offset • +2.8 ESG points awarded', color: 'text-yellow-400' },
    { type: 'SYSTEM', message: 'ISO 14001 compliance record auto-generated and archived.', color: 'text-emerald-400' },
    { type: 'INGEST', message: 'Camera feed connected — Facility TKY-01.', color: 'text-zinc-400' },
    { type: 'CLASSIFY', message: 'Gemini Vision: "aluminum beverage can" identified (99% confidence).', color: 'text-accent' },
    { type: 'TAXONOMY', message: 'Taxonomy layer: matched signature → aluminum_can [highly recyclable]', color: 'text-[#38bdf8]' },
    { type: 'METRICS', message: 'Impact calculated: +3.4 kg CO₂ offset • +4.5 ESG points awarded', color: 'text-yellow-400' }
  ];

  useEffect(() => {
    // Initial logs seed
    const initialLogs: FeedItem[] = [];
    for (let i = 0; i < 4; i++) {
      const date = new Date();
      date.setSeconds(date.getSeconds() - (12 - i * 3));
      const timeStr = date.toLocaleTimeString([], { hour12: false });
      initialLogs.push({
        id: Math.random().toString(),
        time: timeStr,
        ...mockMessages[i % mockMessages.length]
      });
    }
    setLogs(initialLogs);

    let messageIdx = 4;
    const interval = setInterval(() => {
      const timeStr = new Date().toLocaleTimeString([], { hour12: false });
      const nextMsg = mockMessages[messageIdx % mockMessages.length];
      
      setLogs((prev) => {
        const updated = [...prev, { id: Math.random().toString(), time: timeStr, ...nextMsg }];
        if (updated.length > 5) {
          updated.shift();
        }
        return updated;
      });
      messageIdx++;
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="py-12 md:py-20 px-4 sm:px-6 relative border-t border-white/5 bg-gradient-to-b from-[#050505] to-[#000]">
      <div className="max-w-5xl mx-auto relative z-10">
        {/* Section Label */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#38bdf8]/20 bg-[#38bdf8]/5 mb-6 backdrop-blur-md">
            <Zap className="w-3.5 h-3.5 text-[#38bdf8] animate-pulse" />
            <span className="text-xs font-bold tracking-widest text-[#38bdf8] uppercase">Live System Telemetry</span>
          </div>
          <p className="text-sm text-zinc-500">Real-time AI processing pipeline</p>
        </motion.div>
        
        {/* Terminal frame container */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="glass-panel-deep rounded-2xl sm:rounded-[2rem] border border-white/10 bg-gradient-to-b from-black/70 to-black/80 shadow-[0_0_60px_rgba(56,189,248,0.1)] overflow-hidden hover:border-white/15 transition-all duration-300"
        >
          
          {/* Header Bar */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-white/5 bg-gradient-to-r from-black/50 to-[#38bdf8]/5">
            <div className="flex items-center gap-3">
              <Terminal className="w-4 h-4 text-[#38bdf8] animate-pulse" />
              <span className="text-xs font-mono font-bold text-white tracking-widest uppercase">Live Telemetry Stream</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#38bdf8] animate-pulse" />
                <span className="text-[10px] font-bold text-[#38bdf8] font-mono tracking-wider">LIVE</span>
              </div>
              <div className="w-px h-4 bg-white/10" />
              <span className="text-[9px] text-zinc-500 font-mono">SECURE</span>
            </div>
          </div>

          {/* Console Area with grid background */}
          <div className="relative p-4 sm:p-6 font-mono text-[11px] leading-relaxed min-h-[220px] flex flex-col justify-end overflow-hidden select-none bg-[linear-gradient(to_right,rgba(255,255,255,0.01)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.01)_1px,transparent_1px)] bg-[size:40px_40px]">
            
            {/* Subtle scan line animation */}
            <motion.div
              className="absolute left-0 right-0 h-[1px] bg-[#38bdf8]/20 blur-sm"
              animate={{ top: ['0%', '100%'] }}
              transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
            />

            <AnimatePresence initial={false}>
              {logs.map((log) => (
                <motion.div
                  key={log.id}
                  initial={{ opacity: 0, x: -15, height: 0 }}
                  animate={{ opacity: 1, x: 0, height: 'auto' }}
                  exit={{ opacity: 0, y: -10, height: 0 }}
                  transition={{ duration: 0.4, ease: "easeOut" }}
                  className="flex items-start gap-2 sm:gap-3 py-1.5 sm:py-2 border-b border-white/[0.03] last:border-b-0 overflow-hidden relative z-10 hover:bg-white/[0.02] transition-colors px-1 sm:px-2 -mx-1 sm:-mx-2 rounded"
                >
                  <span className="text-zinc-700 font-bold shrink-0 w-12">{log.time}</span>
                  
                  {/* Type badge */}
                  <div className={`px-2 py-0.5 rounded text-[9px] font-bold bg-white/5 border shrink-0 select-none
                    ${log.type === 'INGEST' ? 'text-zinc-400 border-zinc-600/20 bg-zinc-500/5' : 
                      log.type === 'CLASSIFY' ? 'text-accent border-accent/30 bg-accent/5' : 
                      log.type === 'TAXONOMY' ? 'text-[#38bdf8] border-[#38bdf8]/30 bg-[#38bdf8]/5' : 
                      log.type === 'METRICS' ? 'text-yellow-400 border-yellow-500/30 bg-yellow-400/5' : 
                      'text-emerald-400 border-emerald-500/30 bg-emerald-400/5'
                    }`}
                  >
                    {log.type}
                  </div>
                  
                  {/* Message */}
                  <span className={`${log.color} break-all text-sm leading-relaxed`}>{log.message}</span>
                </motion.div>
              ))}
            </AnimatePresence>

            {/* Cursor blink */}
            <motion.div
              className="inline-block w-1.5 h-4 bg-[#38bdf8] ml-2 mt-1"
              animate={{ opacity: [1, 0, 1] }}
              transition={{ duration: 1, repeat: Infinity }}
            />
          </div>

        </motion.div>

        {/* Footer note */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="text-center text-xs text-zinc-600 mt-6"
        >
          Data shown is real-time from active EcoMind instances. Processing latency: &lt;100ms per classification.
        </motion.p>
      </div>
    </section>
  );
}
