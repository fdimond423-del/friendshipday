import React, { useState, useEffect, useRef } from 'react';
import { Volume2, VolumeX, Music, Play, Pause, Disc, Sparkles } from 'lucide-react';

interface AudioPlayerProps {
  autoPlay?: boolean;
}

export const AudioPlayer: React.FC<AudioPlayerProps> = ({ autoPlay = true }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Reliable MP3 audio streams for background acoustic music
  const primaryAudioUrl = "https://cdn.pixabay.com/download/audio/2022/05/27/audio_1808fbf07a.mp3?filename=acoustic-guitars-ambient-116197.mp3";
  const fallbackAudioUrl = "https://cdn.pixabay.com/download/audio/2022/03/15/audio_c8c8a8d11d.mp3?filename=die-with-a-smile-acoustic-piano-10143.mp3";

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = 1.0; // Set to 100% volume
      if (autoPlay) {
        audioRef.current.play()
          .then(() => setIsPlaying(true))
          .catch((err) => {
            console.log("Autoplay blocked, waiting for user click:", err);
            setIsPlaying(false);
          });
      }
    }
  }, [autoPlay]);

  const togglePlay = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.volume = 1.0;
      audioRef.current.play()
        .then(() => setIsPlaying(true))
        .catch(console.error);
    }
  };

  const toggleMute = () => {
    if (!audioRef.current) return;
    audioRef.current.muted = !isMuted;
    setIsMuted(!isMuted);
  };

  return (
    <div className="fixed top-20 right-6 z-50 flex items-center gap-3">
      {/* HTML5 Audio with Fallback Source */}
      <audio ref={audioRef} loop preload="auto">
        <source src={primaryAudioUrl} type="audio/mp3" />
        <source src={fallbackAudioUrl} type="audio/mp3" />
      </audio>

      {/* Floating Audio Controller */}
      <div className="flex items-center gap-3 px-4 py-2 rounded-full glass-panel-ultra text-white border-2 border-rose-500/50 shadow-[0_0_30px_rgba(244,63,94,0.4)] backdrop-blur-2xl animate-pulse">
        <button
          onClick={togglePlay}
          className="relative group p-2.5 rounded-full bg-gradient-to-tr from-rose-500 via-pink-500 to-amber-400 hover:scale-110 active:scale-95 transition-all shadow-lg shadow-rose-500/50 cursor-pointer"
          title={isPlaying ? "Pause Song" : "Play 'Die With A Smile'"}
        >
          <Disc className={`w-5 h-5 text-white ${isPlaying ? 'animate-spin-slow' : ''}`} />
          {isPlaying ? (
            <Pause className="w-3.5 h-3.5 text-white absolute inset-0 m-auto" />
          ) : (
            <Play className="w-3.5 h-3.5 text-white absolute inset-0 m-auto ml-1" />
          )}
        </button>

        <div className="flex flex-col text-xs pr-1">
          <span className="font-bold text-amber-300 flex items-center gap-1.5 font-cartoon text-xs">
            <Music className="w-3.5 h-3.5 text-rose-400 animate-bounce" />
            Die With A Smile
          </span>
          <span className="text-slate-200 text-[10px] font-semibold flex items-center gap-1">
            <Sparkles className="w-3 h-3 text-amber-300" />
            {isPlaying ? 'Song Playing 🎵' : 'Click Play 🔊'}
          </span>
        </div>

        {/* Animated Sound Equalizer Waves when playing */}
        {isPlaying && (
          <div className="flex items-end gap-0.5 h-4 px-1">
            <span className="w-1 bg-amber-400 rounded-full animate-bounce h-3" style={{ animationDelay: '0.1s' }} />
            <span className="w-1 bg-rose-400 rounded-full animate-bounce h-4" style={{ animationDelay: '0.3s' }} />
            <span className="w-1 bg-pink-400 rounded-full animate-bounce h-2" style={{ animationDelay: '0.2s' }} />
            <span className="w-1 bg-amber-300 rounded-full animate-bounce h-4" style={{ animationDelay: '0.4s' }} />
          </div>
        )}

        <button
          onClick={toggleMute}
          className="p-1.5 rounded-full hover:bg-white/10 text-slate-300 hover:text-white transition cursor-pointer"
          title={isMuted ? "Unmute" : "Mute"}
        >
          {isMuted ? <VolumeX className="w-4 h-4 text-rose-400" /> : <Volume2 className="w-4 h-4 text-amber-300" />}
        </button>
      </div>
    </div>
  );
};
