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
    }, 35);

    return () => clearInterval(interval);
  }, []);

  const handleStart = () => {
    // Unmute & play audio
    const audioTags = document.querySelectorAll('audio');
    audioTags.forEach((audio) => {
      audio.volume = 1.0;
      audio.play().catch(console.error);
    });

    onStart();
  };

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-gradient-to-br from-slate-950 via-purple-950 to-indigo-950 text-white overflow-hidden p-6 select-none">
      
      {/* Background Animated Gradient Glowing Orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-rose-500/25 rounded-full blur-[120px] animate-pulse-glow" />
        <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-purple-500/25 rounded-full blur-[120px] animate-pulse-glow" style={{ animationDelay: '1.5s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] h-[650px] bg-amber-500/15 rounded-full blur-[140px]" />
      </div>

      <div className="relative z-10 max-w-2xl w-full text-center flex flex-col items-center">
        
        {/* Animated Vinyl Record & Cartoon Heart Graphic */}
        <div 
          onClick={handleStart}
          className="relative mb-8 transform hover:scale-105 transition-transform duration-500 cursor-pointer group"
        >
          <div className="w-36 h-36 sm:w-44 sm:h-44 rounded-full bg-gradient-to-tr from-rose-500 via-purple-500 to-amber-400 p-1.5 shadow-[0_0_50px_rgba(244,63,94,0.5)] animate-pulse">
            <div className="w-full h-full rounded-full bg-slate-950 flex items-center justify-center relative overflow-hidden">
              
              {/* Spinning Vinyl Disc */}
              <Disc className="w-24 h-24 text-rose-500/50 animate-spin-slow absolute" />
              
              {/* Heart Icon in Center */}
              <Heart className="w-16 h-16 text-rose-400 fill-rose-500/40 animate-bounce relative z-10 drop-shadow-xl" />
              
              <Sparkles className="absolute top-4 right-4 w-6 h-6 text-amber-300 animate-twinkle" />
              <Stars className="absolute bottom-4 left-4 w-6 h-6 text-sky-300 animate-twinkle" style={{ animationDelay: '1s' }} />
            </div>
          </div>

          {/* Music Song Badge */}
          <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 px-4 py-1.5 rounded-full bg-gradient-to-r from-rose-500 to-amber-500 text-slate-950 font-cartoon font-bold text-xs tracking-wider uppercase shadow-xl border border-white/30 flex items-center gap-1.5">
            <Volume2 className="w-4 h-4 animate-bounce text-slate-950" />
            Die With A Smile Song
          </div>
        </div>

        {/* Website Main Title */}
        <h1 className="text-4xl sm:text-6xl font-bold font-cartoon tracking-wide bg-clip-text text-transparent bg-gradient-to-r from-amber-300 via-rose-300 to-purple-200 mb-2 drop-shadow-2xl">
          THE FRIENDSHIP CHRONICLES
        </h1>

        <p className="text-xs sm:text-sm font-bold tracking-widest text-rose-300 uppercase mb-8 flex items-center justify-center gap-2 font-cartoon">
          <Compass className="w-4 h-4 text-amber-300 animate-spin-slow" />
          Created by Fenil Limbachiya
        </p>

        {/* Signature Opening Quote Box */}
        <div className="glass-panel-ultra p-6 sm:p-8 rounded-3xl mb-8 border-2 border-amber-400/40 shadow-2xl relative max-w-lg w-full backdrop-blur-xl">
          <span className="text-5xl font-script text-amber-300 absolute -top-5 left-4">“</span>
          <p className="text-base sm:text-xl italic font-light text-slate-100 leading-relaxed px-3">
            Some people enter our lives for a moment. True friends stay forever.
          </p>
          <span className="text-5xl font-script text-amber-300 absolute -bottom-9 right-4">”</span>
        </div>

        {/* Loading Progress Bar or Enter Button */}
        {!isLoaded ? (
          <div className="w-full max-w-md flex flex-col items-center gap-3">
            <div className="w-full h-4 bg-slate-950/90 rounded-full overflow-hidden p-0.5 border border-white/20 shadow-inner">
              <div
                className="h-full bg-gradient-to-r from-rose-500 via-purple-500 to-amber-400 rounded-full transition-all duration-200 ease-out shadow-lg"
                style={{ width: `${progress}%` }}
              />
            </div>
            <span className="text-xs font-bold text-slate-200 tracking-wider font-cartoon">
              LOADING PRESENTATION EXPERIENCE... {progress}%
            </span>
          </div>
        ) : (
          <button
            onClick={handleStart}
            className="group relative inline-flex items-center justify-center px-10 py-4 text-xl font-bold font-cartoon text-slate-950 bg-gradient-to-r from-amber-300 via-rose-400 to-pink-500 rounded-full shadow-[0_0_50px_rgba(244,63,94,0.6)] hover:shadow-[0_0_70px_rgba(244,63,94,0.9)] transform hover:scale-105 active:scale-95 transition-all duration-300 cursor-pointer overflow-hidden border-2 border-white/50"
          >
            <span className="absolute inset-0 bg-white/40 transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
            <Play className="w-6 h-6 mr-3 fill-current text-slate-950 group-hover:scale-125 transition-transform" />
            <span>ENTER EXPERIENCE & PLAY SONG</span>
            <Volume2 className="w-5 h-5 ml-3 text-slate-900 animate-bounce" />
          </button>
        )}

      </div>
    </div>
  );
};
