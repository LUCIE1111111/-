import { motion, AnimatePresence } from "motion/react";
import { LiteraryResult } from "../types";
import { ArrowLeft, Share2, ShoppingCart, Download, Home, Sparkles, QrCode, Feather, Lamp } from "lucide-react";
import { useState, useMemo, useEffect } from "react";

interface ResultPageProps {
  result: LiteraryResult;
  onReset: () => void;
  onHome: () => void;
}

export default function ResultPage({ result, onReset, onHome }: ResultPageProps) {
  const [showPoster, setShowPoster] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const socialKeywords = useMemo(() => {
    return "lifestyle, aesthetic, high quality, bookish";
  }, []);

  const communityPosts = useMemo(() => {
    const title = result.metadata.title;
    return [
      { tag: "今日盲盒", title: `《${title}》真的是预言书... 🌌`, likes: "1.2k", user: "读者A", aspect: "aspect-[4/5]" },
      { tag: "氛围捕捉", title: `在这个盲盒里抽到了惊喜 🕯️`, likes: "2.4k", user: "读者B", aspect: "aspect-[3/4]" },
      { tag: "书友共读", title: `有些经典值得反复去读 ☕️`, likes: "3.8k", user: "读者C", aspect: "aspect-[4/5]" },
    ];
  }, [result.metadata.title]);

  const metadataItems = [
    { label: "书名 Book", value: `《${result.metadata.title}》` },
    { label: "作者 Author", value: result.metadata.author },
    { label: "年份 Year", value: result.metadata.year },
    { label: "语言 Language", value: result.metadata.language },
    { label: "分类 Classification", value: result.metadata.classificationCode, isTag: true },
    { label: "ISBN", value: result.metadata.isbn || "N/A" },
  ];

  return (
    <div className="relative w-full overflow-x-hidden min-h-screen pb-20" 
         style={{ background: 'linear-gradient(135deg, #FFF0F3 0%, #FEF9E7 50%, #E0F2F1 100%)', height: 'auto', paddingTop: '100px' }}>
      
      {/* 2. BACK BUTTON - FIXED TOP 40px */}
      <button 
        onClick={onReset} 
        style={{ position: 'fixed', top: '40px', left: '20px', zIndex: 9999 }}
        className="p-3 bg-white/80 backdrop-blur-md rounded-full shadow-lg border border-white/50 flex items-center justify-center text-[#333] active:scale-95 transition-all"
      >
        <ArrowLeft className="w-5 h-5" />
      </button>

      {/* 3. LINEAR CONTENT SEQUENCE */}
      <div className="w-full max-w-[430px] mx-auto flex flex-col items-center">
        
        {/* RITUAL ID LABEL WITH ICON */}
        <div className="flex items-center gap-2" style={{ margin: '0 auto 15px auto' }}>
          <Sparkles className="w-4 h-4 text-[#FE2C55] animate-pulse" />
          <p className="text-center text-sm text-[#999] font-serif leading-none italic">
            拾得第 3479 枚书页灵魂
          </p>
          <Sparkles className="w-4 h-4 text-[#FE2C55] animate-pulse" />
        </div>

        {/* WHITE BOOK CARD - PAPER TEXTURE & MORANDI SHADOW */}
        <motion.div
           initial={{ opacity: 0, y: 10 }}
           animate={{ opacity: 1, y: 0 }}
           className="bg-white rounded-[20px] p-10 shadow-[0_15px_45px_rgba(254,44,85,0.08)] border border-white/80 relative overflow-hidden flex flex-col"
           style={{ width: 'calc(100% - 32px)', margin: '0 auto 15px auto', height: 'auto' }}
        >
          {/* Paper Texture Overlay */}
          <div className="absolute inset-0 pointer-events-none opacity-[0.03] mix-blend-multiply" style={{ backgroundImage: "url('https://www.transparenttextures.com/patterns/natural-paper.png')" }} />

          {/* Decorative Corner Elements */}
          <div className="absolute top-0 right-0 p-4 opacity-[0.08] rotate-12">
            <Feather className="w-16 h-16 text-[#FE2C55]" />
          </div>
          <div className="absolute bottom-20 left-0 p-4 opacity-[0.05] -rotate-12">
            <Lamp className="w-12 h-12 text-[#D4A373]" />
          </div>

          <div className="relative pt-6">
            <div className="absolute top-0 left-0 -translate-x-6 -translate-y-8 font-serif text-8xl text-[#D4A373] opacity-20 select-none pointer-events-none">“</div>
            <p className="text-[17px] font-serif font-medium leading-[2.0] text-[#333333] relative z-10 indent-8 tracking-wide">
              {result.quote}
            </p>
          </div>

          <div className="mt-12 pt-8 border-t border-dashed border-rose-100/50 space-y-8 relative z-10">
            <div className="grid grid-cols-2 gap-y-8 gap-x-6">
              {metadataItems.map((item, idx) => (
                <div key={idx} className="space-y-1.5">
                  <span className="text-[9px] uppercase font-bold text-gray-300 block tracking-[0.2em] leading-none">{item.label}</span>
                  <div className="flex items-center min-h-[1.4rem]">
                    {item.isTag ? (
                      <span className="text-[10px] text-[#FE2C55] bg-rose-50/50 px-2.5 py-1 rounded-md border border-rose-100 font-bold">
                        {item.value}
                      </span>
                    ) : (
                      <p className="font-serif font-bold text-[#FE2C55] text-[14px] tracking-tight">{item.value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
            
            <div className="flex items-end justify-between pt-8 border-t border-gray-50/50">
              <div className="flex flex-wrap gap-2 max-w-[65%]">
                {result.metadata.keywords.map(kw => (
                  <span key={kw} className="text-[10px] px-3 py-1.5 bg-gray-50/80 border border-gray-100/50 rounded-full text-gray-400 font-medium italic">
                    #{kw}
                  </span>
                ))}
              </div>
              
              {/* QR Code Section with Label */}
              <div className="flex flex-col items-center gap-1.5 transform translate-y-1">
                 <div className="p-1 border-[1.5px] border-[#FE2C55]/30 rounded-lg bg-white shadow-sm">
                   <QrCode className="w-12 h-12 text-[#333] opacity-80" />
                 </div>
                 <span className="text-[8px] text-[#FE2C55] font-serif font-bold opacity-60 character-vertical tracking-tighter">扫码收藏灵魂共鸣</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* FUNCTION BUTTON GROUP - DOPAMINE COLORS */}
        <div className="flex gap-3 w-full px-5" style={{ margin: '0 auto 20px auto' }}>
          <button 
            onClick={() => { setShowPoster(true); window.scrollTo(0, 0); }}
            className="flex-[2] py-4.5 bg-[#FE2C55] text-white rounded-full font-bold shadow-[0_10px_25px_rgba(254,44,85,0.25)] flex items-center justify-center gap-2 text-sm active:scale-95 transition-all"
          >
            <Share2 className="w-5 h-5" /> 生成分享海报
          </button>
          <button className="flex-1 py-4.5 bg-white border-2 border-[#FE2C55]/10 text-[#FE2C55] rounded-full font-bold flex items-center justify-center gap-2 text-sm shadow-sm active:scale-95 transition-all">
            <ShoppingCart className="w-4 h-4" /> 购书
          </button>
        </div>

        {/* COMMUNITY FEED - SOFT CARDS */}
        <div className="w-full px-5" style={{ margin: '0 auto 15px auto' }}>
          <div className="flex items-center gap-3 text-[#FE2C55] font-bold text-[11px] uppercase tracking-[0.5em] mb-6 opacity-60">
            <div className="w-10 h-px bg-[#FE2C55]/20" />
            读者感应 · 相关动态
          </div>

          <div className="columns-2 gap-3 space-y-3">
            {communityPosts.map((post, i) => (
              <motion.div key={i} className="break-inside-avoid bg-white rounded-2xl overflow-hidden shadow-[0_4px_15px_rgba(0,0,0,0.03)] border border-white/50 flex flex-col transition-transform hover:scale-[1.02]">
                <div className={`${post.aspect} bg-gray-50 relative overflow-hidden`}>
                  <img src={`https://picsum.photos/seed/art-lit-${i}/300/400?${encodeURIComponent(socialKeywords)}`} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  <div className="absolute top-2.5 left-2.5 bg-black/30 backdrop-blur-md px-2.5 py-1 rounded-full text-[8px] text-white font-bold">{post.tag}</div>
                </div>
                <div className="p-4 space-y-2">
                  <h4 className="text-[12px] font-bold text-[#333] leading-snug line-clamp-2 italic font-serif tracking-tight">{post.title}</h4>
                  <div className="flex items-center justify-between pt-1.5 border-t border-gray-50">
                    <div className="flex items-center gap-1.5 opacity-60">
                      <div className="w-4 h-4 rounded-full bg-[#FE2C55]/10 flex items-center justify-center text-[8px] font-bold text-[#FE2C55]">{post.user[0]}</div>
                      <span className="text-[9px] text-[#999] truncate w-16">{post.user}</span>
                    </div>
                    <span className="text-[9px] text-[#FE2C55] font-bold">❤️ {post.likes}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="py-16 flex flex-col items-center gap-5">
            <button onClick={onReset} className="py-4.5 px-10 border border-[#FE2C55]/20 rounded-full text-[#FE2C55] font-bold text-[11px] tracking-[0.2em] bg-white shadow-md active:scale-95 transition-all hover:bg-[#FE2C55]/5 uppercase">
              开启下一次文学之旅 &rarr;
            </button>
            <div className="text-[9px] text-gray-400 uppercase tracking-[0.3em] italic font-serif opacity-40 italic">Captured Selection / Inspired by Gemini</div>
          </div>
        </div>
      </div>

      {/* POSTER VIEW - MORANDI OVERLAY */}
      <AnimatePresence>
        {showPoster && (
          <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-[10000] bg-white/95 backdrop-blur-3xl flex flex-col items-center pt-[100px] overflow-y-auto overscroll-none"
          >
            <div className="max-w-[430px] w-full px-6 flex flex-col items-center pb-40">
               <button onClick={() => setShowPoster(false)} className="fixed top-8 left-8 p-3 bg-gray-50/80 backdrop-blur-md rounded-full text-[#333] z-[10001] shadow-sm active:scale-95">
                 <ArrowLeft className="w-6 h-6" />
               </button>
               
               <div id="poster" className="bg-white rounded-[24px] p-12 w-full space-y-16 relative overflow-hidden shadow-[0_30px_70px_rgba(254,44,85,0.08)] border border-gray-100 min-h-[650px] flex flex-col justify-between" style={{ margin: '0 auto 30px auto' }}>
                  <div className="absolute inset-0 opacity-[0.04] mix-blend-multiply" style={{ backgroundImage: "url('https://www.transparenttextures.com/patterns/natural-paper.png')" }} />
                  
                  <div className="space-y-10 relative z-10">
                    <div className="border-l-4 border-[#FE2C55] pl-8 py-1.5 space-y-1">
                      <div className="text-[13px] uppercase tracking-[0.5em] font-bold text-[#FE2C55] opacity-60">「文墨盲盒」</div>
                      <div className="text-[11px] text-gray-400 tracking-[0.3em] font-serif">典藏拾得 · 灵魂选集</div>
                    </div>
                    <div className="relative pt-12">
                       <span className="absolute top-0 left-0 text-9xl text-[#D4A373] opacity-20 font-serif -translate-x-8 -translate-y-6 select-none pointer-events-none">“</span>
                       <p className="text-[20px] font-serif font-bold leading-[2.2] text-[#333] indent-12 tracking-wide px-2">{result.quote}</p>
                    </div>
                  </div>

                  <div className="pt-16 border-t border-dashed border-gray-100 flex items-end justify-between relative z-10">
                    <div className="space-y-5">
                      <h3 className="text-3xl font-serif font-bold text-[#333] leading-tight">《{result.metadata.title}》</h3>
                      <p className="text-lg text-[#FE2C55]/60 font-serif italic tracking-wide">— {result.metadata.author}</p>
                    </div>
                    <div className="flex flex-col items-center gap-2">
                       <div className="p-2 border-2 border-[#FE2C55]/20 rounded-xl bg-white shadow-sm">
                        <QrCode className="w-16 h-16 text-[#333] opacity-90" />
                       </div>
                       <span className="text-[8px] text-[#FE2C55] font-bold tracking-[0.2em] uppercase">文墨拾贝 · 扫码共鸣</span>
                    </div>
                  </div>
               </div>

               <div className="flex gap-4 w-full px-2">
                  <button className="flex-1 py-5.5 bg-[#FE2C55] text-white rounded-full font-bold shadow-xl shadow-[#FE2C55]/20 active:scale-95 transition-all">保存本地</button>
                  <button onClick={onHome} className="flex-1 py-5.5 bg-white border border-[#FE2C55]/10 text-gray-900 rounded-full font-bold shadow-md active:scale-95 transition-all">返回首页</button>
               </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
