import React, { useState } from 'react';
import type { Chapter } from '../data/chapters';
import { CanvasParticles } from './CanvasParticles';
import { Sparkles, Heart, Quote, Sun, Moon, Award, Star } from 'lucide-react';
import confetti from 'canvas-confetti';
import { sfx } from '../utils/sfxEngine';

interface StoryChapterProps {
  chapter: Chapter;
  yourName: string;
  friendName: string;
}

export const StoryChapter: React.FC<StoryChapterProps> = ({
  chapter,
  yourName,
  friendName,
}) => {
  const [isHeartPopping, setIsHeartPopping] = useState(false);

  const getPersonalizedQuote = (quote: string) => {
    return quote.replace(/we/gi, `${yourName} & ${friendName}`);
  };

  const handleCardClick = () => {
    sfx.playHeartSFX();
    setIsHeartPopping(true);
    confetti({
      particleCount: 50,
      spread: 70,
      origin: { y: 0.5 }
    });
    setTimeout(() => setIsHeartPopping(false), 2200);
  };

  return (
    <section
      id={`chapter-${chapter.chapterNumber}`}
      className={`relative min-h-screen w-full flex flex-col items-center justify-center p-6 sm:p-12 overflow-hidden bg-gradient-to-b ${chapter.bgGradient} transition-colors duration-1000 select-none border-b border-white/10`}
    >
      {/* Background Canvas Particles */}
      <CanvasParticles type={chapter.particles} />

      {/* Decorative Sky Accents */}
      <div className="absolute top-10 left-10 pointer-events-none opacity-30">
        {chapter.theme === 'night' ? (
          <Moon className="w-20 h-20 text-amber-200 animate-float-slow" />
        ) : (
          <Sun className="w-20 h-20 text-amber-300 animate-spin-slow" />
        )}
      </div>

      {/* Main Presentation Slide Container */}
      <div className="relative z-20 max-w-5xl w-full flex flex-col items-center text-center">
        
        {/* Slide Header Pill */}
        <div className="flex items-center gap-2.5 px-6 py-2 rounded-full text-xs font-bold uppercase tracking-widest bg-slate-950/85 text-amber-300 border border-amber-400/40 shadow-2xl backdrop-blur-xl mb-6">
          <Award className="w-4 h-4 text-rose-400" />
          <span>SLIDE {chapter.chapterNumber} OF 14</span>
          <span className="text-white/40">•</span>
          <span className="text-rose-300">{chapter.emotion}</span>
        </div>

        {/* Presentation Title */}
        <h2 className="text-4xl sm:text-7xl font-bold font-cartoon text-white drop-shadow-2xl mb-3 tracking-wide">
          {chapter.title}
        </h2>
        
        <p className="text-base sm:text-2xl font-medium text-amber-200/95 mb-10 italic drop-shadow-md max-w-2xl">
          "{chapter.subtitle}"
        </p>

        {/* High-End Presentation Card Window */}
        <div 
          onClick={handleCardClick}
          onMouseEnter={() => sfx.playClickSFX()}
          className="relative w-full max-w-4xl p-8 sm:p-14 rounded-3xl glass-panel-ultra border-2 border-white/30 shadow-2xl my-4 text-left overflow-hidden cursor-pointer glass-card-hover group animate-border-glow"
        >
          {/* Shimmer Effect */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:animate-shimmer pointer-events-none" />

          {/* Ambient Glowing Orbs */}
          <div className="absolute -top-24 -left-24 w-64 h-64 bg-amber-400/25 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-24 -right-24 w-64 h-64 bg-rose-500/25 rounded-full blur-3xl pointer-events-none" />

          {/* Quote Icon */}
          <Quote className="w-12 h-12 text-amber-400/50 mb-6" />

          {/* Dialogue Text */}
          <p className="text-xl sm:text-3xl font-medium text-white leading-relaxed font-sans relative z-10 drop-shadow-lg">
            {getPersonalizedQuote(chapter.storyQuote)}
          </p>

          {/* Footer Metadata inside Card */}
          <div className="mt-10 pt-6 border-t border-white/20 flex items-center justify-between relative z-10 text-xs sm:text-sm">
            <span className="flex items-center gap-2 font-cartoon text-amber-300 font-bold text-sm sm:text-base">
              <Heart className="w-5 h-5 text-rose-500 fill-current animate-pulse" />
              {yourName} & {friendName}
            </span>

            <span className="flex items-center gap-1.5 text-slate-200 font-semibold bg-white/15 px-4 py-1.5 rounded-full border border-white/25 shadow-inner">
              <Sparkles className="w-4 h-4 text-amber-300 animate-spin-slow" />
              Chapter {chapter.chapterNumber}
            </span>
          </div>

          {/* Click Interactive Heart Reaction Overlay */}
          {isHeartPopping && (
            <div className="absolute inset-0 bg-slate-950/85 backdrop-blur-md z-30 flex flex-col items-center justify-center animate-fade-in">
              <Heart className="w-20 h-20 text-rose-500 fill-current animate-bounce" />
              <p className="text-2xl font-bold font-cartoon text-amber-300 mt-3">
                {yourName} & {friendName} Forever! ❤️
              </p>
              <span className="text-xs text-slate-300 mt-1">True Friendship Never Fades</span>
            </div>
          )}

          {/* Interactive Hint */}
          <div className="absolute top-4 right-4 z-20 flex items-center gap-1.5 text-[11px] font-semibold text-white/80 bg-black/40 px-3 py-1 rounded-full backdrop-blur-md border border-white/20">
            <Star className="w-3.5 h-3.5 text-amber-300 fill-current" />
            Click for sound & heart reaction!
          </div>

        </div>

      </div>
    </section>
  );
};
