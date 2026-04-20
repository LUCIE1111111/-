import { motion } from "motion/react";
import { Sparkles } from "lucide-react";

interface HeroProps {
  onStart: () => void;
}

export default function Hero({ onStart }: HeroProps) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 text-center pixel-bg">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="space-y-8"
      >
        <div className="space-y-4">
          <motion.div 
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            transition={{ duration: 1, repeat: Infinity, repeatType: "reverse" }}
            className="w-20 h-20 bg-brand-highlight/10 rounded-full flex items-center justify-center mx-auto blur-sm absolute -top-10 left-1/2 -ml-10 -z-10"
          />
          <h1 className="text-5xl font-serif font-bold tracking-widest text-brand-accent">
            文墨盲盒
          </h1>
          <p className="text-brand-highlight max-w-xs mx-auto text-xs tracking-[0.3em] font-bold uppercase">
            文学灵感与书籍奇遇
          </p>
        </div>

        <div className="h-px w-12 bg-brand-secondary mx-auto" />

        <p className="font-serif italic text-xl text-brand-accent/80 max-w-sm">
          “每一张纸片，都是一段未曾谋面的缘分。”
        </p>

        <motion.button
          onClick={onStart}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="btn-primary flex items-center gap-2 group mx-auto"
        >
          开启文学之旅
          <Sparkles className="w-4 h-4 group-hover:rotate-12 transition-transform" />
        </motion.button>
      </motion.div>

      <div className="absolute bottom-12 text-[10px] text-gray-300 uppercase tracking-[0.2em]">
        Literary Blind Box © 2026
      </div>
    </div>
  );
}
