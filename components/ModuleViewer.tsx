/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ClinicalModule } from '../data/moduleData';
import { ArrowLeft, ArrowRight } from 'lucide-react';

interface ModuleViewerProps {
  module: ClinicalModule;
  onComplete: () => void;
  onBack?: () => void;
  nextModuleName?: string;
}

const ModuleViewer: React.FC<ModuleViewerProps> = ({ module, onComplete, onBack, nextModuleName }) => {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <div className="w-full max-w-6xl mx-auto h-screen pt-24 px-4 flex flex-col md:flex-row gap-8 pb-10">
      
      {/* Sidebar Navigation */}
      <div className="w-full md:w-1/4 flex flex-col gap-2 shrink-0 md:h-full md:overflow-y-auto no-scrollbar pb-10 pr-4">
        {onBack && (
          <button onClick={onBack} className="flex items-center gap-2 text-zinc-500 hover:text-white uppercase tracking-widest text-[10px] font-bold mb-8">
             <ArrowLeft className="w-3 h-3" /> Back to Dashboard
          </button>
        )}
        
        <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-clinical-500 mb-4">{module.title}</div>
        
        {module.sections.map((sec, idx) => (
          <button
            key={idx}
            onClick={() => setActiveTab(idx)}
            className={`w-full text-left px-5 py-4 rounded-xl text-sm font-medium transition-all ${
              activeTab === idx 
                ? 'bg-clinical-900 border border-clinical-600/50 text-white shadow-lg' 
                : 'bg-transparent border border-white/5 text-zinc-500 hover:bg-clinical-950/50 hover:text-zinc-300'
            }`}
          >
            {sec.title}
          </button>
        ))}

        <div className="mt-auto pt-8">
           <button 
             onClick={onComplete}
             className="w-full py-5 rounded-xl border border-clinical-500 text-clinical-400 hover:bg-clinical-600 hover:text-white hover:border-transparent transition-all font-bold tracking-widest text-[10px] uppercase flex justify-center items-center gap-2"
           >
             Complete Module {nextModuleName ? `→ ${nextModuleName}` : ''}
           </button>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 md:h-full overflow-y-auto no-scrollbar rounded-3xl bg-[#110708] border border-white/5 p-8 md:p-12">
        <motion.div
           key={activeTab}
           initial={{ opacity: 0, scale: 0.98 }}
           animate={{ opacity: 1, scale: 1 }}
           transition={{ duration: 0.4 }}
           className="h-full flex flex-col"
        >
          <div className="max-w-3xl">
             <h1 className="font-heading text-3xl md:text-5xl font-bold mb-8">{module.sections[activeTab].title}</h1>
             
             {module.sections[activeTab].image && (
               <div className="w-full aspect-video rounded-2xl overflow-hidden mb-10 border border-white/10 bg-zinc-900 shadow-2xl relative">
                  <img src={module.sections[activeTab].image} className="w-full h-full object-cover mix-blend-luminosity opacity-80" alt={module.sections[activeTab].title} />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex items-end p-6">
                     <span className="text-[10px] uppercase tracking-widest font-bold text-white/50 bg-black/50 px-3 py-1 rounded backdrop-blur-md">Clinical Demonstration</span>
                  </div>
               </div>
             )}

             <div className="text-zinc-300 text-lg leading-loose space-y-6">
                {module.sections[activeTab].content.split('\n').map((para, i) => {
                  // VERY simple markdown bold parser for visualization
                  const boldRegex = /\*\*(.*?)\*\*/g;
                  const formatted = para.split(boldRegex).map((part, pIdx) => {
                     if (pIdx % 2 === 1) return <strong key={pIdx} className="text-white font-bold">{part}</strong>;
                     return part;
                  });
                  return <p key={i}>{formatted}</p>;
                })}
             </div>
          </div>
          
          <div className="mt-auto pt-16 flex justify-between items-center w-full max-w-3xl border-t border-white/5">
             <button 
               onClick={() => setActiveTab(prev => Math.max(0, prev - 1))}
               disabled={activeTab === 0}
               className="text-zinc-500 hover:text-white uppercase text-[10px] tracking-widest font-bold disabled:opacity-30 flex items-center gap-2 transition-colors"
             >
                <ArrowLeft className="w-3 h-3" /> Previous Section
             </button>
             <button 
               onClick={() => {
                 if (activeTab < module.sections.length - 1) {
                   setActiveTab(prev => prev + 1);
                 } else {
                   onComplete();
                 }
               }}
               className="text-white bg-clinical-900 hover:bg-clinical-800 px-6 py-3 rounded-full uppercase text-[10px] tracking-widest font-bold flex items-center gap-2 transition-all border border-clinical-600/30"
             >
                {activeTab === module.sections.length - 1 ? 'Finish Module' : 'Next Section'} <ArrowRight className="w-3 h-3" />
             </button>
          </div>
        </motion.div>
      </div>

    </div>
  );
};

export default ModuleViewer;
