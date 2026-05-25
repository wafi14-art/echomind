'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { Leaf, Menu, Globe, ChevronDown, X, LogOut, User } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLanguage } from '@/lib/i18n/LanguageContext';
import { Language } from '@/lib/i18n/translations';
import { useAuth } from '@/lib/auth/AuthContext';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { language, setLanguage, t } = useLanguage();
  const { user, signOut } = useAuth();

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [isMobileMenuOpen]);

  const navLinks = [
    { href: "/#features", label: t('nav.features') },
    { href: "/scanner", label: t('nav.scanner') },
    { href: "/history", label: 'History' },
    { href: "/dashboard", label: t('nav.dashboard') },
    { href: "/#stats", label: t('nav.impact') },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleLang = (lang: Language) => {
    setLanguage(lang);
    setLangOpen(false);
  };

  return (
    <>
      <motion.nav 
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ type: "spring", stiffness: 100, damping: 20 }}
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
          scrolled && !isMobileMenuOpen ? 'bg-black/40 backdrop-blur-xl border-b border-white/10 shadow-2xl py-2' : 'bg-transparent py-4 border-b border-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between relative z-50">
        <Link href="/" className="flex items-center gap-2 group">
          <Leaf className="w-6 h-6 text-accent group-hover:scale-110 transition-transform duration-300" />
          <span className="text-xl font-bold tracking-tight text-white">
            <span className="text-glow">Eco</span>Mind
          </span>
        </Link>
        
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-zinc-400">
          <Link href="/#features" className="hover:text-white transition-colors">{t('nav.features')}</Link>
          <Link href="/scanner" className="hover:text-white transition-colors">{t('nav.scanner')}</Link>
          <Link href="/history" className="hover:text-white transition-colors">History</Link>
          <Link href="/dashboard" className="hover:text-white transition-colors">{t('nav.dashboard')}</Link>
          <Link href="/#stats" className="hover:text-white transition-colors">{t('nav.impact')}</Link>
          
          <div className="relative">
            <button 
              onClick={() => setLangOpen(!langOpen)}
              className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-white/10 bg-white/5 hover:bg-white/10 transition-colors text-white text-xs font-semibold"
            >
              <Globe className="w-4 h-4 text-accent" />
              {language.toUpperCase()}
              <ChevronDown className={`w-3 h-3 transition-transform ${langOpen ? 'rotate-180' : ''}`} />
            </button>
            
            <AnimatePresence>
              {langOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  transition={{ type: "spring", stiffness: 200, damping: 20 }}
                  className="absolute right-0 mt-2 w-32 glass-panel bg-[#0a0a0a]/90 border border-white/10 rounded-xl shadow-2xl overflow-hidden py-1"
                >
                  <button 
                    onClick={() => toggleLang('en')}
                    className={`w-full text-left px-4 py-2 text-xs font-semibold transition-colors flex items-center justify-between ${language === 'en' ? 'text-accent bg-white/5' : 'text-zinc-400 hover:text-white hover:bg-white/5'}`}
                  >
                    English
                    {language === 'en' && <span className="w-1.5 h-1.5 rounded-full bg-accent" />}
                  </button>
                  <button 
                    onClick={() => toggleLang('id')}
                    className={`w-full text-left px-4 py-2 text-xs font-semibold transition-colors flex items-center justify-between ${language === 'id' ? 'text-accent bg-white/5' : 'text-zinc-400 hover:text-white hover:bg-white/5'}`}
                  >
                    Indonesia
                    {language === 'id' && <span className="w-1.5 h-1.5 rounded-full bg-accent" />}
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {user ? (
            <button 
              onClick={signOut}
              className="flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 hover:bg-white/10 transition-colors text-white text-sm font-semibold"
            >
              <LogOut className="w-4 h-4 text-zinc-400" />
              Sign Out
            </button>
          ) : (
            <Link href="/login" className="bg-accent text-black px-5 py-2.5 rounded-full font-semibold hover:bg-accent-dark transition-all box-glow hover:-translate-y-0.5">
              {t('nav.getStarted')}
            </Link>
          )}
        </div>
        
        <div className="md:hidden">
          <button 
            className="text-white relative z-50 p-2 -mr-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>
    </motion.nav>

    {/* Cinematic Mobile Overlay */}
    <AnimatePresence>
      {isMobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-40 bg-[#000000]/90 backdrop-blur-2xl flex flex-col items-center justify-center md:hidden"
        >
          {/* Ambient Background for Mobile Menu */}
          <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-accent/10 blur-[100px] rounded-full pointer-events-none" />
          <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-blue-500/10 blur-[100px] rounded-full pointer-events-none" />

          <div className="flex flex-col items-center gap-8 w-full px-6 relative z-10">
            {navLinks.map((link, i) => (
              <motion.div
                key={link.href}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 + i * 0.1, type: "spring", stiffness: 100 }}
              >
                <Link 
                  href={link.href} 
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-3xl font-bold text-white hover:text-accent transition-colors tracking-tight"
                >
                  {link.label}
                </Link>
              </motion.div>
            ))}

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + navLinks.length * 0.1, type: "spring", stiffness: 100 }}
              className="w-full max-w-xs mt-4 pt-8 border-t border-white/10 flex flex-col items-center gap-6"
            >
              {/* Language Switcher Mobile */}
              <div className="flex gap-4 w-full justify-center">
                <button 
                  onClick={() => { toggleLang('en'); setIsMobileMenuOpen(false); }}
                  className={`px-6 py-2.5 rounded-full border transition-colors font-semibold text-sm ${language === 'en' ? 'border-accent text-accent bg-accent/10' : 'border-white/20 text-zinc-400 hover:text-white'}`}
                >
                  EN
                </button>
                <button 
                  onClick={() => { toggleLang('id'); setIsMobileMenuOpen(false); }}
                  className={`px-6 py-2.5 rounded-full border transition-colors font-semibold text-sm ${language === 'id' ? 'border-accent text-accent bg-accent/10' : 'border-white/20 text-zinc-400 hover:text-white'}`}
                >
                  ID
                </button>
              </div>

              {user ? (
                <button 
                  onClick={() => { signOut(); setIsMobileMenuOpen(false); }}
                  className="w-full text-center flex items-center justify-center gap-2 border border-white/20 text-white px-6 py-4 rounded-xl font-bold text-lg hover:bg-white/5 transition-all"
                >
                  <LogOut className="w-5 h-5" />
                  Sign Out
                </button>
              ) : (
                <Link 
                  href="/login" 
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="w-full text-center bg-accent text-black px-6 py-4 rounded-xl font-bold text-lg hover:bg-accent-dark transition-all box-glow"
                >
                  {t('nav.getStarted')}
                </Link>
              )}
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
    </>
  );
}
