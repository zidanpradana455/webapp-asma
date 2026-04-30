/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React from 'react';
import { motion } from 'framer-motion';

const ClinicalBackground: React.FC = () => {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden bg-black">
      {/* Deep Maroon Base Gradient */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,#511218_0%,#210c0c_100%)] opacity-80" />
      
      {/* Animated Subtle Blobs */}
      <motion.div
        className="absolute top-[-20%] left-[-10%] w-[120vw] h-[120vw] bg-[#850e1e] rounded-full mix-blend-soft-light filter blur-[120px] opacity-20"
        animate={{
          scale: [1, 1.1, 1],
          x: [0, 50, 0],
          y: [0, -30, 0],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />

      <motion.div
        className="absolute bottom-[-30%] right-[-10%] w-[100vw] h-[100vw] bg-[#381114] rounded-full mix-blend-screen filter blur-[100px] opacity-30"
        animate={{
          scale: [1, 1.2, 1],
          x: [0, -40, 0],
          y: [0, 40, 0],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />

      {/* Grid Pattern Overlay */}
      <div 
        className="absolute inset-0 opacity-[0.03] pointer-events-none" 
        style={{ 
          backgroundImage: `linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)`,
          backgroundSize: '40px 40px'
        }}
      />
      
      {/* Noise / Grain Overlay */}
      <div className="absolute inset-0 bg-noise opacity-5 pointer-events-none" />
      
      {/* Vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,transparent_20%,#000_100%)]" />
    </div>
  );
};

export default ClinicalBackground;
