/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React from 'react';
import { motion } from 'framer-motion';
import { LearningModule } from '../types';
import { ChevronRight } from 'lucide-react';

interface ModuleCardProps {
  module: LearningModule;
  onClick: () => void;
}

const ModuleCard: React.FC<ModuleCardProps> = ({ module, onClick }) => {
  return (
    <motion.div
      className="group relative h-[450px] w-full overflow-hidden border border-white/5 bg-clinical-950/50 hover:bg-clinical-900/30 transition-colors duration-500 rounded-2xl cursor-pointer"
      initial="rest"
      whileHover="hover"
      animate="rest"
      onClick={onClick}
    >
      {/* Background Illustration / Image */}
      <div className="absolute inset-0 overflow-hidden opacity-40 group-hover:opacity-60 transition-opacity duration-700">
        <motion.img 
          src={module.image} 
          alt={module.title} 
          className="h-full w-full object-cover grayscale"
          variants={{
            rest: { scale: 1 },
            hover: { scale: 1.05 }
          }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-clinical-950 via-clinical-950/80 to-transparent" />
      </div>

      {/* Content */}
      <div className="absolute inset-0 p-8 flex flex-col justify-end">
        <div className="mb-4">
          <span className={`text-[10px] font-mono font-bold uppercase tracking-widest px-2 py-1 rounded border ${
            module.difficulty === 'Beginner' ? 'border-green-500/50 text-green-400' :
            module.difficulty === 'Intermediate' ? 'border-amber-500/50 text-amber-400' :
            'border-red-500/50 text-red-400'
          }`}>
            {module.difficulty}
          </span>
        </div>

        <h3 className="font-heading text-2xl font-bold text-white mb-2 group-hover:text-clinical-400 transition-colors">
          {module.title}
        </h3>
        
        <p className="text-zinc-400 text-sm line-clamp-2 mb-6 group-hover:text-zinc-300 transition-colors">
          {module.description}
        </p>

        <div className="flex items-center text-xs font-bold uppercase tracking-widest text-clinical-500 group-hover:text-clinical-400">
          <span>Explore Module</span>
          <ChevronRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
        </div>
      </div>
    </motion.div>
  );
};

export default ModuleCard;
