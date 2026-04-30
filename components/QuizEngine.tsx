/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { QuizQuestion } from '../types';
import { ChevronRight, ArrowRight } from 'lucide-react';

interface QuizEngineProps {
  questions: QuizQuestion[];
  onComplete: (score: number) => void;
  title: string;
}

const QuizEngine: React.FC<QuizEngineProps> = ({ questions, onComplete, title }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);

  const currentQ = questions[currentIndex];
  const isLast = currentIndex === questions.length - 1;

  const handleSelect = (idx: number) => {
    if (isAnswered) return;
    setSelectedOption(idx);
    setIsAnswered(true);
    if (idx === currentQ.correctAnswer) {
      setScore(prev => prev + 1);
    }
  };

  const handleNext = () => {
    if (isLast) {
      onComplete(Math.round((score / questions.length) * 100));
    } else {
      setCurrentIndex(prev => prev + 1);
      setSelectedOption(null);
      setIsAnswered(false);
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto h-[80vh] flex flex-col justify-center px-4">
      <div className="mb-8">
        <div className="flex justify-between items-center mb-4 text-zinc-400 font-mono text-sm uppercase tracking-widest">
          <span>{title}</span>
          <span>Question {currentIndex + 1} of {questions.length}</span>
        </div>
        
        {/* Progress Bar */}
        <div className="w-full h-1 bg-zinc-900 rounded-full overflow-hidden">
          <motion.div 
            className="h-full bg-clinical-500"
            initial={{ width: 0 }}
            animate={{ width: `${((currentIndex) / questions.length) * 100}%` }}
            transition={{ duration: 0.5 }}
          />
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={currentQ.id}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.3 }}
          className="flex-1 flex flex-col"
        >
          <h2 className="text-2xl md:text-4xl font-heading font-medium text-white mb-8 leading-snug">
            {currentQ.question}
          </h2>

          <div className="grid gap-4 mt-auto mb-8">
            {currentQ.options.map((opt, idx) => {
              const isSelected = selectedOption === idx;
              const isCorrect = idx === currentQ.correctAnswer;
              
              let styleClass = "border-white/10 bg-clinical-950/50 hover:bg-clinical-900 text-zinc-300";
              if (isAnswered) {
                if (isCorrect) styleClass = "border-green-500/50 bg-green-500/10 text-green-400";
                else if (isSelected) styleClass = "border-red-500/50 bg-red-500/10 text-red-500";
                else styleClass = "border-white/5 bg-transparent opacity-50 text-zinc-500";
              }

              return (
                <button
                  key={idx}
                  onClick={() => handleSelect(idx)}
                  disabled={isAnswered}
                  className={`w-full text-left p-6 md:p-8 rounded-2xl border transition-all duration-300 flex items-center justify-between group ${styleClass} ${!isAnswered ? 'hover:scale-[1.01] hover:shadow-xl' : ''}`}
                >
                  <span className="font-medium text-lg">{opt}</span>
                  {!isAnswered && (
                     <div className="w-8 h-8 rounded-full border border-current opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                       <ChevronRight className="w-4 h-4" />
                     </div>
                  )}
                </button>
              );
            })}
          </div>

          <AnimatePresence>
            {isAnswered && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-black/50 border border-white/5 p-6 rounded-2xl mb-8"
              >
                <div className="font-bold uppercase tracking-widest text-xs mb-2 text-clinical-400">Explanation</div>
                <p className="text-zinc-300 leading-relaxed">{currentQ.explanation}</p>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="flex justify-end pt-4 pb-20">
            <button
              onClick={handleNext}
              disabled={!isAnswered}
              className={`flex items-center gap-2 px-10 py-5 rounded-full font-bold uppercase tracking-widest text-[10px] transition-all
                ${isAnswered ? 'bg-clinical-600 text-white hover:bg-clinical-500 shadow-[0_0_20px_rgba(133,14,30,0.4)]' : 'bg-transparent text-white/20 border border-white/10 cursor-not-allowed'}`}
            >
              {isLast ? 'Complete Assessment' : 'Next Question'}
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

export default QuizEngine;
