import React, { useState, useEffect } from 'react';
import { Play, Sparkles, Stars, Volume2, Disc, Heart, Compass, User } from 'lucide-react';
import { sfx } from '../utils/sfxEngine';

interface LoadingScreenProps {
  yourName: string;
  setYourName: (name: string) => void;
  friendName: string;
  setFriendName: (name: string) => void;
  onStart: () => void;
}

export const LoadingScreen: React.FC<LoadingScreenProps> = ({
  yourName,
  setYourName,
  friendName,
  setFriendName,
  onStart,
}) => {
  const [progress, setProgress] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);
  const [inputYourName, setInputYourName] = useState(yourName);
  const [inputFriendName, setInputFriendName] = useState(friendName);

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

  const handleStart = (e: React.FormEvent) => {
    e.preventDefault();
    sfx.playHeartSFX();

    // Save names
    setYourName(inputYourName.trim() || 'Fenil');
    setFriendName(inputFriendName.trim() || 'Rahul');

    // Play background audio
    const audioTags = document.querySelectorAll('audio');
    audioTags.forEach((audio) => {
      audio.volume = 1.0;
      audio.play().catch(console.error);
    });

    onStart();
  };

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-gradient-to-br from-slate-950 via-purple-950 to-slate-950 text-white overflow-y-auto p-6 select-none">
      
      {/* Background Animated Gradient Glowing Orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-rose-500/25 rounded-full blur-[120px] animate-pulse-glow" />
        <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-purple-500/25 rounded-full blur-[120px] animate-pulse-glow" style={{ animationDelay: '1.5s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] h-[650px] bg-amber-500/15 rounded-full blur-[140px]" />
      </div>

      <div className="relative z-10 max-w-2xl w-full text-center flex flex-col items-center my-auto">
        
        {/* Animated Vinyl Record Graphic */}
        <div className="relative mb-6 transform hover:scale-105 transition-transform duration-500 cursor-pointer">
          <div className="w-32 h-32 sm:w-40 sm:h-40 rounded-full bg-gradient-to-tr from-rose-500 via-purple-500 to-amber-400 p-1 shadow-[0_0_50px_rgba(244,63,94,0.5)] animate-pulse">
            <div className="w-full h-full rounded-full bg-slate-950 flex items-center justify-center relative overflow-hidden">
              <Disc className="w-20 h-20 text-rose-500/50 animate-spin-slow absolute" />
              <Heart className="w-14 h-14 text-rose-400 fill-rose-500/40 animate-bounce relative z-10 drop-shadow-xl" />
              <Sparkles className="absolute top-3 right-3 w-5 h-5 text-amber-300 animate-twinkle" />
              <Stars className="absolute bottom-3 left-3 w-5 h-5 text-sky-300 animate-twinkle" style={{ animationDelay: '1s' }} />
            </div>
          </div>

          <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-rose-500 to-amber-500 text-slate-950 font-cartoon font-bold text-xs tracking-wider uppercase shadow-xl border border-white/30 flex items-center gap-1.5 whitespace-nowrap">
            <Volume2 className="w-3.5 h-3.5 animate-bounce" />
            Die With A Smile Song
          </div>
        </div>

        {/* Website Main Title */}
        <h1 className="text-3xl sm:text-5xl font-bold font-cartoon tracking-wide bg-clip-text text-transparent bg-gradient-to-r from-amber-200 via-rose-300 to-purple-200 mb-2 drop-shadow-2xl">
          THE FRIENDSHIP CHRONICLES
        </h1>

        <p className="text-xs sm:text-sm font-bold tracking-widest text-rose-300 uppercase mb-6 flex items-center justify-center gap-2 font-cartoon">
          <Compass className="w-4 h-4 text-amber-300 animate-spin-slow" />
          Created by Fenil Limbachiya
        </p>

        {/* Name Personalization Card on Loading Screen */}
        <form onSubmit={handleStart} className="glass-panel-ultra p-6 sm:p-8 rounded-3xl mb-6 border-2 border-amber-400/40 shadow-2xl relative max-w-lg w-full backdrop-blur-xl text-left">
          
          <div className="flex items-center gap-2 mb-4 text-amber-300 font-cartoon font-bold text-sm border-b border-white/10 pb-2">
            <Sparkles className="w-4 h-4 text-rose-400 animate-pulse" />
            <span>Enter Names to Personalize Your Story</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
            <div>
              <label className="text-xs font-bold text-slate-300 mb-1 block uppercase tracking-wider font-cartoon">
                Your Name:
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-amber-400 absolute left-3 top-3" />
                <input
                  type="text"
                  value={inputYourName}
                  onChange={(e) => setInputYourName(e.target.value)}
                  placeholder="e.g. Fenil"
                  className="w-full bg-slate-900/90 border border-slate-700 rounded-xl py-2.5 pl-10 pr-3 text-sm text-white font-semibold focus:outline-none focus:border-amber-400 shadow-inner"
                  maxLength={20}
                  required
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-bold text-slate-300 mb-1 block uppercase tracking-wider font-cartoon">
                Friend's Name:
              </label>
              <div className="relative">
                <Heart className="w-4 h-4 text-rose-400 absolute left-3 top-3" />
                <input
                  type="text"
                  value={inputFriendName}
                  onChange={(e) => setInputFriendName(e.target.value)}
                  placeholder="e.g. Rahul"
                  className="w-full bg-slate-900/90 border border-slate-700 rounded-xl py-2.5 pl-10 pr-3 text-sm text-white font-semibold focus:outline-none focus:border-rose-400 shadow-inner"
                  maxLength={20}
                  required
                />
              </div>
            </div>
          </div>

          {/* Loading Progress Bar or Enter Button */}
          {!isLoaded ? (
            <div className="w-full flex flex-col items-center gap-2 mt-2">
              <div className="w-full h-3 bg-slate-950/90 rounded-full overflow-hidden p-0.5 border border-white/20 shadow-inner">
                <div
                  className="h-full bg-gradient-to-r from-rose-500 via-purple-500 to-amber-400 rounded-full transition-all duration-200 ease-out shadow-lg"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <span className="text-[11px] font-bold text-slate-300 tracking-wider font-cartoon text-center block">
                LOADING STORYBOOK... {progress}%
              </span>
            </div>
          ) : (
            <button
              type="submit"
              className="w-full group relative inline-flex items-center justify-center px-8 py-3.5 text-lg font-bold font-cartoon text-slate-950 bg-gradient-to-r from-amber-300 via-rose-400 to-pink-500 rounded-2xl shadow-[0_0_40px_rgba(244,63,94,0.5)] hover:shadow-[0_0_60px_rgba(244,63,94,0.8)] transform hover:scale-[1.02] active:scale-95 transition-all duration-300 cursor-pointer overflow-hidden border-2 border-white/40"
            >
              <span className="absolute inset-0 bg-white/40 transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
              <Play className="w-5 h-5 mr-2.5 fill-current text-slate-950 group-hover:scale-125 transition-transform" />
              <span>START {inputYourName.toUpperCase()} & {inputFriendName.toUpperCase()}'S STORY</span>
              <Sparkles className="w-4 h-4 ml-2 text-slate-900 animate-bounce" />
            </button>
          )}

        </form>

        {/* Signature Quote */}
        <p className="text-xs sm:text-sm italic font-light text-slate-300 leading-relaxed max-w-md">
          "Some people enter our lives for a moment. True friends stay forever."
        </p>

      </div>
    </div>
  );
};
