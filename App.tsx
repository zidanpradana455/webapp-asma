/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React, { useRef, useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Brain, Lock, CheckCircle, MessageSquare, Play, X, ArrowRight, Award } from 'lucide-react';
import ClinicalBackground from './components/FluidBackground';
import CustomCursor from './components/CustomCursor';
import AIChat from './components/AIChat';
import GradientText from './components/GlitchText';
import QuizEngine from './components/QuizEngine';
import ModuleViewer from './components/ModuleViewer';

import { AppView, UserProgress } from './types';
import { PRE_TEST_QUESTIONS, POST_TEST_QUESTIONS } from './data/quizData';
import { MODULES_DATA } from './data/moduleData';

const MODULE_ORDER = ['anamnesis', 'pemeriksaan', 'diagnosis', 'tatalaksana'];
const CHEATSHEET_URL = "https://images.unsplash.com/photo-1576091160550-2173ff9e5e3a?q=80&w=1000&auto=format&fit=crop"; // Placeholder for cheatsheet

const App: React.FC = () => {
  const [view, setView] = useState<AppView>('landing');
  const [progress, setProgress] = useState<UserProgress>({
    preTestCompleted: false,
    preTestScore: 0,
    completedModules: [],
    postTestCompleted: false,
    postTestScore: 0
  });
  
  const [chatOpen, setChatOpen] = useState(false);

  // Auto-scroll to top on view change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [view]);

  const handlePreTestComplete = (score: number) => {
    setProgress(prev => ({ ...prev, preTestCompleted: true, preTestScore: score }));
    setView('module-anamnesis');
  };

  const handlePostTestComplete = (score: number) => {
    setProgress(prev => ({ ...prev, postTestCompleted: true, postTestScore: score }));
    setView('results');
  };

  const completeModule = (moduleId: string) => {
    setProgress(prev => ({
      ...prev,
      completedModules: Array.from(new Set([...prev.completedModules, moduleId]))
    }));
    
    // Auto-advance
    const currentIndex = MODULE_ORDER.indexOf(moduleId);
    if (currentIndex < MODULE_ORDER.length - 1) {
      setView(`module-${MODULE_ORDER[currentIndex + 1]}` as AppView);
    } else {
      setView('post-test');
    }
  };

  const isModuleUnlocked = (moduleId: string) => {
    if (moduleId === 'anamnesis') return progress.preTestCompleted;
    const currentIndex = MODULE_ORDER.indexOf(moduleId);
    const prevModuleId = MODULE_ORDER[currentIndex - 1];
    return progress.completedModules.includes(prevModuleId);
  };

  const isPostTestUnlocked = () => {
    return MODULE_ORDER.every(mod => progress.completedModules.includes(mod));
  };

  const isCheatSheetUnlocked = () => {
    return progress.postTestCompleted && progress.postTestScore >= 70;
  };

  const renderDashboardNavigation = () => (
    <div className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-12 py-6 bg-black/50 backdrop-blur-md border-b border-white/5">
        <div 
          className="flex items-center gap-2 cursor-pointer"
          onClick={() => setView('landing')}
        >
          <div className="w-8 h-8 rounded-lg bg-clinical-600 flex items-center justify-center shadow-[0_0_20px_rgba(133,14,30,0.5)]">
            <Brain className="w-5 h-5 text-white" />
          </div>
          <span className="font-heading font-bold text-lg tracking-tight hidden md:inline-block">AXON<span className="text-clinical-500">CLINIC</span></span>
        </div>
        
        <div className="hidden lg:flex items-center gap-4 text-xs font-bold uppercase tracking-widest text-zinc-500">
           <div className={`flex items-center gap-2 ${progress.preTestCompleted ? 'text-green-500' : 'text-white'}`}>
             {progress.preTestCompleted ? <CheckCircle className="w-4 h-4" /> : <div className="w-4 h-4 rounded-full border border-current" />}
             Pre-Test
           </div>
           
           <div className="w-8 h-px bg-white/10" />
           
           {MODULE_ORDER.map((modId, idx) => {
             const unlocked = isModuleUnlocked(modId);
             const completed = progress.completedModules.includes(modId);
             return (
               <React.Fragment key={modId}>
                 <button 
                    onClick={() => unlocked && setView(`module-${modId}` as AppView)}
                    className={`flex items-center gap-2 transition-colors ${completed ? 'text-green-500' : unlocked ? 'text-white hover:text-clinical-400' : 'opacity-40 cursor-not-allowed'}`}
                 >
                    {completed ? <CheckCircle className="w-4 h-4" /> : !unlocked ? <Lock className="w-4 h-4" /> : <div className="w-4 h-4 rounded border border-clinical-600" />}
                    {MODULES_DATA[modId].title.split(' ')[0]}
                 </button>
                 {idx < MODULE_ORDER.length - 1 && <div className="w-4 h-px bg-white/10" />}
               </React.Fragment>
             );
           })}

           <div className="w-8 h-px bg-white/10" />

           <button 
              onClick={() => isPostTestUnlocked() && setView('post-test')}
              className={`flex items-center gap-2 transition-colors ${progress.postTestCompleted ? 'text-green-500' : isPostTestUnlocked() ? 'text-clinical-400' : 'opacity-40 cursor-not-allowed'}`}
           >
             {progress.postTestCompleted ? <CheckCircle className="w-4 h-4" /> : !isPostTestUnlocked() ? <Lock className="w-4 h-4" /> : <Award className="w-4 h-4" />}
             Post-Test
           </button>
        </div>

        <button 
          onClick={() => setChatOpen(true)}
          className="bg-clinical-600 hover:bg-clinical-500 px-6 py-2 rounded-full text-[10px] font-bold uppercase tracking-widest transition-all shadow-lg hover:shadow-clinical-600/20"
        >
          Ask Tutor
        </button>
    </div>
  );

  return (
    <div className="relative min-h-screen text-zinc-100 selection:bg-clinical-600 selection:text-white overflow-x-hidden bg-black font-sans">
      <CustomCursor />
      <ClinicalBackground />
      
      {view !== 'landing' && renderDashboardNavigation()}

      <AnimatePresence mode="wait">
        {view === 'landing' && (
          <motion.section 
            key="landing"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="relative h-screen flex flex-col items-center justify-center text-center px-4 overflow-hidden"
          >
             <div className="z-10 max-w-4xl">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center justify-center gap-3 mb-6 text-clinical-400 font-mono text-sm uppercase tracking-[0.3em]"
              >
                <div className="w-6 h-6 rounded bg-clinical-600 flex items-center justify-center"><Brain className="w-4 h-4 text-white" /></div>
                Advanced Clinical Neurology
              </motion.div>
              
              <motion.h1 
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="font-heading text-5xl md:text-8xl font-bold tracking-tight mb-8 leading-[0.9]"
              >
                Mastering <br />
                <GradientText text="Meningeal Signs" />
              </motion.h1>

              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-zinc-400 text-lg md:text-xl max-w-2xl mx-auto mb-12 leading-relaxed"
              >
                A high-fidelity interactive curriculum designed for medical professionals. Master physical examination techniques and clinical reasoning.
              </motion.p>

              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="flex flex-col md:flex-row gap-4 justify-center"
              >
                <button 
                  onClick={() => setView('pre-test')}
                  className="bg-clinical-600 text-white font-bold uppercase tracking-widest text-[10px] px-10 py-5 rounded-full hover:bg-clinical-500 transition-colors shadow-[0_0_30px_rgba(133,14,30,0.4)] hover:shadow-[0_0_40px_rgba(133,14,30,0.6)] flex items-center justify-center gap-2"
                >
                  Start Assessment <ArrowRight className="w-4 h-4" />
                </button>
              </motion.div>
            </div>
            
            {/* Dark gradient fade for footer */}
            <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black to-transparent pointer-events-none" />
          </motion.section>
        )}

        {view === 'pre-test' && (
          <motion.div key="pre-test" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="pt-20">
            <QuizEngine questions={PRE_TEST_QUESTIONS} onComplete={handlePreTestComplete} title="Neurology Pre-Test" />
          </motion.div>
        )}

        {view === 'post-test' && (
          <motion.div key="post-test" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="pt-20">
            <QuizEngine questions={POST_TEST_QUESTIONS} onComplete={handlePostTestComplete} title="Final Certification Exam" />
          </motion.div>
        )}

        {view.startsWith('module-') && (
          <motion.div key={view} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="min-h-screen">
             <ModuleViewer 
               module={MODULES_DATA[view.replace('module-', '')]} 
               onComplete={() => completeModule(view.replace('module-', ''))}
               nextModuleName={
                 MODULE_ORDER.indexOf(view.replace('module-', '')) < MODULE_ORDER.length - 1 
                   ? MODULES_DATA[MODULE_ORDER[MODULE_ORDER.indexOf(view.replace('module-', '')) + 1]].title 
                   : 'Final Assessment'
               }
             />
          </motion.div>
        )}

        {view === 'results' && (
          <motion.div key="results" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} className="min-h-screen flex items-center justify-center pt-24 px-4 pb-12">
             <div className="bg-black/60 backdrop-blur-xl border border-white/10 rounded-[32px] p-8 md:p-16 max-w-2xl w-full text-center relative overflow-hidden">
                {/* Background glow based on pass/fail */}
                <div className={`absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-lg filter blur-[100px] opacity-20 pointer-events-none ${progress.postTestScore >= 70 ? 'bg-green-500' : 'bg-red-500'}`} />
                
                <div className="relative z-10">
                   <div className="w-24 h-24 mx-auto bg-clinical-900 border border-white/5 rounded-full flex items-center justify-center mb-8 shadow-2xl">
                     <Award className={`w-10 h-10 ${progress.postTestScore >= 70 ? 'text-green-500' : 'text-clinical-400'}`} />
                   </div>
                   
                   <h2 className="font-heading text-4xl font-bold mb-4">Module Complete</h2>
                   <p className="text-zinc-400 mb-10">You have completed the Mastering Meningeal Signs curriculum.</p>
                   
                   <div className="grid grid-cols-2 gap-4 mb-12">
                     <div className="bg-clinical-950 border border-white/5 p-6 rounded-2xl">
                        <div className="text-xs font-bold uppercase tracking-widest text-zinc-500 mb-2">Pre-Test Score</div>
                        <div className="text-3xl font-mono">{progress.preTestScore}%</div>
                     </div>
                     <div className={`bg-clinical-950 border border-white/5 p-6 rounded-2xl`}>
                        <div className="text-xs font-bold uppercase tracking-widest text-zinc-500 mb-2">Post-Test Score</div>
                        <div className={`text-3xl font-mono ${progress.postTestScore >= 70 ? 'text-green-400' : 'text-clinical-400'}`}>{progress.postTestScore}%</div>
                     </div>
                   </div>

                   {progress.postTestScore >= 70 ? (
                     <div className="bg-green-500/10 border border-green-500/30 p-8 rounded-2xl text-left">
                        <h3 className="text-green-400 font-bold mb-2 flex items-center gap-2"><CheckCircle className="w-5 h-5" /> Certification Achieved</h3>
                        <p className="text-zinc-300 text-sm mb-6">Congratulations! You have demonstrated proficiency in neurological meningeal assessment. Your Clinical Cheat Sheet has been unlocked.</p>
                        <button onClick={() => setView('cheatsheet')} className="w-full py-4 bg-green-500 hover:bg-green-400 text-black font-bold uppercase tracking-widest text-xs rounded-xl shadow-lg transition-colors">
                          Access Cheat Sheet
                        </button>
                     </div>
                   ) : (
                     <div className="bg-clinical-900/50 border border-clinical-600/30 p-8 rounded-2xl text-left">
                        <h3 className="text-clinical-400 font-bold mb-2 text-lg">Needs Review</h3>
                        <p className="text-zinc-300 text-sm mb-6">A minimum score of 70% is required to unlock the premium visual cheat sheet. We recommend reviewing the physical examination modules.</p>
                        <button onClick={() => {
                          setProgress(prev => ({...prev, postTestCompleted: false, postTestScore: 0}));
                          setView('module-pemeriksaan');
                        }} className="w-full py-4 bg-transparent border border-clinical-500 hover:bg-clinical-600 font-bold uppercase tracking-widest text-xs rounded-xl transition-colors">
                          Review Modules
                        </button>
                     </div>
                   )}
                </div>
             </div>
          </motion.div>
        )}

        {view === 'cheatsheet' && isCheatSheetUnlocked() && (
          <motion.div key="cheatsheet" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="min-h-screen pt-24 px-4 pb-12 flex justify-center">
             <div className="max-w-4xl w-full bg-[#110708] border border-white/5 rounded-3xl p-8 md:p-12">
                <h2 className="font-heading text-3xl font-bold mb-2 text-clinical-400">Clinical Master Cheat Sheet</h2>
                <p className="text-zinc-500 uppercase tracking-widest text-[10px] font-bold mb-8">Exclusive Award</p>
                
                <div className="aspect-[3/4] w-full bg-zinc-900 rounded-xl overflow-hidden border border-white/10 shadow-2xl relative">
                   {/* In a real app, this would be a high-res infographic */}
                   <img src={CHEATSHEET_URL} className="w-full h-full object-cover mix-blend-luminosity opacity-80" alt="Meningeal Signs Cheatsheet" />
                   <div className="absolute inset-0 bg-gradient-to-t from-clinical-950 via-transparent to-clinical-950 mix-blend-multiply opacity-50" />
                   
                   <div className="absolute inset-x-0 bottom-0 p-8 bg-gradient-to-t from-black to-transparent">
                      <div className="bg-clinical-600/80 backdrop-blur-md p-6 rounded-2xl border border-white/10 inline-block">
                         <h3 className="font-heading text-xl font-bold mb-2 text-white">Meningeal Validation Protocol</h3>
                         <ul className="text-xs space-y-2 font-mono text-zinc-300">
                           <li>[!] Kaku Kuduk -&gt; Resisten Fleksi Pasif</li>
                           <li>[!] Brudzinski I -&gt; Reflex Fleksi Kaki</li>
                           <li>[!] Kernig -&gt; Ekstensi Lutut Terbatas (&lt;135°)</li>
                         </ul>
                      </div>
                   </div>
                </div>
                
                <div className="mt-8 flex justify-center">
                   <button onClick={() => window.print()} className="px-8 py-4 bg-white text-black font-bold uppercase tracking-widest text-xs rounded-full hover:bg-zinc-200 transition-colors">
                     Download High-Res PDF
                   </button>
                </div>
             </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* AI Tutor Chat Overlay */}
      <AnimatePresence>
        {chatOpen && (
          <div className="fixed inset-0 z-[101] flex items-end justify-end justify-center md:p-6 md:justify-end pointer-events-none">
             <motion.div 
               initial={{ opacity: 0, y: 50, scale: 0.9 }}
               animate={{ opacity: 1, y: 0, scale: 1 }}
               exit={{ opacity: 0, y: 50, scale: 0.9 }}
               className="pointer-events-auto w-full max-w-md h-[80vh] md:h-[600px] shadow-2xl relative"
             >
                <div className="absolute top-4 right-4 z-10">
                   <button 
                    onClick={() => setChatOpen(false)}
                    className="p-2 bg-clinical-950/80 rounded-full border border-white/10 hover:bg-clinical-900 transition-colors text-white backdrop-blur-md"
                   >
                     <X className="w-4 h-4" />
                   </button>
                </div>
                <AIChat />
             </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Floating Action Button (if chat closed and not landing) */}
      {!chatOpen && view !== 'landing' && (
        <motion.button
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          whileHover={{ scale: 1.1 }}
          onClick={() => setChatOpen(true)}
          className="fixed bottom-6 md:bottom-10 right-6 md:right-10 z-40 w-14 h-14 md:w-16 md:h-16 rounded-full bg-clinical-600 text-white flex items-center justify-center shadow-2xl overflow-hidden group"
        >
          <div className="absolute inset-0 bg-clinical-400 opacity-0 group-hover:opacity-10 transition-opacity" />
          <MessageSquare className="w-6 h-6 fill-current opacity-20 absolute" />
          <Brain className="w-6 h-6 relative z-10" />
        </motion.button>
      )}
    </div>
  );
};

export default App;
