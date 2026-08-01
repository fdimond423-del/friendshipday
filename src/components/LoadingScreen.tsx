import React, { useState, useEffect } from 'react';
import { Play, Sparkles, Stars, Volume2, Disc, Heart, Compass } from 'lucide-react';

interface LoadingScreenProps {
  onStart: () => void;
}

export const LoadingScreen: React.FC<LoadingScreenProps> = ({ onStart }) => {
  const [progress, setProgress] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsLoaded(true);
          return 100;
        }
        return prev + 5;
      });
    }, 40);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-gradient-to-br from-slate-950 via-purple-950 to-indigo-950 text-white overflow-hidden p-6 select-none">
      
      {/* Background Animated Gradient Glowing Orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-rose-500/20 rounded-full blur-[120px] animate-pulse-glow" />
        <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-purple-500/20 rounded-full blur-[120px] animate-pulse-glow" style={{ animationDelay: '1.5s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-amber-500/10 rounded-full blur-[140px]" />
      </div>

      <div className="relative z-10 max-w-2xl w-full text-center flex flex-col items-center">
        
        {/* Animated Vinyl Record & Cartoon Heart Graphic */}
        <div className="relative mb-8 transform hover:scale-105 transition-transform duration-500 cursor-pointer">
          <div className="w-36 h-36 sm:w-44 sm:h-44 rounded-full bg-gradient-to-tr from-rose-500 via-purple-500 to-amber-400 p-1.5 shadow-2xl shadow-rose-500/40 animate-pulse">
            <div className="w-full h-full rounded-full bg-slate-950 flex items-center justify-center relative overflow-hidden">
              
              {/* Spinning Vinyl Disc */}
              <Disc className="w-24 h-24 text-rose-500/40 animate-spin-slow absolute" />
              
              {/* Heart Icon in Center */}
              <Heart className="w-16 h-16 text-rose-400 fill-rose-500/30 animate-bounce relative z-10 drop-shadow-lg" />
              
              <Sparkles className="absolute top-4 right-4 w-6 h-6 text-amber-300 animate-twinkle" />
              <Stars className="absolute bottom-4 left-4 w-6 h-6 text-sky-300 animate-twinkle" style={{ animationDelay: '1s' }} />
            </div>
          </div>

          {/* Music Song Badge */}
          <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-rose-500/90 text-white text-[11px] font-bold tracking-wider uppercase shadow-lg backdrop-blur-md border border-white/20 flex items-center gap-1.5">
            <Volume2 className="w-3.5 h-3.5 animate-pulse" />
            Die With A Smile
          </div>
        </div>

        {/* Website Main Title */}
        <h1 className="text-4xl sm:text-6xl font-bold font-cartoon tracking-wide bg-clip-text text-transparent bg-gradient-to-r from-amber-300 via-rose-300 to-purple-200 mb-2 drop-shadow-lg">
          THE FRIENDSHIP CHRONICLES
        </h1>

        <p className="text-xs sm:text-sm font-semibold tracking-widest text-rose-300 uppercase mb-8 flex items-center justify-center gap-2">
          <Compass className="w-4 h-4 text-amber-300 animate-spin-slow" />
          Created by Fenil Limbachiya
        </p>

        {/* Signature Opening Quote Box */}
        <div className="glass-panel p-6 sm:p-8 rounded-3xl mb-8 border border-white/20 shadow-2xl relative max-w-lg w-full backdrop-blur-xl">
          <span className="text-5xl font-script text-amber-300 absolute -top-5 left-4">“</span>
          <p className="text-base sm:text-xl italic font-light text-slate-100 leading-relaxed px-3">
            Some people enter our lives for a moment. True friends stay forever.
          </p>
          <span className="text-5xl font-script text-amber-300 absolute -bottom-9 right-4">”</span>
        </div>

        {/* Loading Progress Bar or Enter Button */}
        {!isLoaded ? (
          <div className="w-full max-w-md flex flex-col items-center gap-3">
            <div className="w-full h-3.5 bg-slate-900/90 rounded-full overflow-hidden p-0.5 border border-white/10 shadow-inner">
              <div
                className="h-full bg-gradient-to-r from-rose-500 via-purple-500 to-amber-400 rounded-full transition-all duration-300 ease-out shadow-lg"
                style={{ width: `${progress}%` }}
              />
            </div>
            <span className="text-xs font-bold text-slate-300 tracking-wider font-cartoon">
              LOADING CARTOON STORY EXPERIENCE... {progress}%
            </span>
          </div>
        ) : (
          <button
            onClick={onStart}
            className="group relative inline-flex items-center justify-center px-9 py-4 text-lg font-bold font-cartoon text-slate-950 bg-gradient-to-r from-amber-300 via-rose-400 to-pink-500 rounded-full shadow-2xl shadow-rose-500/60 hover:shadow-rose-500/90 transform hover:-translate-y-1 active:translate-y-0 transition-all duration-300 cursor-pointer overflow-hidden border-2 border-white/40"
          >
            <span className="absolute inset-0 bg-white/30 transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
            <Play className="w-5 h-5 mr-3 fill-current text-slate-950 group-hover:scale-125 transition-transform" />
            <span>ENTER EXPERIENCE & PLAY SONG</span>
            <Sparkles className="w-4 h-4 ml-3 text-slate-900 animate-spin-slow" />
          </button>
        )}

      </div>
    </div>
  );
};
