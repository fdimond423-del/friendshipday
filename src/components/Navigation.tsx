import React, { useState } from 'react';
import { CHAPTERS } from '../data/chapters';
import { PersonalizationBar } from './PersonalizationBar';
import { BookOpen, ChevronDown, Heart, Sparkles } from 'lucide-react';

interface NavigationProps {
  yourName: string;
  setYourName: (name: string) => void;
  friendName: string;
  setFriendName: (name: string) => void;
  currentChapterId: number;
}

export const Navigation: React.FC<NavigationProps> = ({
  yourName,
  setYourName,
  friendName,
  setFriendName,
  currentChapterId,
}) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const currentChapter = CHAPTERS.find((c) => c.chapterNumber === currentChapterId) || CHAPTERS[0];

  const scrollToChapter = (chNum: number) => {
    const el = document.getElementById(`chapter-${chNum}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  return (
    <header className="fixed top-4 left-0 right-0 z-40 px-4 sm:px-8 flex items-center justify-between pointer-events-none max-w-7xl mx-auto">
      
      {/* Dynamic Island Brand Pill */}
      <div className="pointer-events-auto flex items-center gap-3 px-4 py-2 rounded-full glass-panel-ultra border border-white/20 shadow-2xl text-white">
        <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-rose-500 to-amber-400 flex items-center justify-center shadow-lg">
          <Heart className="w-4 h-4 text-white fill-current animate-pulse" />
        </div>
        <div className="flex flex-col">
          <span className="text-xs font-bold font-cartoon tracking-wider text-amber-300">
            THE FRIENDSHIP CHRONICLES
          </span>
          <span className="text-[10px] text-slate-400 font-medium">
            Ch {currentChapterId} of 14 • {currentChapter.title}
          </span>
        </div>
      </div>

      {/* Center Personalization Badge */}
      <div className="pointer-events-auto hidden md:block">
        <PersonalizationBar
          yourName={yourName}
          setYourName={setYourName}
          friendName={friendName}
          setFriendName={setFriendName}
        />
      </div>

      {/* Chapters Quick Jump Drawer Button */}
      <div className="pointer-events-auto relative">
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="flex items-center gap-2.5 px-5 py-2.5 rounded-full glass-panel-ultra text-white border border-white/20 shadow-2xl hover:border-amber-400/50 transition-all cursor-pointer text-xs font-bold font-cartoon"
        >
          <BookOpen className="w-4 h-4 text-amber-300" />
          <span>CHAPTERS (14)</span>
          <ChevronDown className={`w-3.5 h-3.5 text-slate-400 transition-transform duration-300 ${isMenuOpen ? 'rotate-180' : ''}`} />
        </button>

        {/* Dropdown Menu */}
        {isMenuOpen && (
          <div className="absolute right-0 top-14 w-72 max-h-96 overflow-y-auto bg-slate-950/95 border border-white/20 rounded-3xl p-3 shadow-2xl backdrop-blur-2xl z-50 text-white animate-fade-in">
            <div className="px-3 py-2 text-[11px] font-bold uppercase tracking-widest text-amber-300 border-b border-white/10 flex items-center justify-between">
              <span>Select Chapter</span>
              <Sparkles className="w-3.5 h-3.5 text-rose-400" />
            </div>
            <div className="py-2 flex flex-col gap-1">
              {CHAPTERS.map((ch) => (
                <button
                  key={ch.id}
                  onClick={() => scrollToChapter(ch.chapterNumber)}
                  className={`w-full text-left px-3 py-2.5 rounded-xl text-xs font-medium transition-all flex items-center justify-between ${
                    currentChapterId === ch.chapterNumber
                      ? 'bg-gradient-to-r from-rose-500/30 to-amber-500/30 text-amber-200 font-bold border border-amber-400/40 shadow-md'
                      : 'text-slate-300 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  <span className="truncate font-cartoon">
                    Ch {ch.chapterNumber}: {ch.title}
                  </span>
                  <span className="text-[10px] bg-white/10 px-2 py-0.5 rounded-full text-slate-400 shrink-0 ml-1">
                    {ch.emotion.split(' ')[0]}
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

    </header>
  );
};
