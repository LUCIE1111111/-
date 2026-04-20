import { motion } from "motion/react";
import { ArrowLeft } from "lucide-react";
import { useState } from "react";

interface BlindBoxDrawProps {
  onBack: () => void;
  onDraw: () => void;
}

export default function BlindBoxDraw({ onBack, onDraw }: BlindBoxDrawProps) {
  const [selectedBox, setSelectedBox] = useState<number | null>(null);

  const handleBoxClick = (idx: number) => {
    if (selectedBox !== null) return;
    setSelectedBox(idx);
    setTimeout(() => {
      onDraw();
    }, 1200);
  };

  const boxColors = [
    '#E8E2D6', // Paper Yellow
    '#DCE4E8', // Light Blue/Cyan
    '#E9DFE5', // Lotus Pink
    '#D9E0D7', // Pale Green (Adjusted contrast)
  ];

  const symbols = ['🌿', '🕯️', '📖', '💧']; // Leaf, Lamp, Book, Ink spot

  return (
    <div className="min-h-screen p-6 flex flex-col items-center justify-center relative overflow-hidden">
      <button 
        onClick={onBack}
        className="absolute top-8 left-6 p-2 rounded-full bg-white/80 backdrop-blur-sm border border-brand-secondary shadow-sm"
      >
        <ArrowLeft className="w-5 h-5 text-brand-accent" />
      </button>

      <div className="text-center mb-16 space-y-3">
        <h2 className="text-3xl font-serif font-bold italic text-brand-accent">
          “凭感应，择一卷”
        </h2>
      </div>

      <div className="grid grid-cols-2 gap-8 max-w-sm mx-auto">
        {[0, 1, 2, 3].map((idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="perspective-1000"
          >
            <motion.div
              whileHover={selectedBox === null ? { scale: 1.05, rotateY: 10 } : {}}
              animate={selectedBox === idx ? { 
                scale: 1.5, 
                rotateY: 360,
                y: -60,
                opacity: 0,
                transition: { duration: 1.2, ease: "easeInOut" }
              } : (selectedBox !== null ? { scale: 0.8, opacity: 0.3 } : {})}
              onClick={() => handleBoxClick(idx)}
              className="cursor-pointer"
            >
              <div 
                className="w-32 h-44 rounded-2xl shadow-2xl flex items-center justify-center relative group overflow-hidden border border-white/40 shadow-brand-accent/10 silk-reflection"
                style={{ backgroundColor: boxColors[idx] }}
              >
                {/* 3D Box decoration */}
                <div className="absolute top-0 left-0 w-full h-1/2 bg-white/30" />
                <div className="absolute inset-0 border-[4px] border-white/40 m-4 rounded-xl" />
                
                <span className="text-4xl neon-glow">
                  {symbols[idx]}
                </span>
              </div>
            </motion.div>
          </motion.div>
        ))}
      </div>

      {/* Decorative background elements */}
      <div className="absolute -z-10 w-[500px] h-[500px] bg-brand-secondary/20 rounded-full blur-[120px] -top-40 -right-40" />
      <div className="absolute -z-10 w-[500px] h-[500px] bg-brand-paper/40 rounded-full blur-[120px] -bottom-40 -left-40" />
    </div>
  );
}
