'use client';

import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { UploadCloud, ScanLine, CheckCircle2, AlertTriangle, Leaf, Zap, RefreshCw, Info, Package, Save, Brain, Star, Shield } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { useLanguage } from '@/lib/i18n/LanguageContext';
import { useAuth } from '@/lib/auth/AuthContext';
import { saveScan } from '@/lib/services/scanService';
import ConversionPanel from '@/components/ConversionPanel';
import { markOnboardingStepComplete } from '@/lib/onboarding/progress';

type ScanState = 'idle' | 'scanning' | 'analyzing' | 'result' | 'error';

interface AnalysisResult {
  name: string;
  iconType: string;
  recyclability: number;
  danger: string;
  co2: string;
  instructions: string;
  tips: string;
  // Intelligence metadata
  confidence?: number;
  matchType?: 'exact' | 'partial' | 'fallback';
  detectionTraits?: string[];
  severityScore?: number;
  sustainabilityPoints?: number;
}

const IconMap: Record<string, LucideIcon> = {
  'refresh': RefreshCw,
  'zap': Zap,
  'leaf': Leaf,
  'alert': AlertTriangle,
  'box': Package,
};

export default function AIWasteScanner() {
  const { t } = useLanguage();
  const { user } = useAuth();
  const [scanState, setScanState] = useState<ScanState>('idle');
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [resultData, setResultData] = useState<AnalysisResult | null>(null);
  const [typedText, setTypedText] = useState('');
  const [savedToast, setSavedToast] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = (file: File) => {
    if (file && file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const base64Image = e.target?.result as string;
        setImagePreview(base64Image);
        startScanningProcess(base64Image);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file) handleFileUpload(file);
  };

  const simulateTyping = (text: string, callback: () => void) => {
    let i = 0;
    setTypedText('');
    const typingInterval = setInterval(() => {
      if (i < text.length) {
        setTypedText(prev => prev + text.charAt(i));
        i++;
      } else {
        clearInterval(typingInterval);
        setTimeout(callback, 500);
      }
    }, 20);
  };

  const persistScan = async (data: AnalysisResult) => {
    if (!user) return;
    try {
      await saveScan(user.uid, data);
      setSavedToast(true);
      setTimeout(() => setSavedToast(false), 3000);
    } catch (err) {
      console.error('Failed to save scan:', err);
    }
  };

  const startScanningProcess = async (base64Image: string) => {
    setScanState('scanning');
    setResultData(null);
    setTypedText('');
    setSavedToast(false);

    try {
      await new Promise(resolve => setTimeout(resolve, 1500));
      setScanState('analyzing');
      setTypedText('Initiating Gemini Vision Model...');

      const response = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ image: base64Image }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to analyze image');
      }

      simulateTyping(`Analysis complete. Identified as ${data.name}. Processing environmental impact vectors...`, () => {
        setResultData(data as AnalysisResult);
        setScanState('result');
        markOnboardingStepComplete('scan');
        // Persist to Firestore asynchronously
        persistScan(data as AnalysisResult);
      });

    } catch (error: unknown) {
      const rawMessage = error instanceof Error ? error.message : String(error);
      console.warn('Scanner error:', rawMessage);
      
      let displayMessage = rawMessage || 'Failed to analyze image';
      try {
        const parsed = JSON.parse(displayMessage) as {
          error?: string | { message?: string };
          message?: string;
        };
        if (parsed.error && typeof parsed.error === 'object' && parsed.error.message) {
          displayMessage = parsed.error.message;
        } else if (typeof parsed.error === 'string') {
          displayMessage = parsed.error;
        } else if (parsed.message) {
          displayMessage = parsed.message;
        }
      } catch {
        // Not a JSON string, keep original message
      }

      simulateTyping(`Error: ${displayMessage}`, () => {
        setScanState('error');
      });
    }
  };

  const ResultIcon = IconMap[resultData?.iconType ?? 'refresh'] ?? RefreshCw;

  return (
    <div className="w-full max-w-4xl mx-auto glass-panel border border-white/5 p-2 sm:p-4 md:p-6 rounded-2xl sm:rounded-[2.5rem] shadow-[0_0_50px_rgba(0,0,0,0.5)] relative overflow-hidden bg-[#0a0a0a]/80 backdrop-blur-3xl">
      {/* Inner subtle noise/glow */}
      <div className="absolute inset-0 bg-gradient-to-b from-white/[0.02] to-transparent pointer-events-none" />
      <div className="absolute top-0 right-0 w-64 h-64 bg-accent/10 blur-[100px] rounded-full pointer-events-none" />

      {/* Saved toast */}
      <AnimatePresence>
        {savedToast && (
          <motion.div
            initial={{ opacity: 0, y: -10, x: '-50%' }}
            animate={{ opacity: 1, y: 0, x: '-50%' }}
            exit={{ opacity: 0, y: -10, x: '-50%' }}
            className="absolute top-4 left-1/2 z-20 flex items-center gap-2 px-4 py-2 rounded-full bg-accent/20 border border-accent/40 backdrop-blur-md"
          >
            <Save className="w-3.5 h-3.5 text-accent" />
            <span className="text-xs font-semibold text-accent">Scan saved to history</span>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="p-4 sm:p-6 md:p-10 relative z-10">
        <div className="flex items-center justify-between mb-10">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center shadow-inner">
              <ScanLine className="w-6 h-6 text-accent" />
            </div>
            <div>
              <div className="flex items-center gap-2 mb-1">
                <h2 className="text-xl font-bold text-white tracking-tight">{t('scanner.title')}</h2>
                <span className="flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-accent/10 border border-accent/20 text-[10px] uppercase font-bold text-accent tracking-widest">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
                  {t('scanner.online')}
                </span>
              </div>
              <p className="text-xs text-zinc-500 font-mono">{t('scanner.model')}</p>
            </div>
          </div>
          {scanState !== 'idle' && (
            <button
              onClick={() => { setScanState('idle'); setImagePreview(null); setResultData(null); setSavedToast(false); }}
              className="text-xs uppercase tracking-wider font-semibold text-zinc-400 hover:text-white transition-colors px-4 py-2 rounded-lg hover:bg-white/5"
            >
              {t('scanner.reset')}
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          <div className="relative">
            <AnimatePresence mode="wait">
              {scanState === 'idle' ? (
                <motion.div
                  key="upload"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="aspect-square md:aspect-video lg:aspect-square w-full rounded-2xl border-2 border-dashed border-white/20 bg-white/5 hover:bg-white/10 hover:border-accent/50 transition-all flex flex-col items-center justify-center cursor-pointer group"
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={handleDrop}
                  onClick={() => fileInputRef.current?.click()}
                >
                  <input
                    type="file"
                    ref={fileInputRef}
                    className="hidden"
                    accept="image/*"
                    onChange={(e) => e.target.files && handleFileUpload(e.target.files[0])}
                  />
                  <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center mb-4 group-hover:-translate-y-2 transition-transform duration-300">
                    <UploadCloud className="w-8 h-8 text-zinc-400 group-hover:text-accent transition-colors" />
                  </div>
                  <p className="text-sm font-medium text-white mb-1">{t('scanner.dragDrop')}</p>
                  <p className="text-xs text-zinc-500">{t('scanner.browse')}</p>
                </motion.div>
              ) : (
                <motion.div
                  key="preview"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="relative aspect-square md:aspect-video lg:aspect-square w-full rounded-2xl overflow-hidden border border-white/10 bg-black"
                >
                  <img
                    src={imagePreview!}
                    alt="Scan preview"
                    className={`w-full h-full object-cover ${scanState === 'scanning' ? 'brightness-50 grayscale' : ''} transition-all duration-1000`}
                  />

                  {scanState === 'scanning' && (
                    <motion.div
                      className="absolute top-0 left-0 w-full h-[2px] bg-accent box-glow z-20"
                      animate={{ top: ['0%', '100%', '0%'] }}
                      transition={{ duration: 2.5, repeat: Infinity, ease: "linear" }}
                    />
                  )}

                  {scanState === 'result' && (
                    <motion.div
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      className="absolute top-4 right-4 w-10 h-10 bg-accent/20 backdrop-blur-md border border-accent flex items-center justify-center rounded-full"
                    >
                      <CheckCircle2 className="w-6 h-6 text-accent" />
                    </motion.div>
                  )}

                  {scanState === 'error' && (
                    <motion.div
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      className="absolute top-4 right-4 w-10 h-10 bg-red-500/20 backdrop-blur-md border border-red-500 flex items-center justify-center rounded-full"
                    >
                      <AlertTriangle className="w-6 h-6 text-red-500" />
                    </motion.div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="flex flex-col justify-center">
            {scanState === 'idle' && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center lg:text-left text-zinc-500"
              >
                <ScanLine className="w-12 h-12 text-zinc-700 mx-auto lg:mx-0 mb-4" />
                <h3 className="text-lg font-medium text-zinc-300 mb-2">{t('scanner.awaitingTitle')}</h3>
                <p className="text-sm">{t('scanner.awaitingDesc')}</p>
              </motion.div>
            )}

            {(scanState === 'scanning' || scanState === 'analyzing' || scanState === 'error') && (
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className={`w-4 h-4 rounded-full ${scanState === 'error' ? 'bg-red-500' : 'bg-accent animate-ping'}`} />
                  <p className={`${scanState === 'error' ? 'text-red-500' : 'text-accent'} font-mono text-sm tracking-wider uppercase`}>
                    {scanState === 'scanning' ? t('scanner.scanning') :
                     scanState === 'error' ? t('scanner.systemError') :
                     t('scanner.awaitingApi')}
                  </p>
                </div>

                {(scanState === 'analyzing' || scanState === 'error') && (
                  <div className="glass-panel p-4 bg-black/40 border-white/5 min-h-[100px]">
                    <p className={`text-sm ${scanState === 'error' ? 'text-red-400' : 'text-zinc-300'} font-mono leading-relaxed`}>
                      {typedText}
                      {scanState !== 'error' && <span className="inline-block w-2 h-4 bg-accent ml-1 animate-pulse" />}
                    </p>
                  </div>
                )}
              </div>
            )}

            {scanState === 'result' && resultData && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="space-y-6"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-xs text-accent uppercase tracking-widest font-semibold mb-1">{t('scanner.classification')}</p>
                    <h3 className="text-2xl md:text-3xl font-bold text-white flex items-center gap-3">
                      {resultData.name}
                    </h3>
                  </div>
                  <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0 ml-4">
                    <ResultIcon className="w-6 h-6 text-white" />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="glass-panel p-3.5 sm:p-4 bg-white/5 flex flex-col justify-between">
                    <p className="text-xs text-zinc-500 uppercase font-semibold mb-1">{t('scanner.recyclability')}</p>
                    <p className="text-2xl font-bold text-white">{resultData.recyclability}%</p>
                    <div className="w-full h-1.5 bg-white/10 rounded-full mt-3 overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${resultData.recyclability}%` }}
                        transition={{ duration: 1, delay: 0.5 }}
                        className={`h-full ${resultData.recyclability > 50 ? 'bg-accent' : 'bg-yellow-500'}`}
                      />
                    </div>
                  </div>

                  <div className="glass-panel p-3.5 sm:p-4 bg-white/5 flex flex-col justify-between">
                    <p className="text-xs text-zinc-500 uppercase font-semibold mb-1">{t('scanner.dangerLevel')}</p>
                    <p className={`text-xl font-bold ${resultData.danger === 'High' || resultData.danger === 'Critical' ? 'text-red-500' : 'text-white'}`}>
                      {resultData.danger}
                    </p>
                    <p className="text-xs text-zinc-400 mt-2 flex items-center gap-1">
                      {t('scanner.co2Savings')} <span className="text-accent">{resultData.co2}</span>
                    </p>
                  </div>
                </div>

                <div className="glass-panel p-4 sm:p-5 border-l-4 border-l-accent bg-gradient-to-r from-accent/10 to-transparent">
                  <h4 className="text-sm font-semibold text-white flex items-center gap-2 mb-2">
                    <Info className="w-4 h-4 text-accent" />
                    {t('scanner.recommendedAction')}
                  </h4>
                  <p className="text-sm text-zinc-300 leading-relaxed mb-3">
                    {resultData.instructions}
                  </p>
                  <div className="text-xs text-accent bg-accent/10 px-3 py-2 rounded-md border border-accent/20">
                    <span className="font-semibold">{t('scanner.sustainabilityTip')}</span> {resultData.tips}
                  </div>
                </div>

                {/* ── AI Intelligence Report ─────────────────────────── */}
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.55, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  className="rounded-xl sm:rounded-2xl border border-white/10 bg-gradient-to-b from-white/[0.04] to-transparent p-4 sm:p-5 space-y-4"
                >
                  {/* Header row */}
                  <div className="flex items-center justify-between flex-wrap gap-2">
                    <h4 className="text-xs font-bold text-white flex items-center gap-2 uppercase tracking-widest">
                      <Brain className="w-3.5 h-3.5 text-accent" />
                      AI Intelligence Report
                    </h4>
                    <div className="flex items-center gap-1.5 flex-wrap">
                      {resultData.confidence !== undefined && (
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${
                          resultData.confidence >= 90
                            ? 'bg-accent/10 border-accent/20 text-accent'
                            : resultData.confidence >= 75
                            ? 'bg-blue-500/10 border-blue-500/20 text-blue-400'
                            : 'bg-yellow-500/10 border-yellow-500/20 text-yellow-400'
                        }`}>
                          {resultData.confidence}% CONFIDENCE
                        </span>
                      )}
                      {resultData.matchType && (
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${
                          resultData.matchType === 'exact'
                            ? 'bg-accent/10 border-accent/20 text-accent'
                            : resultData.matchType === 'partial'
                            ? 'bg-blue-500/10 border-blue-500/20 text-blue-400'
                            : 'bg-zinc-500/10 border-zinc-500/20 text-zinc-400'
                        }`}>
                          <Shield className="w-2.5 h-2.5 inline mr-0.5" />
                          {resultData.matchType === 'exact' ? 'EXACT' : resultData.matchType === 'partial' ? 'PARTIAL' : 'FALLBACK'}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Detection Traits */}
                  {resultData.detectionTraits && resultData.detectionTraits.length > 0 && (
                    <div>
                      <p className="text-[10px] text-zinc-600 uppercase font-semibold tracking-widest mb-2">Detection Traits</p>
                      <div className="flex flex-wrap gap-1.5">
                        {resultData.detectionTraits.map((trait, i) => (
                          <motion.span
                            key={i}
                            initial={{ opacity: 0, scale: 0.85 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 0.65 + i * 0.08 }}
                            className="text-[10px] font-medium px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-zinc-400"
                          >
                            {trait}
                          </motion.span>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Severity + Sustainability Points */}
                  <div className="grid grid-cols-2 gap-3">
                    <div className="p-3 rounded-xl bg-white/5 border border-white/8">
                      <p className="text-[10px] text-zinc-600 uppercase font-semibold tracking-widest mb-2">Env. Severity</p>
                      <div className="flex items-baseline gap-1 mb-2">
                        <span className={`text-xl font-bold ${
                          (resultData.severityScore ?? 0) > 60 ? 'text-red-400'
                          : (resultData.severityScore ?? 0) > 30 ? 'text-yellow-400'
                          : 'text-accent'
                        }`}>
                          {resultData.severityScore ?? 0}
                        </span>
                        <span className="text-xs text-zinc-600">/100</span>
                      </div>
                      <div className="w-full h-1 bg-white/10 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${resultData.severityScore ?? 0}%` }}
                          transition={{ duration: 0.9, delay: 0.7 }}
                          className={`h-full rounded-full ${
                            (resultData.severityScore ?? 0) > 60 ? 'bg-red-400'
                            : (resultData.severityScore ?? 0) > 30 ? 'bg-yellow-400'
                            : 'bg-accent'
                          }`}
                        />
                      </div>
                    </div>

                    <div className="p-3 rounded-xl bg-accent/5 border border-accent/15">
                      <p className="text-[10px] text-zinc-600 uppercase font-semibold tracking-widest mb-2">Sustainability</p>
                      <div className="flex items-center gap-1">
                        <Star className="w-4 h-4 text-accent shrink-0" />
                        <motion.span
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ delay: 0.8 }}
                          className="text-xl font-bold text-accent"
                        >
                          +{resultData.sustainabilityPoints ?? 0}
                        </motion.span>
                      </div>
                      <p className="text-[10px] text-zinc-600 mt-1">pts earned</p>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </div>
        </div>
      </div>

      {/* PLG Conversion Panel — shown after successful scan */}
      <AnimatePresence>
        {scanState === 'result' && (
          <ConversionPanel
            onContinueExploring={() => {
              setScanState('idle');
              setImagePreview(null);
              setResultData(null);
              setSavedToast(false);
            }}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
