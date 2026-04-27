import React from "react";
import { Play, Pause, SkipForward, SkipBack, BarChart2 } from "lucide-react";
import { Track } from "../types";

interface PlayerFooterProps {
  currentTrack: Track;
  isPlaying: boolean;
  onTogglePlay: () => void;
  onNext: () => void;
  onPrev: () => void;
  currentTime: number;
}

export default function PlayerFooter({ currentTrack, isPlaying, onTogglePlay, onNext, onPrev, currentTime }: PlayerFooterProps) {
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  const progress = (currentTime / currentTrack.duration) * 100;

  return (
    <footer className="h-24 bg-bg-card border-t border-zinc-800 flex items-center px-10 gap-12 relative z-20">
      {/* Current Info */}
      <div className="w-64 flex items-center gap-4">
        <div className="w-12 h-12 bg-zinc-900 border border-primary/20 rounded-sm flex-shrink-0 flex items-center justify-center overflow-hidden">
            <img src={currentTrack.coverUrl} className="w-full h-full object-cover opacity-60 mix-blend-screen" alt="" />
        </div>
        <div className="overflow-hidden">
          <div className="text-xs font-bold text-white truncate">{currentTrack.title}</div>
          <div className="text-[10px] text-zinc-500 uppercase tracking-tight font-mono">{currentTrack.artist}</div>
        </div>
      </div>

      {/* Controls */}
      <div className="flex-1 flex flex-col items-center gap-3">
        <div className="flex items-center gap-8">
          <button onClick={onPrev} className="text-zinc-500 hover:text-white transition-colors">
            <SkipBack size={18} />
          </button>
          <button 
            onClick={onTogglePlay}
            className="w-12 h-12 rounded-full border-2 border-primary flex items-center justify-center text-primary bg-primary/10 hover:bg-primary hover:text-black transition-all group"
          >
            {isPlaying ? (
              <Pause fill="currentColor" size={20} />
            ) : (
              <Play fill="currentColor" size={20} className="translate-x-0.5" />
            )}
          </button>
          <button onClick={onNext} className="text-zinc-500 hover:text-white transition-colors">
            <SkipForward size={18} />
          </button>
        </div>
        <div className="w-full max-w-xl flex items-center gap-4">
          <span className="text-[9px] font-mono text-zinc-500">{formatTime(currentTime)}</span>
          <div className="flex-1 h-1 bg-zinc-800 rounded-full overflow-hidden">
            <div className="h-full bg-primary emerald-glow" style={{ width: `${progress}%` }} />
          </div>
          <span className="text-[9px] font-mono text-zinc-500">{formatTime(currentTrack.duration)}</span>
        </div>
      </div>

      {/* Visualizer Mini */}
      <div className="w-64 flex justify-end items-center gap-1.5 opacity-50">
        {[2, 5, 8, 10, 7, 4, 3].map((h, i) => (
           <div 
            key={i} 
            className="w-1 bg-primary rounded-t-sm" 
            style={{ 
              height: isPlaying ? `${h * 3}px` : "4px",
              opacity: 0.3 + (i * 0.1),
              transition: "height 0.2s ease"
            }} 
           />
        ))}
        <BarChart2 size={16} className="text-primary ml-2 mb-1" />
      </div>
    </footer>
  );
}
