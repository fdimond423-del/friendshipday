import React from 'react';
import { BookOpen, Sparkles, Heart, Compass, Volume2, Award } from 'lucide-react';
import { sfx } from '../utils/sfxEngine';

interface StorybookCoverProps {
  onOpenBook: () => void;
  yourName: string;
  friendName: string;
}

export const StorybookCover: React.FC<StorybookCoverProps> = ({
  onOpenBook,
  yourName,
  friendName,
}) => {
  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center bg-gradient-to-br from-slate-950 via-purple-950 to-slate-950 p-6 relative overflow-hidden select-none">
      
      {/* Dynamic Background Glow */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-amber-500/15 rounded-full blur-[140px] animate-pulse-glow" />
        <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-rose-500/15 rounded-full blur-[140px] animate-pulse-glow" style={{ animationDelay: '1.5s' }} />
      </div>

      <div className="relative z-10 max-w-2xl w-full flex flex-col items-center text-center">
        
        {/* 3D Storybook Hardcover Card */}
        <div 
          onClick={() => {
            sfx.playHeartSFX();
            onOpenBook();
          }}
          className="relative w-full max-w-lg bg-gradient-to-br from-amber-900 via-amber-950 to-amber-900 p-8 sm:p-12 rounded-[32px] border-8 border-amber-500/80 shadow-[0_30px_90px_rgba(245,158,11,0.3)] text-amber-100 cursor-pointer transform hover:scale-[1.02] transition-all duration-500 group animate-border-glow"
        >
          {/* Gold Foil Corner Ornaments */}
          <div className="absolute top-4 left-4 w-10 h-10 border-t-4 border-l-4 border-amber-400" />
          <div className="absolute top-4 right-4 w-10 h-10 border-t-4 border-r-4 border-amber-400" />
          <div className="absolute bottom-4 left-4 w-10 h-10 border-b-4 border-l-4 border-amber-400" />
          <div className="absolute bottom-4 right-4 w-10 h-10 border-b-4 border-r-4 border-amber-400" />

          {/* Book Spine Shadow Accent */}
          <div className="absolute top-0 bottom-0 left-6 w-3 bg-amber-950/60 blur-[1px]" />

          {/* Book Header Seal */}
          <div className="flex items-center justify-center mb-6">
            <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-amber-400 via-rose-500 to-amber-300 p-1 shadow-2xl animate-pulse">
              <div className="w-full h-full rounded-full bg-amber-950 flex items-center justify-center border-2 border-amber-300">
                <BookOpen className="w-10 h-10 text-amber-300" />
              </div>
            </div>
          </div>

          <span className="text-xs font-bold uppercase tracking-widest text-amber-400 font-cartoon mb-2 block">
            LIMITED FRIENDSHIP DAY EDITION
          </span>

          <h1 className="text-3xl sm:text-5xl font-bold font-cartoon text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-amber-100 to-rose-200 mb-3 drop-shadow-md">
            THE FRIENDSHIP CHRONICLES
          </h1>

          <p className="text-xs sm:text-sm font-semibold tracking-widest text-amber-300 uppercase mb-8 flex items-center justify-center gap-2">
            <Compass className="w-4 h-4 text-amber-400 animate-spin-slow" />
            Created by Fenil Limbachiya
          </p>

          {/* Book Cover Illustration Card */}
          <div className="relative w-full h-48 rounded-2xl bg-gradient-to-tr from-amber-100 via-rose-100 to-amber-200 p-4 border-4 border-amber-400 shadow-inner flex flex-col items-center justify-center text-slate-900 overflow-hidden mb-8">
            <div className="text-6xl animate-bounce mb-2">🧑‍🤝‍🧑</div>
            <span className="text-lg font-bold font-cartoon text-amber-950">
              {yourName} & {friendName}
            </span>
            <span className="text-xs font-script font-bold text-rose-800 text-base mt-1">
              "Best Friends For Life"
            </span>
            <Sparkles className="w-5 h-5 text-amber-600 absolute top-3 right-3 animate-twinkle" />
          </div>

          {/* Signature Quote */}
          <div className="p-4 rounded-xl bg-amber-950/80 border border-amber-400/40 mb-8 backdrop-blur-md">
            <p className="text-xs sm:text-sm italic font-light text-amber-200 leading-relaxed font-sans">
              "Some people enter our lives for a moment. True friends stay forever."
            </p>
          </div>

          {/* Open Book Trigger Button */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              sfx.playHeartSFX();
              onOpenBook();
            }}
            className="w-full py-4 rounded-full bg-gradient-to-r from-amber-400 via-rose-500 to-amber-300 text-amber-950 font-cartoon font-bold text-base shadow-2xl hover:scale-105 transition-transform flex items-center justify-center gap-2 cursor-pointer border-2 border-white/40"
          >
            <BookOpen className="w-5 h-5 fill-current text-amber-950" />
            <span>OPEN FRIENDSHIP STORYBOOK</span>
            <Volume2 className="w-4 h-4 ml-1 animate-bounce" />
          </button>

        </div>

      </div>
    </div>
  );
};
