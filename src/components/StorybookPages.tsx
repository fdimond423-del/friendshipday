import React from 'react';
import type { Chapter } from '../data/chapters';
import { CHAPTERS } from '../data/chapters';
import { CanvasParticles } from './CanvasParticles';
import { Sparkles, Heart, BookOpen, Sun, Moon, Award, Bookmark } from 'lucide-react';
import confetti from 'canvas-confetti';
import { sfx } from '../utils/sfxEngine';

interface StorybookPagesProps {
  yourName: string;
  friendName: string;
  currentChapterId: number;
}

export const StorybookPages: React.FC<StorybookPagesProps> = ({
  yourName,
  friendName,
  currentChapterId,
}) => {
  const getPersonalizedQuote = (quote: string) => {
    return quote.replace(/we/gi, `${yourName} & ${friendName}`);
  };

  const handlePageClick = () => {
    sfx.playHeartSFX();
    confetti({
      particleCount: 40,
      spread: 60,
      origin: { y: 0.5 }
    });
  };

  return (
    <div className="relative min-h-screen w-full bg-slate-950 text-white select-none py-12 px-4 sm:px-8">
      
      {/* Background Ambient Particles */}
      <CanvasParticles type="fireflies" />

      {/* Main Single Open Storybook Container */}
      <div className="max-w-5xl mx-auto bg-gradient-to-br from-amber-50 via-amber-100 to-amber-50 rounded-[40px] border-8 border-amber-800 shadow-[0_30px_100px_rgba(0,0,0,0.8)] text-slate-900 overflow-hidden relative">
        
        {/* Book Ribbon Bookmark */}
        <div className="absolute top-0 right-12 w-8 h-36 bg-rose-600 shadow-lg z-30 rounded-b-md flex items-end justify-center pb-2">
          <Bookmark className="w-5 h-5 text-amber-200 fill-amber-200" />
        </div>

        {/* Book Center Binding Line */}
        <div className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-4 bg-amber-900/20 blur-[1px] pointer-events-none hidden md:block" />

        {/* Storybook Inner Header */}
        <div className="p-8 sm:p-12 border-b-2 border-dashed border-amber-300 text-center relative z-20 bg-white/60">
          <span className="text-xs font-bold font-cartoon uppercase tracking-widest text-amber-800">
            FRIENDSHIP DAY STORYBOOK
          </span>
          <h2 className="text-3xl sm:text-5xl font-bold font-cartoon text-amber-950 mt-1 mb-2">
            The Friendship Chronicles
          </h2>
          <p className="text-sm font-semibold text-rose-800">
            Dedicated to <span className="font-cartoon text-amber-950 font-bold">{yourName} & {friendName}</span> • Created by Fenil Limbachiya
          </p>
        </div>

        {/* 14 Sequential Storybook Pages */}
        <div className="divide-y-2 divide-dashed divide-amber-300/80">
          {CHAPTERS.map((ch: Chapter) => (
            <section
              key={ch.id}
              id={`chapter-${ch.chapterNumber}`}
              className="p-6 sm:p-14 flex flex-col items-center text-center relative overflow-hidden group transition-colors duration-500"
            >
              {/* Slide / Page Header Badge */}
              <div className="flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-200/90 text-amber-950 border border-amber-400 text-xs font-bold font-cartoon uppercase tracking-wider mb-4 shadow">
                <Award className="w-4 h-4 text-rose-600" />
                <span>PAGE {ch.chapterNumber} OF 14</span>
                <span className="text-amber-700">•</span>
                <span className="text-rose-800">{ch.emotion}</span>
              </div>

              {/* Page Chapter Title */}
              <h3 className="text-3xl sm:text-5xl font-bold font-cartoon text-amber-950 mb-2">
                {ch.title}
              </h3>

              <p className="text-base sm:text-xl font-medium text-amber-900 italic mb-8 max-w-xl">
                "{ch.subtitle}"
              </p>

              {/* Cartoon Artwork Illustration Card */}
              <div
                onClick={handlePageClick}
                onMouseEnter={() => sfx.playClickSFX()}
                className="relative w-full max-w-2xl bg-white p-6 sm:p-8 rounded-3xl border-4 border-amber-400 shadow-2xl text-left cursor-pointer transform hover:scale-[1.01] transition-transform duration-300 group/card"
              >
                {/* Decorative Paper Tape Corner */}
                <div className="absolute -top-3 -left-3 w-12 h-6 bg-amber-200/80 rotate-[-12deg] shadow-md border border-amber-400/50" />

                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-bold font-cartoon text-amber-900 flex items-center gap-1.5">
                    <Heart className="w-4 h-4 text-rose-500 fill-current" />
                    {yourName} & {friendName}
                  </span>
                  <Sparkles className="w-4 h-4 text-amber-500 animate-twinkle" />
                </div>

                {/* Main Story Dialogue */}
                <p className="text-lg sm:text-2xl font-medium text-slate-900 leading-relaxed font-sans">
                  "{getPersonalizedQuote(ch.storyQuote)}"
                </p>

                <div className="mt-4 pt-3 border-t border-amber-100 flex items-center justify-between text-xs text-amber-800 font-semibold">
                  <span>Chapter {ch.chapterNumber}</span>
                  <span className="text-rose-700 font-bold">Tap for Heart Reaction ❤️</span>
                </div>
              </div>

            </section>
          ))}
        </div>

      </div>

    </div>
  );
};
