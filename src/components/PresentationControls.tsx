import React from 'react';
import { Play, Pause, SkipBack, SkipForward, Sparkles, Film } from 'lucide-react';
import { sfx } from '../utils/sfxEngine';

interface PresentationControlsProps {
  isPlaying: boolean;
  onTogglePlay: () => void;
  onPrev: () => void;
  onNext: () => void;
  onSelectChapter: (chId: number) => void;
  currentChapterId: number;
  totalChapters: number;
  progressPercent: number;
}

export const PresentationControls: React.FC<PresentationControlsProps> = ({
  isPlaying,
  onTogglePlay,
  onPrev,
  onNext,
  onSelectChapter,
  currentChapterId,
  totalChapters,
  progressPercent,
}) => {
  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 max-w-xl w-[92%] flex flex-col items-center select-none">
      
      {/* Auto-play Timer Progress Bar */}
      <div className="w-full h-2 bg-slate-950/90 rounded-full overflow-hidden mb-3 border border-white/20 shadow-inner">
        <div
          className="h-full bg-gradient-to-r from-rose-500 via-amber-400 to-purple-500 transition-all duration-150 ease-linear shadow-lg"
          style={{ width: `${progressPercent}%` }}
        />
      </div>

      {/* Presentation Slide Dots Navigation */}
      <div className="flex items-center gap-1.5 mb-3 px-3 py-1 rounded-full glass-panel-ultra border border-white/10 shadow-lg">
        {Array.from({ length: totalChapters }).map((_, idx) => {
          const chNum = idx + 1;
          const isActive = currentChapterId === chNum;
          return (
            <button
              key={chNum}
              onClick={() => {
                sfx.playWhooshSFX();
                onSelectChapter(chNum);
              }}
              className={`transition-all duration-300 rounded-full cursor-pointer ${
                isActive
                  ? 'w-6 h-2 bg-amber-400 shadow-md shadow-amber-400/50'
                  : 'w-2 h-2 bg-white/30 hover:bg-white/70'
              }`}
              title={`Jump to Slide ${chNum}`}
            />
          );
        })}
      </div>

      {/* Floating Presentation Control Dock */}
      <div className="w-full flex items-center justify-between px-5 py-3 rounded-full glass-panel-ultra text-white border border-white/20 shadow-2xl backdrop-blur-2xl">
        
        {/* Slide Counter Badge */}
        <div className="flex items-center gap-2 text-xs font-bold font-cartoon text-amber-300">
          <Film className="w-4 h-4 text-rose-400 animate-pulse" />
          <span>SLIDE {currentChapterId} / {totalChapters}</span>
        </div>

        {/* Playback Controls */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => {
              sfx.playWhooshSFX();
              onPrev();
            }}
            className="p-2 rounded-full hover:bg-white/10 text-slate-300 hover:text-white transition cursor-pointer"
            title="Previous Slide (Left Arrow)"
          >
            <SkipBack className="w-4.5 h-4.5" />
          </button>

          <button
            onClick={() => {
              sfx.playClickSFX();
              onTogglePlay();
            }}
            className="flex items-center gap-2 px-5 py-2 rounded-full bg-gradient-to-r from-rose-500 via-pink-500 to-amber-400 text-slate-950 font-cartoon font-bold text-xs shadow-xl hover:scale-105 transition cursor-pointer"
            title="Toggle Auto Play (Spacebar)"
          >
            {isPlaying ? (
              <>
                <Pause className="w-3.5 h-3.5 fill-current" />
                <span>PAUSE</span>
              </>
            ) : (
              <>
                <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
                <span>AUTO PLAY</span>
              </>
            )}
          </button>

          <button
            onClick={() => {
              sfx.playWhooshSFX();
              onNext();
            }}
            className="p-2 rounded-full hover:bg-white/10 text-slate-300 hover:text-white transition cursor-pointer"
            title="Next Slide (Right Arrow)"
          >
            <SkipForward className="w-4.5 h-4.5" />
          </button>
        </div>

        {/* Keyboard Shortcuts Hint */}
        <div className="hidden md:flex items-center gap-1.5 text-[11px] font-semibold text-rose-300 bg-white/10 px-3 py-1 rounded-full border border-white/15">
          <Sparkles className="w-3.5 h-3.5 text-amber-300" />
          Press ← → or Space
        </div>

      </div>

    </div>
  );
};
