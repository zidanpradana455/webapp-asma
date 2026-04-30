/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

export interface LearningModule {
  id: string;
  title: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  image: string;
  category: string;
  description: string;
  learningPoints: string[];
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  isError?: boolean;
}

export enum Section {
  HERO = 'hero',
  MODULES = 'modules',
  SIMULATION = 'simulation',
  TUTOR = 'tutor',
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

export type AppView = 
  | 'landing' 
  | 'pre-test' 
  | 'module-anamnesis' 
  | 'module-pemeriksaan' 
  | 'module-diagnosis' 
  | 'module-tatalaksana' 
  | 'post-test' 
  | 'results' 
  | 'cheatsheet';

export interface UserProgress {
  preTestCompleted: boolean;
  preTestScore: number;
  completedModules: string[];
  postTestCompleted: boolean;
  postTestScore: number;
}
