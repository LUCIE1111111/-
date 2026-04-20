/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import Hero from './components/Hero';
import ModeSelection from './components/ModeSelection';
import BlindBoxDraw from './components/BlindBoxDraw';
import ResultPage from './components/ResultPage';
import { AppStep, Mode, LiteraryResult } from './types';
import { generateLiteraryBox } from './services/geminiService';
import { Loader2 } from 'lucide-react';

export default function App() {
  const [step, setStep] = useState<AppStep>('hero');
  const [selectedMode, setSelectedMode] = useState<Mode | null>(null);
  const [selectedKeywords, setSelectedKeywords] = useState<string[]>([]);
  const [result, setResult] = useState<LiteraryResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleStart = () => {
    setStep('mode-selection');
  };

  const handleModeSelect = (mode: Mode, keywords?: string[]) => {
    setSelectedMode(mode);
    setSelectedKeywords(keywords || []);
    setStep('drawing');
  };

  const handleDraw = async () => {
    setIsLoading(true);
    try {
      const data = await generateLiteraryBox(selectedKeywords);
      setResult(data);
      setStep('result');
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setStep('mode-selection');
    setResult(null);
  };

  const handleFullReset = () => {
    setStep('hero');
    setResult(null);
    setSelectedMode(null);
    setSelectedKeywords([]);
  };

  const handleBackToMode = () => {
    setStep('mode-selection');
  };

  return (
    <div className="min-h-screen relative font-sans overflow-x-hidden">
      {/* Background Decor */}
      <div className="geometric-pattern" />
      
      <div className="max-w-[430px] mx-auto min-h-screen relative shadow-2xl bg-white/20 backdrop-blur-[2px]">
        <AnimatePresence mode="wait">
          {step === 'hero' && (
            <motion.div
              key="hero"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <Hero onStart={handleStart} />
            </motion.div>
          )}

          {step === 'mode-selection' && (
            <motion.div
              key="mode-selection"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
            >
              <ModeSelection 
                onBack={() => setStep('hero')} 
                onSelect={handleModeSelect}
                initialKeywords={selectedKeywords}
                initialView={selectedMode === 'keyword' ? 'keywords' : 'main'}
              />
            </motion.div>
          )}

          {step === 'drawing' && (
            <motion.div
              key="drawing"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.05 }}
            >
              <BlindBoxDraw 
                onBack={handleBackToMode} 
                onDraw={handleDraw} 
              />
            </motion.div>
          )}

          {step === 'result' && result && (
            <motion.div
              key="result"
              initial={{ opacity: 0, y: 100 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
            >
              <ResultPage result={result} onReset={handleReset} onHome={handleFullReset} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Global Loading Overlay */}
      <AnimatePresence>
        {isLoading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-brand-bg/90 backdrop-blur-sm flex flex-col items-center justify-center gap-4"
          >
            <Loader2 className="w-10 h-10 animate-spin text-brand-accent" />
            <div className="space-y-1 text-center">
              <p className="font-serif italic font-bold text-brand-accent">正在捕捉文学的灵光...</p>
              <p className="text-[10px] uppercase tracking-widest text-brand-highlight">Fetching from the stars</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
