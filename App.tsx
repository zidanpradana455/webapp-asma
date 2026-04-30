/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React, { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { BookOpen, Activity, Brain, GraduationCap, X, ChevronRight, MessageSquare, Play, HelpCircle } from 'lucide-react';
import ClinicalBackground from './components/FluidBackground';
import CustomCursor from './components/CustomCursor';
import ModuleCard from './components/ModuleCard';
import AIChat from './components/AIChat';
import GradientText from './components/GlitchText';
import { LearningModule, Section } from './types';

const MODULES: LearningModule[] = [
  {
    id: 'nuchal',
    title: 'Nuchal Rigidity',
    difficulty: 'Beginner',
    category: 'Cervical Spine',
    image: 'https://images.unsplash.com/photo-1579154235828-40198282c0b6?q=80&w=1000&auto=format&fit=crop', // Neck/spine placeholder
    description: 'The cardinal sign of meningeal irritation. Learn how to differentiate physical resistance from voluntary muscle guarding.',
    learningPoints: ['Patient positioning', 'Passive flexion technique', 'Resistance classification', 'Differential diagnosis']
  },
  {
    id: 'brudzinski1',
    title: 'Brudzinski I (Neck Sign)',
    difficulty: 'Intermediate',
    category: 'Reflexive Response',
    image: 'https://images.unsplash.com/photo-1559757175-5700dde675bc?q=80&w=1000&auto=format&fit=crop', // Anatomy placeholder
    description: 'A critical indicator of inflammatory meningeal irritation. Observational technique for involuntary hip and knee flexion.',
    learningPoints: ['Syncronous flexion', 'Hip/Knee angle assessment', 'Positive criteria', 'Neurological pathway']
  },
  {
    id: 'kernig',
    title: 'Kernig Sign',
    difficulty: 'Intermediate',
    category: 'Lower Limb',
    image: 'https://images.unsplash.com/photo-1571019623119-f0624021237e?q=80&w=1000&auto=format&fit=crop', // Anatomy/medical placeholder
    description: 'Evaluating hamstring resistance caused by meningeal irritation. Master the 90-degree flexion rule.',
    learningPoints: ['90/90 positioning', 'Extension limitations', 'Pain localization', 'Hamstring vs Meningeal resistance']
  },
  {
    id: 'brudzinski2',
    title: 'Brudzinski II (Leg Sign)',
    difficulty: 'Advanced',
    category: 'Contralateral Reflex',
    image: 'https://images.unsplash.com/photo-1530026186672-2cd00ffc50fe?q=80&w=1000&auto=format&fit=crop', // Medical placeholder
    description: 'The contralateral response to passive leg flexion. Understanding why one leg follows the other.',
    learningPoints: ['Contralateral flexion', 'Reflex arc analysis', 'Clinical correlation', 'Severe cases indications']
  }
];

const App: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const heroOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 0.2], [1, 0.95]);
  
  const [activeSection, setActiveSection] = useState<string>('hero');
  const [selectedModule, setSelectedModule] = useState<LearningModule | null>(null);
  const [chatOpen, setChatOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - offset;
      window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
    }
  };

  return (
    <div className="relative min-h-screen text-zinc-100 selection:bg-clinical-600 selection:text-white overflow-x-hidden">
      <CustomCursor />
      <ClinicalBackground />
      
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-12 py-6">
        <div 
          className="flex items-center gap-2 cursor-pointer"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        >
          <div className="w-8 h-8 rounded-lg bg-clinical-600 flex items-center justify-center shadow-[0_0_20px_rgba(133,14,30,0.5)]">
            <Brain className="w-5 h-5 text-white" />
          </div>
          <span className="font-heading font-bold text-lg tracking-tight">AXON<span className="text-clinical-500">CLINIC</span></span>
        </div>
        
        <div className="hidden md:flex gap-8 text-xs font-bold uppercase tracking-widest text-zinc-400">
          {['Modules', 'Simulation', 'Tutor'].map((item) => (
            <button 
              key={item} 
              onClick={() => scrollToSection(item.toLowerCase())}
              className="hover:text-white transition-colors cursor-pointer"
            >
              {item}
            </button>
          ))}
        </div>

        <button 
          onClick={() => setChatOpen(true)}
          className="bg-clinical-600 hover:bg-clinical-500 px-6 py-2 rounded-full text-xs font-bold uppercase tracking-widest transition-all shadow-lg hover:shadow-clinical-600/20"
        >
          Ask Tutor
        </button>
      </nav>

      {/* Hero Section */}
      <section id="hero" className="relative h-screen flex flex-col items-center justify-center text-center px-4 overflow-hidden">
        <motion.div style={{ opacity: heroOpacity, scale: heroScale }} className="z-10 max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center justify-center gap-3 mb-6 text-clinical-400 font-mono text-sm uppercase tracking-[0.3em]"
          >
            <Activity className="w-4 h-4" />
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
            A high-fidelity interactive platform designed for medical students and clinicians to master physical examination techniques for meningeal irritation.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-col md:flex-row gap-4 justify-center"
          >
            <button 
              onClick={() => scrollToSection('modules')}
              className="bg-white text-black font-bold uppercase tracking-widest text-[10px] px-10 py-5 rounded-full hover:bg-clinical-100 transition-colors"
            >
              Start Learning
            </button>
            <button 
              onClick={() => setChatOpen(true)}
              className="border border-white/20 bg-white/5 backdrop-blur-md text-white font-bold uppercase tracking-widest text-[10px] px-10 py-5 rounded-full hover:bg-white hover:text-black transition-all"
            >
              Consult AI Tutor
            </button>
          </motion.div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-30"
        >
          <span className="text-[8px] uppercase tracking-widest font-bold">Scroll to Explore</span>
          <div className="w-px h-12 bg-white" />
        </motion.div>
      </section>

      {/* Modules Grid */}
      <section id="modules" className="py-32 px-6 md:px-12 bg-[#000]">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8 text-left">
            <div className="max-w-2xl">
              <h2 className="font-heading text-4xl md:text-5xl font-bold mb-6">Interactive Modules</h2>
              <p className="text-zinc-400 text-lg">Step-by-step deconstruction of essential clinical maneuvers, focusing on positioning, performance, and interpretation.</p>
            </div>
            <div className="flex gap-4">
               <div className="flex flex-col items-end">
                  <span className="text-clinical-500 font-mono text-xl font-bold">04</span>
                  <span className="text-[10px] uppercase tracking-widest text-zinc-500 font-bold">Core Modules</span>
               </div>
               <div className="w-px h-12 bg-white/10 mx-4" />
               <div className="flex flex-col items-end">
                  <span className="text-clinical-500 font-mono text-xl font-bold">85%</span>
                  <span className="text-[10px] uppercase tracking-widest text-zinc-500 font-bold">Completion</span>
               </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {MODULES.map((module) => (
              <ModuleCard 
                key={module.id} 
                module={module} 
                onClick={() => setSelectedModule(module)} 
              />
            ))}
          </div>
        </div>
      </section>

      {/* Simulation Banner */}
      <section id="simulation" className="py-24 px-6 md:px-12">
        <div className="max-w-7xl mx-auto rounded-[32px] overflow-hidden relative">
          <div className="absolute inset-0 bg-clinical-900 overflow-hidden">
             <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,#850e1e_0%,transparent_70%)] opacity-50" />
             <img 
               src="https://images.unsplash.com/photo-1516549655169-df83a0774514?q=80&w=1000&auto=format&fit=crop" 
               className="w-full h-full object-cover mix-blend-overlay opacity-30 grayscale"
               alt="Simulation"
             />
          </div>
          
          <div className="relative z-10 px-8 py-20 md:p-20 flex flex-col md:flex-row items-center justify-between gap-12">
            <div className="max-w-xl text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-clinical-600 rounded-full text-[10px] font-bold uppercase tracking-widest mb-6">
                 <Play className="w-3 h-3 fill-current" /> Virtual Simulation
              </div>
              <h2 className="font-heading text-4xl md:text-5xl font-bold mb-6">Clinical Scenario Simulation</h2>
              <p className="text-zinc-200 text-lg mb-8 italic">"You are presented with a 24-year-old patient with high fever and severe headache. Localize the irritation."</p>
              <button className="bg-white text-black font-bold uppercase tracking-widest text-[10px] px-10 py-5 rounded-full hover:bg-clinical-50 transition-colors">
                Enter Simulation Mode
              </button>
            </div>
            
            <div className="grid grid-cols-2 gap-4 w-full md:w-auto">
               {[
                 { label: 'Correct Diagnosis', value: '+150' },
                 { label: 'Technique Score', value: '98%' },
                 { label: 'Cases Solved', value: '12' },
                 { label: 'Time Spent', value: '4.2h' }
               ].map((stat) => (
                 <div key={stat.label} className="bg-black/40 backdrop-blur-xl border border-white/10 p-6 rounded-2xl">
                    <div className="text-2xl font-mono font-bold text-clinical-400 mb-1">{stat.value}</div>
                    <div className="text-[10px] uppercase tracking-widest text-zinc-500 font-bold">{stat.label}</div>
                 </div>
               ))}
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 px-6 border-t border-white/5 bg-clinical-950/20">
         <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-10">
            <div className="flex items-center gap-2">
              <Brain className="w-8 h-8 text-clinical-600" />
              <span className="font-heading font-bold text-xl tracking-tight uppercase">AxonClinic</span>
            </div>
            
            <div className="flex gap-12 text-[10px] font-bold tracking-[0.2em] uppercase text-zinc-500">
               <a href="#" className="hover:text-white transition-colors">Curriculum</a>
               <a href="#" className="hover:text-white transition-colors">Methodology</a>
               <a href="#" className="hover:text-white transition-colors">Contact</a>
            </div>
            
            <div className="text-[10px] text-zinc-600 uppercase tracking-widest font-bold">
               © 2026 AXON CLINICAL EDUCATION PLATFORM
            </div>
         </div>
      </footer>

      {/* Module Modal */}
      <AnimatePresence>
        {selectedModule && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-12 overflow-hidden"
          >
            <div className="absolute inset-0 bg-black/90 backdrop-blur-2xl" onClick={() => setSelectedModule(null)} />
            
            <motion.div 
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="relative w-full max-w-5xl bg-clinical-950 border border-white/10 rounded-[32px] overflow-hidden flex flex-col md:flex-row h-[80vh]"
            >
              <div className="w-full md:w-1/2 relative bg-zinc-900">
                 <img src={selectedModule.image} className="w-full h-full object-cover" alt={selectedModule.title} />
                 <div className="absolute inset-0 bg-gradient-to-t from-clinical-950 via-transparent to-transparent md:bg-gradient-to-r" />
              </div>
              
              <div className="w-full md:w-1/2 p-8 md:p-12 overflow-y-auto text-left">
                <button 
                  onClick={() => setSelectedModule(null)}
                  className="absolute top-8 right-8 text-zinc-500 hover:text-white transition-colors"
                >
                  <X />
                </button>
                
                <div className="text-clinical-500 font-mono text-xs mb-4 uppercase tracking-[0.2em]">{selectedModule.category}</div>
                <h2 className="font-heading text-4xl md:text-5xl font-bold mb-6">{selectedModule.title}</h2>
                <p className="text-zinc-400 text-lg mb-8 leading-relaxed">{selectedModule.description}</p>
                
                <h4 className="text-xs font-bold uppercase tracking-widest text-zinc-200 mb-4 flex items-center gap-2">
                  <GraduationCap className="w-4 h-4 text-clinical-600" /> Learning Objectives
                </h4>
                <ul className="space-y-3 mb-10">
                   {selectedModule.learningPoints.map((point, i) => (
                     <li key={i} className="flex items-start gap-3 text-zinc-400 text-sm">
                        <div className="w-1 h-1 rounded-full bg-clinical-600 mt-2" />
                        {point}
                     </li>
                   ))}
                </ul>
                
                <button className="w-full bg-clinical-600 py-6 rounded-2xl font-bold uppercase tracking-widest text-[10px] hover:bg-clinical-500 transition-colors shadow-xl">
                  Begin Module Session
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* AI Tutor Chat Overlay */}
      <AnimatePresence>
        {chatOpen && (
          <div className="fixed inset-0 z-[101] flex items-end justify-end p-6 pointer-events-none">
             <div className="pointer-events-auto w-full max-w-md h-[600px] shadow-2xl relative">
                <div className="absolute top-4 right-4 z-10">
                   <button 
                    onClick={() => setChatOpen(false)}
                    className="p-2 bg-clinical-950/80 rounded-full border border-white/10 hover:bg-clinical-900 transition-colors text-white"
                   >
                     <X className="w-4 h-4" />
                   </button>
                </div>
                <AIChat />
             </div>
          </div>
        )}
      </AnimatePresence>

      {/* Floating Action Button (if chat closed) */}
      {!chatOpen && (
        <motion.button
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          whileHover={{ scale: 1.1 }}
          onClick={() => setChatOpen(true)}
          className="fixed bottom-10 right-10 z-40 w-16 h-16 rounded-full bg-clinical-600 text-white flex items-center justify-center shadow-2xl overflow-hidden group"
        >
          <div className="absolute inset-0 bg-clinical-400 opacity-0 group-hover:opacity-10 transition-opacity" />
          <MessageSquare className="w-6 h-6" />
        </motion.button>
      )}
    </div>
  );
};

export default App;
