import React from "react";
import { Track, TRACKS } from "../types";

interface PlaylistSidebarProps {
  currentTrackIndex: number;
  onTrackSelect: (index: number) => void;
  isPlaying: boolean;
}

export default function PlaylistSidebar({ currentTrackIndex, onTrackSelect, isPlaying }: PlaylistSidebarProps) {
  return (
    <aside className="w-72 border-r border-zinc-800 bg-bg-side p-6 flex flex-col h-full overflow-y-auto">
      <h2 className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest mb-6 px-1">Playlist / Neural_Cache</h2>
      <div className="space-y-4">
        {TRACKS.map((track, index) => {
          const isActive = currentTrackIndex === index;
          return (
            <div
              key={track.id}
              onClick={() => onTrackSelect(index)}
              className={`group p-3 rounded-lg border transition-all cursor-pointer ${
                isActive 
                  ? "bg-primary/10 border-primary/30" 
                  : "bg-transparent border-transparent hover:bg-zinc-800/30"
              }`}
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-zinc-900 rounded flex items-center justify-center relative overflow-hidden">
                  {isActive && isPlaying ? (
                    <div className="flex gap-0.5 items-end h-4">
                      {[0.5, 0.8, 0.6].map((h, i) => (
                        <div 
                          key={i} 
                          className="w-1 bg-primary animate-pulse" 
                          style={{ height: `${h * 100}%`, animationDelay: `${i * 0.2}s` }} 
                        />
                      ))}
                    </div>
                  ) : (
                    <span className={`text-[10px] font-mono ${isActive ? "text-primary" : "text-zinc-600"}`}>
                      {index + 1 < 10 ? `0${index + 1}` : index + 1}
                    </span>
                  )}
                </div>
                <div>
                  <div className={`text-xs font-bold ${isActive ? "text-primary" : "text-zinc-300"}`}>
                    {track.title}
                  </div>
                  <div className="text-[10px] text-zinc-500 font-mono uppercase tracking-tighter">
                    {track.artist}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-auto pt-8">
        <div className="h-32 w-full bg-zinc-900/50 rounded-lg border border-zinc-800 flex items-center justify-center overflow-hidden relative">
          <svg className="absolute bottom-0 left-0 w-full opacity-20" height="60" width="100%" preserveAspectRatio="none">
            <path d="M0 60 L0 30 Q 30 10, 60 30 T 120 30 T 180 30 T 240 30 T 300 30 L 300 60 Z" fill="#10b981" stroke="none"></path>
          </svg>
          <div className="flex flex-col items-center z-10">
            <div className={`w-2 h-2 rounded-full mb-2 ${isPlaying ? "bg-primary animate-pulse" : "bg-zinc-700"}`} />
            <span className="text-[9px] font-mono text-zinc-500 tracking-[0.3em] uppercase">Freq_Oscillator</span>
          </div>
        </div>
      </div>
    </aside>
  );
}
