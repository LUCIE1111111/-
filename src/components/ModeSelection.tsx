import { motion, AnimatePresence } from "motion/react";
import { Mode, KEYWORDS } from "../types";
import { ArrowLeft, Shuffle, Sparkles, Plus, Check } from "lucide-react";
import React, { useState } from "react";

interface ModeSelectionProps {
  onBack: () => void;
  onSelect: (mode: Mode, keywords?: string[]) => void;
  initialKeywords?: string[];
  initialView?: 'main' | 'keywords';
}

export default function ModeSelection({ onBack, onSelect, initialKeywords = [], initialView = 'main' }: ModeSelectionProps) {
  const [view, setView] = useState<'main' | 'keywords'>(initialView);
  const [selectedTags, setSelectedTags] = useState<string[]>(initialKeywords);
  const [customInput, setCustomInput] = useState("");
  const [showCustomInput, setShowCustomInput] = useState(false);

  const toggleTag = (tag: string) => {
    setSelectedTags(prev => {
      if (prev.includes(tag)) return prev.filter(t => t !== tag);
      if (prev.length >= 3) return prev;
      return [...prev, tag];
    });
  };

  const TAG_COLORS = [
    { bg: "bg-orange-100/80", text: "text-orange-600", border: "border-orange-300" },
    { bg: "bg-green-100/80", text: "text-green-600", border: "border-green-300" },
    { bg: "bg-purple-100/80", text: "text-purple-600", border: "border-purple-300" },
    { bg: "bg-rose-100/80", text: "text-rose-600", border: "border-rose-300" },
    { bg: "bg-sky-100/80", text: "text-sky-600", border: "border-sky-300" },
    { bg: "bg-yellow-100/80", text: "text-yellow-600", border: "border-yellow-300" }
  ];

  const handleCustomSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (customInput.trim() && !selectedTags.includes(customInput.trim())) {
      if (selectedTags.length < 3) {
        setSelectedTags(prev => [...prev, customInput.trim()]);
      }
      setCustomInput("");
      setShowCustomInput(false);
    }
  };

  return (
    <div className="min-h-screen p-6 max-w-lg mx-auto flex flex-col pt-20 pb-24">
      <button 
        onClick={view === 'keywords' ? () => setView('main') : onBack}
        className="fixed top-8 left-6 p-2 rounded-full bg-white/80 backdrop-blur-sm border border-brand-secondary shadow-sm z-20"
      >
        <ArrowLeft className="w-5 h-5 text-brand-accent" />
      </button>

      <AnimatePresence mode="wait">
        {view === 'main' ? (
          <motion.div
            key="main"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            className="space-y-12"
          >
            <header className="space-y-2">
              <h2 className="text-3xl font-serif font-bold text-brand-accent">相遇方式</h2>
              <p className="text-brand-muted text-sm tracking-wide">在字里行间，与未知的灵感重逢</p>
            </header>

            <div className="grid grid-cols-1 gap-6">
              <motion.button
                whileHover={{ y: -6, shadow: "0 20px 40px rgba(0,0,0,0.06)" }}
                whileTap={{ scale: 0.98 }}
                onClick={() => onSelect('random')}
                className="xhs-card p-10 text-left flex flex-col gap-6 group bg-brand-paper relative overflow-hidden"
              >
                <div className="w-16 h-16 rounded-3xl bg-brand-secondary/40 flex items-center justify-center text-brand-accent">
                  <Shuffle className="w-8 h-8" />
                </div>
                <div className="space-y-2">
                  <h3 className="font-serif font-bold text-2xl text-brand-accent">漫步荒野</h3>
                  <p className="text-sm text-brand-muted">全随机抽取，交付给命运的偶然</p>
                </div>
                <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
                  <Shuffle className="w-24 h-24" />
                </div>
              </motion.button>

              <motion.button
                whileHover={{ y: -6, shadow: "0 20px 40px rgba(0,0,0,0.06)" }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setView('keywords')}
                className="xhs-card p-10 text-left flex flex-col gap-6 group bg-white border-brand-accent/20"
              >
                <div className="w-16 h-16 rounded-3xl bg-brand-accent/10 flex items-center justify-center text-brand-highlight">
                  <Sparkles className="w-8 h-8" />
                </div>
                <div className="space-y-2">
                  <h3 className="font-serif font-bold text-2xl text-brand-accent">意向追踪</h3>
                  <p className="text-sm text-brand-muted">基于选定关键词，定向感应共鸣</p>
                </div>
                <ArrowLeft className="absolute bottom-10 right-10 w-6 h-6 rotate-180 text-brand-accent opacity-20 group-hover:opacity-100 transition-opacity" />
              </motion.button>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="keywords"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-10"
          >
            <header className="space-y-2">
              <h2 className="text-3xl font-serif font-bold text-brand-accent">关键词感应</h2>
              <p className="text-brand-muted text-sm">最多选择 3 个意向（{selectedTags.length}/3）</p>
            </header>

            <div className="flex flex-wrap gap-3">
              {KEYWORDS.map((tag, i) => {
                const isSelected = selectedTags.includes(tag);
                const color = TAG_COLORS[i % TAG_COLORS.length];
                return (
                  <motion.button
                    key={tag}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => toggleTag(tag)}
                    className={`jelly-bubble ${color.bg} ${color.text} ${color.border} ${
                      isSelected 
                        ? 'ring-4 ring-brand-accent/20 border-brand-accent scale-105 opacity-100' 
                        : 'opacity-70 grayscale-[20%] hover:grayscale-0'
                    }`}
                  >
                    {tag}
                    {isSelected && <Check className="w-3 h-3" />}
                  </motion.button>
                );
              })}

              <AnimatePresence>
                {showCustomInput ? (
                  <motion.form 
                    initial={{ width: 60, opacity: 0 }}
                    animate={{ width: "auto", opacity: 1 }}
                    onSubmit={handleCustomSubmit}
                    className="flex gap-2"
                  >
                    <input
                      autoFocus
                      type="text"
                      value={customInput}
                      onChange={(e) => setCustomInput(e.target.value)}
                      placeholder="自定义..."
                      className="px-5 py-2.5 rounded-full border border-brand-accent bg-white/80 text-xs font-bold outline-none w-28 backdrop-blur-md"
                    />
                    <button type="submit" className="p-2.5 rounded-full bg-brand-accent text-white shadow-lg shadow-brand-accent/20">
                      <Check className="w-4 h-4" />
                    </button>
                    <button 
                      type="button" 
                      onClick={() => setShowCustomInput(false)}
                      className="p-2.5 rounded-full bg-white/80 border border-brand-secondary text-brand-accent"
                    >
                      <Plus className="w-4 h-4 rotate-45" />
                    </button>
                  </motion.form>
                ) : (
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setShowCustomInput(true)}
                    disabled={selectedTags.length >= 3}
                    className="jelly-bubble bg-white/40 border-dashed border-brand-muted text-brand-muted hover:border-brand-accent hover:text-brand-accent disabled:opacity-30"
                  >
                    <Plus className="w-3 h-3" /> 自定义
                  </motion.button>
                )}
              </AnimatePresence>
            </div>

            {/* Selected Summary */}
            <div className="flex flex-wrap gap-2 min-h-[40px] pt-4 border-t border-brand-secondary/30">
              {selectedTags.map(tag => (
                <span key={tag} className="text-[10px] font-bold text-brand-highlight bg-brand-paper px-3 py-1 rounded-full border border-brand-secondary">
                  #{tag}
                </span>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Fixed bottom action */}
      <AnimatePresence>
        {view === 'keywords' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="fixed bottom-10 left-0 right-0 px-6 z-20"
          >
            <button
              disabled={selectedTags.length === 0}
              onClick={() => onSelect('keyword', selectedTags)}
              className="w-full btn-primary disabled:opacity-30 disabled:grayscale shadow-xl shadow-brand-accent/20 flex items-center justify-center gap-2"
            >
              选好了，开启盲盒
              <ArrowLeft className="w-4 h-4 rotate-180" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
