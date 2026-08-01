import React from 'react';
import type { Chapter } from '../data/chapters';
import { CHAPTERS } from '../data/chapters';
import { CanvasParticles } from './CanvasParticles';
import { Sparkles, Heart, Award, Bookmark, Star, Users } from 'lucide-react';
import confetti from 'canvas-confetti';
import { sfx } from '../utils/sfxEngine';

interface StorybookPagesProps {
  yourName: string;
  friendName: string;
}

export const StorybookPages: React.FC<StorybookPagesProps> = ({
  yourName,
  friendName,
}) => {
  const getPersonalizedQuote = (quote: string) => {
    return quote.replace(/we/gi, `${yourName} & ${friendName}`);
  };

  const handlePageClick = () => {
    sfx.playHeartSFX();
    confetti({
      particleCount: 50,
      spread: 70,
      origin: { y: 0.5 }
    });
  };

  return (
    <div className="relative min-h-screen w-full bg-slate-950 text-white select-none py-12 px-4 sm:px-8">
      
      {/* Background Ambient Fireflies Particles */}
      <CanvasParticles type="fireflies" />

      {/* Main Open Storybook Container */}
      <div className="max-w-5xl mx-auto bg-gradient-to-br from-amber-50 via-amber-100 to-amber-50 rounded-[44px] border-[10px] border-amber-900 shadow-[0_35px_110px_rgba(0,0,0,0.85)] text-slate-900 overflow-hidden relative">
        
        {/* Book Ribbon Bookmark */}
        <div className="absolute top-0 right-14 w-9 h-40 bg-rose-600 shadow-xl z-30 rounded-b-lg flex items-end justify-center pb-3">
          <Bookmark className="w-5 h-5 text-amber-200 fill-amber-200" />
        </div>

        {/* Book Center Spine Shadow */}
        <div className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-6 bg-amber-950/20 blur-[2px] pointer-events-none hidden md:block" />

        {/* Storybook Inner Header */}
        <div className="p-8 sm:p-14 border-b-4 border-dashed border-amber-300/90 text-center relative z-20 bg-white/70 backdrop-blur-sm">
          
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-200 text-amber-950 border border-amber-400 text-xs font-bold font-cartoon uppercase tracking-widest mb-3 shadow">
            <Star className="w-3.5 h-3.5 fill-current text-rose-600" />
            FRIENDSHIP DAY STORYBOOK EDITION
          </div>

          <h2 className="text-4xl sm:text-6xl font-bold font-cartoon text-amber-950 mt-1 mb-3 tracking-wide">
            The Friendship Chronicles
          </h2>

          <p className="text-sm sm:text-base font-bold text-rose-900 flex items-center justify-center gap-2">
            <Users className="w-4 h-4 text-amber-800" />
            Dedicated to <span className="font-cartoon text-amber-950 font-bold text-lg">{yourName} & {friendName}</span>
          </p>

          <span className="text-xs text-amber-800 font-semibold block mt-1">
            Concept & Creative Direction by Fenil Limbachiya
          </span>
        </div>

        {/* 14 Sequential Storybook Pages */}
        <div className="divide-y-4 divide-dashed divide-amber-300/80">
          {CHAPTERS.map((ch: Chapter) => (
            <section
              key={ch.id}
              id={`chapter-${ch.chapterNumber}`}
              className="p-8 sm:p-16 flex flex-col items-center text-center relative overflow-hidden group transition-all duration-500 hover:bg-white/30"
            >
              {/* Page Number Badge */}
              <div className="flex items-center gap-2 px-5 py-2 rounded-full bg-amber-200/90 text-amber-950 border border-amber-400 text-xs font-bold font-cartoon uppercase tracking-widest mb-4 shadow">
                <Award className="w-4 h-4 text-rose-600" />
                <span>PAGE {ch.chapterNumber} OF 14</span>
                <span className="text-amber-700">•</span>
                <span className="text-rose-800">{ch.emotion}</span>
              </div>

              {/* Page Chapter Title */}
              <h3 className="text-3xl sm:text-5xl font-bold font-cartoon text-amber-950 mb-3 tracking-wide">
                {ch.title}
              </h3>

              <p className="text-base sm:text-2xl font-semibold text-amber-900 italic mb-8 max-w-2xl">
                "{ch.subtitle}"
              </p>

              {/* Story Dialogue Card */}
              <div
                onClick={handlePageClick}
                onMouseEnter={() => sfx.playClickSFX()}
                className="relative w-full max-w-3xl bg-white p-8 sm:p-12 rounded-3xl border-4 border-amber-400 shadow-2xl text-left cursor-pointer transform hover:scale-[1.01] transition-all duration-300 group/card"
              >
                {/* Decorative Paper Tape */}
                <div className="absolute -top-3 -left-3 w-14 h-7 bg-amber-200/90 rotate-[-10deg] shadow border border-amber-400/50" />

                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-bold font-cartoon text-amber-900 flex items-center gap-1.5">
                    <Heart className="w-4 h-4 text-rose-500 fill-current" />
                    {yourName} & {friendName}
                  </span>
                  <Sparkles className="w-4 h-4 text-amber-500 animate-twinkle" />
                </div>

                {/* Story Quote Text */}
                <p className="text-xl sm:text-3xl font-medium text-slate-950 leading-relaxed font-sans">
                  "{getPersonalizedQuote(ch.storyQuote)}"
                </p>

                <div className="mt-6 pt-4 border-t border-amber-100 flex items-center justify-between text-xs text-amber-800 font-bold">
                  <span>Chapter {ch.chapterNumber}</span>
                  <span className="text-rose-700">Click for Heart Reaction ❤️</span>
                </div>
              </div>

            </section>
          ))}
        </div>

      </div>

    </div>
  );
};
