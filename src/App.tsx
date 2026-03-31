/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { Search, Info, Apple, TrendingUp, TrendingDown, RefreshCcw, Languages, Sparkles, User, Shield, Zap, Activity } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import ReactMarkdown from 'react-markdown';
import { analyzeFood } from './services/geminiService';
import { cn } from './lib/utils';

type Language = 'ar' | 'en';

export default function App() {
  const [foodItem, setFoodItem] = useState('');
  const [analysis, setAnalysis] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [language, setLanguage] = useState<Language>('ar');
  const [error, setError] = useState<string | null>(null);
  const resultRef = useRef<HTMLDivElement>(null);

  const t = {
    en: {
      title: "Kira AI",
      subtitle: "Advanced Food Analysis Dashboard",
      placeholder: "Search food data...",
      analyze: "Analyze",
      loading: "Processing data...",
      error: "System failure. Retry required.",
      developedBy: "Designed by Bouchra Gaoui",
      welcome: "Welcome to the Kira Dashboard. I am Kira. State your inquiry.",
      changeLanguage: "العربية"
    },
    ar: {
      title: "كيرا AI",
      subtitle: "لوحة تحكم متطورة لتحليل الغذاء",
      placeholder: "ابحث عن بيانات الطعام...",
      analyze: "تحليل",
      loading: "جاري معالجة البيانات...",
      error: "فشل في النظام. يرجى إعادة المحاولة.",
      developedBy: "تصميم Bouchra Gaoui",
      welcome: "مرحبا بك في عصر التغذية الذكي انا Kira دليلك النخبوي في عالم الغذاء...ألق نظره على مستقبلك الصحي الان.",
      changeLanguage: "English"
    }
  };

  const currentT = t[language];

  const handleAnalyze = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!foodItem.trim()) return;

    setLoading(true);
    setError(null);
    setAnalysis(null);

    try {
      const result = await analyzeFood(foodItem, language);
      setAnalysis(result || null);
      setTimeout(() => {
        resultRef.current?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } catch (err) {
      setError(currentT.error);
    } finally {
      setLoading(false);
    }
  };

  const toggleLanguage = () => {
    setLanguage(prev => prev === 'ar' ? 'en' : 'ar');
    if (analysis && foodItem) handleAnalyze();
  };

  return (
    <div className={cn(
      "min-h-screen bg-[#0D0214] text-white selection:bg-[#00FFFF] selection:text-[#0D0214]",
      language === 'ar' ? "font-sans text-right" : "font-sans text-left"
    )} dir={language === 'ar' ? 'rtl' : 'ltr'}>
      
      {/* Sidebar / Navigation Simulation */}
      <div className="fixed left-0 top-0 h-full w-20 hidden lg:flex flex-col items-center py-8 bg-black/40 border-r border-white/5 z-50">
        <div className="w-12 h-12 bg-[#6A0DAD] rounded-2xl flex items-center justify-center mb-12 shadow-[0_0_15px_rgba(106,13,173,0.5)]">
          <Zap size={24} className="text-[#00FFFF]" />
        </div>
        <div className="flex flex-col gap-8 opacity-40">
          <Activity size={24} />
          <Shield size={24} />
          <User size={24} />
        </div>
      </div>

      {/* Main Content */}
      <div className="lg:pl-20">
        {/* Header */}
        <header className="sticky top-0 z-40 bg-[#0D0214]/80 backdrop-blur-xl border-b border-white/5 px-6 py-4">
          <div className="max-w-5xl mx-auto flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="lg:hidden w-10 h-10 bg-[#6A0DAD] rounded-xl flex items-center justify-center">
                <Zap size={20} className="text-[#00FFFF]" />
              </div>
              <div>
                <h1 className="text-xl font-display font-bold tracking-tight text-[#00FFFF] drop-shadow-[0_0_8px_rgba(0,255,255,0.3)]">
                  {currentT.title}
                </h1>
                <p className="text-[10px] uppercase tracking-[0.2em] text-[#6A0DAD] font-bold">
                  {currentT.subtitle}
                </p>
              </div>
            </div>
            
            <button 
              onClick={toggleLanguage}
              className="flex items-center gap-2 px-4 py-2 rounded-xl border border-white/10 hover:bg-white/5 transition-all text-xs font-bold uppercase tracking-widest"
            >
              <Languages size={14} className="text-[#00FFFF]" />
              {currentT.changeLanguage}
            </button>
          </div>
        </header>

        <main className="max-w-5xl mx-auto px-6 py-12">
          {/* Scaramouche Banner */}
          <section className="mb-12">
            <motion.div 
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              className="relative h-[300px] md:h-[400px] rounded-[2rem] overflow-hidden bg-[#6A0DAD]/20 border border-white/5 glow-purple"
            >
              {/* Abstract Scaramouche Aesthetic Background */}
              <div className="absolute inset-0 bg-gradient-to-br from-[#6A0DAD]/40 via-transparent to-black/60" />
              <div className="absolute inset-0 opacity-20 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '40px 40px' }} />
              
              <div className="absolute inset-0 flex items-center px-8 md:px-16">
                <div className="max-w-xl">
                  <motion.div
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: 0.2 }}
                  >
                    <h2 className="text-4xl md:text-6xl font-display font-bold mb-4 leading-tight">
                      Kira <span className="text-[#00FFFF]">Intelligence</span>
                    </h2>
                    <p className="text-lg text-white/60 mb-8 max-w-md">
                      {currentT.welcome}
                    </p>
                  </motion.div>
                  
                  {/* Search Input in Banner */}
                  <form onSubmit={handleAnalyze} className="relative group max-w-md">
                    <input
                      type="text"
                      value={foodItem}
                      onChange={(e) => setFoodItem(e.target.value)}
                      placeholder={currentT.placeholder}
                      className={cn(
                        "w-full h-14 px-12 rounded-2xl bg-black/40 border border-white/10 text-white placeholder:text-white/20 focus:outline-none focus:border-[#00FFFF]/50 transition-all backdrop-blur-md",
                        language === 'ar' ? "text-right" : "text-left"
                      )}
                    />
                    <div className={cn(
                      "absolute top-1/2 -translate-y-1/2 text-white/20 group-focus-within:text-[#00FFFF] transition-colors",
                      language === 'ar' ? "right-4" : "left-4"
                    )}>
                      <Search size={20} />
                    </div>
                    <button
                      type="submit"
                      disabled={loading || !foodItem.trim()}
                      className={cn(
                        "absolute top-1/2 -translate-y-1/2 h-10 px-6 rounded-xl bg-[#6A0DAD] text-white font-bold text-xs uppercase tracking-widest hover:bg-[#8A2BE2] transition-all disabled:opacity-50",
                        language === 'ar' ? "left-2" : "right-2"
                      )}
                    >
                      {loading ? <RefreshCcw size={16} className="animate-spin" /> : currentT.analyze}
                    </button>
                  </form>
                </div>
              </div>

              {/* Chibi Scaramouche Placeholder / Icon */}
              <div className="absolute right-8 bottom-8 md:right-16 md:top-1/2 md:-translate-y-1/2 pointer-events-none opacity-40 md:opacity-100">
                <div className="w-48 h-48 md:w-64 md:h-64 rounded-full bg-gradient-to-br from-[#6A0DAD] to-transparent flex items-center justify-center blur-3xl" />
                <div className="absolute inset-0 flex items-center justify-center">
                   <Sparkles size={80} className="text-[#00FFFF] animate-pulse" />
                </div>
              </div>
            </motion.div>
          </section>

          {/* Results Area */}
          <AnimatePresence mode="wait">
            {loading && (
              <motion.div
                key="loading"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex flex-col items-center justify-center py-20 gap-6"
              >
                <div className="relative">
                  <div className="w-16 h-16 border-4 border-[#6A0DAD]/20 border-t-[#00FFFF] rounded-full animate-spin" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Zap size={20} className="text-[#6A0DAD] animate-pulse" />
                  </div>
                </div>
                <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#00FFFF] animate-pulse">
                  {currentT.loading}
                </p>
              </motion.div>
            )}

            {error && (
              <motion.div
                key="error"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-6 rounded-3xl bg-red-500/10 border border-red-500/20 text-red-400 text-center font-bold"
              >
                {error}
              </motion.div>
            )}

            {analysis && !loading && (
              <motion.div
                key="result"
                ref={resultRef}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                className="glass-card rounded-[2.5rem] overflow-hidden glow-blue"
              >
                <div className="p-8 md:p-16">
                  <div className="prose-dashboard max-w-none">
                    <ReactMarkdown
                      components={{
                        h2: ({ children }) => (
                          <h2 className="text-3xl font-display font-bold text-[#00FFFF] mb-8 flex items-center gap-4">
                            <span className="w-2 h-10 bg-[#6A0DAD] rounded-full" />
                            {children}
                          </h2>
                        ),
                        h4: ({ children }) => (
                          <h4 className="text-xl font-display font-semibold text-[#6A0DAD] mt-12 mb-6 flex items-center gap-3">
                            <div className="w-8 h-8 rounded-lg bg-[#6A0DAD]/10 flex items-center justify-center">
                              <Zap size={16} className="text-[#00FFFF]" />
                            </div>
                            {children}
                          </h4>
                        ),
                        hr: () => <hr className="border-white/5 my-10" />,
                        p: ({ children }) => <p className="text-lg leading-relaxed text-white/70 mb-6">{children}</p>,
                        li: ({ children }) => (
                          <li className="flex items-start gap-3 mb-4 text-white/70">
                            <div className="mt-2 w-1.5 h-1.5 rounded-full bg-[#00FFFF] shadow-[0_0_8px_rgba(0,255,255,0.8)] shrink-0" />
                            <span>{children}</span>
                          </li>
                        ),
                        strong: ({ children }) => <strong className="text-[#00FFFF] font-bold">{children}</strong>,
                        em: ({ children }) => <em className="text-[#6A0DAD] italic not-italic font-semibold">{children}</em>
                      }}
                    >
                      {analysis}
                    </ReactMarkdown>
                  </div>
                </div>
                
                <div className="px-8 py-8 bg-white/5 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-6">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-[#6A0DAD]/20 flex items-center justify-center">
                      <User size={18} className="text-[#00FFFF]" />
                    </div>
                    <div className="text-xs font-bold uppercase tracking-widest text-white/40">
                      {currentT.developedBy}
                    </div>
                  </div>
                  <div className="text-[10px] font-mono text-[#6A0DAD] font-bold tracking-[0.5em]">
                    KIRA_OS_V2.0_SCARA_EDITION
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Grid Info */}
          {!analysis && !loading && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
              {[
                { icon: <Zap className="text-[#00FFFF]" />, title: "Neural Analysis", desc: "Deep scientific data processing" },
                { icon: <Activity className="text-[#6A0DAD]" />, title: "Macro Profile", desc: "Precise nutritional breakdown" },
                { icon: <Shield className="text-[#00FFFF]" />, title: "Kira Insight", desc: "Authoritative health guidance" }
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 + (i * 0.1) }}
                  className="glass-card p-8 rounded-3xl hover:bg-white/5 transition-all group"
                >
                  <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                    {item.icon}
                  </div>
                  <h3 className="text-lg font-display font-bold mb-2 text-white/90">{item.title}</h3>
                  <p className="text-sm text-white/40 leading-relaxed">{item.desc}</p>
                </motion.div>
              ))}
            </div>
          )}
        </main>

        <footer className="max-w-5xl mx-auto px-6 py-12 border-t border-white/5 text-center">
          <p className="text-xs font-bold tracking-[0.3em] text-white/20 uppercase mb-4">
            Kira AI System | {new Date().getFullYear()}
          </p>
          <p className="text-[10px] font-bold tracking-[0.5em] text-[#6A0DAD] uppercase">
            {currentT.developedBy}
          </p>
        </footer>
      </div>
    </div>
  );
}
