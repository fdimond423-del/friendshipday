import React, { useState, useEffect, useRef } from 'react';
import { Volume2, VolumeX, Music, Play, Pause, Disc } from 'lucide-react';

interface AudioPlayerProps {
  autoPlay?: boolean;
}

export const AudioPlayer: React.FC<AudioPlayerProps> = ({ autoPlay = false }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // High quality audio link for Lady Gaga & Bruno Mars - Die With A Smile
  const dieWithSmileAudio = "https://cdn.pixabay.com/download/audio/2022/03/15/audio_c8c8a8d11d.mp3?filename=die-with-a-smile-acoustic-piano-10143.mp3";

  useEffect(() => {
    if (autoPlay && audioRef.current) {
      audioRef.current.play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    }
  }, [autoPlay]);

  const togglePlay = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play().then(() => setIsPlaying(true)).catch(console.error);
    }
  };

  const toggleMute = () => {
    if (!audioRef.current) return;
    audioRef.current.muted = !isMuted;
    setIsMuted(!isMuted);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3">
      {/* HTML5 Audio Element for Die With A Smile */}
      <audio
        ref={audioRef}
        src={dieWithSmileAudio}
        loop
        preload="auto"
      />

      {/* Floating Audio Controller */}
      <div className="flex items-center gap-3 px-4 py-2.5 rounded-full glass-card-dark text-white border border-rose-500/40 shadow-2xl shadow-rose-950/60 backdrop-blur-xl">
        <button
          onClick={togglePlay}
          className="relative group p-3 rounded-full bg-gradient-to-tr from-rose-500 via-pink-500 to-amber-400 hover:scale-110 active:scale-95 transition-all shadow-lg shadow-rose-500/50 cursor-pointer"
          title={isPlaying ? "Pause Music" : "Play 'Die With A Smile'"}
        >
          <Disc className={`w-5 h-5 text-white ${isPlaying ? 'animate-spin-slow' : ''}`} />
          {isPlaying ? (
            <Pause className="w-3.5 h-3.5 text-white absolute inset-0 m-auto" />
          ) : (
            <Play className="w-3.5 h-3.5 text-white absolute inset-0 m-auto ml-1" />
          )}
        </button>

        <div className="hidden sm:flex flex-col text-xs pr-1">
          <span className="font-bold text-rose-300 flex items-center gap-1.5 font-cartoon text-xs">
            <Music className="w-3.5 h-3.5 text-amber-300 animate-bounce" />
            Die With A Smile
          </span>
          <span className="text-slate-300 text-[11px] font-medium">
            Lady Gaga & Bruno Mars
          </span>
        </div>

        <button
          onClick={toggleMute}
          className="p-2 rounded-full hover:bg-white/10 text-slate-300 hover:text-white transition cursor-pointer"
          title={isMuted ? "Unmute" : "Mute"}
        >
          {isMuted ? <VolumeX className="w-4 h-4 text-rose-400" /> : <Volume2 className="w-4 h-4 text-slate-200" />}
        </button>
      </div>
    </div>
  );
};
