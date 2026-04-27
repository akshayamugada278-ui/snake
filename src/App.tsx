import React, { useState, useEffect } from "react";
import SnakeGame from "./components/SnakeGame";
import PlaylistSidebar from "./components/PlaylistSidebar";
import PlayerFooter from "./components/PlayerFooter";
import { TRACKS } from "./types";

export default function App() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);

  const currentTrack = TRACKS[currentTrackIndex];

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isPlaying) {
      interval = setInterval(() => {
        setCurrentTime((t) => {
          if (t >= currentTrack.duration) {
            handleNext();
            return 0;
          }
          return t + 1;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isPlaying, currentTrack]);

  const handleNext = () => {
    setCurrentTrackIndex((i) => (i + 1) % TRACKS.length);
    setCurrentTime(0);
  };

  const handlePrev = () => {
    setCurrentTrackIndex((i) => (i - 1 + TRACKS.length) % TRACKS.length);
    setCurrentTime(0);
  };

  const selectTrack = (index: number) => {
    setCurrentTrackIndex(index);
    setCurrentTime(0);
    setIsPlaying(true);
  };

  return (
    <div className="w-full h-screen bg-bg-deep text-zinc-100 flex flex-col overflow-hidden border-4 border-[#0a0a0a] font-sans">
      {/* Top Header */}
      <header className="h-16 flex items-center justify-between px-8 border-b border-zinc-800 bg-bg-card">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-primary emerald-glow rounded-sm flex items-center justify-center">
            <div className="w-4 h-4 bg-black rounded-full" />
          </div>
          <span className="text-xl font-bold tracking-tighter uppercase text-primary italic">
            Synth-Snake <span className="text-zinc-600 not-italic">v2.0</span>
          </span>
        </div>
        <div className="flex gap-8 text-[11px] font-mono uppercase tracking-[0.2em] text-zinc-500">
          <div className="flex items-center gap-2">
            <span className={`w-2 h-2 rounded-full ${isPlaying ? "bg-primary animate-pulse" : "bg-zinc-700"}`}></span> 
            System Active
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-zinc-700 animate-pulse-soft"></span> 
            {isPlaying ? "Audio_Locked" : "Standby"}
          </div>
        </div>
      </header>

      {/* Main Layout */}
      <main className="flex-1 flex overflow-hidden">
        {/* Left Sidebar */}
        <PlaylistSidebar 
          currentTrackIndex={currentTrackIndex} 
          onTrackSelect={selectTrack} 
          isPlaying={isPlaying} 
        />

        {/* Central Game Zone */}
        <section className="flex-1 bg-black flex flex-col items-center justify-center relative p-8">
            <div className="relative z-10">
              <SnakeGame />
            </div>
            
            {/* Background geometric texture */}
            <div className="absolute inset-0 opacity-[0.02] pointer-events-none">
                <svg width="100%" height="100%">
                    <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                        <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="1"/>
                    </pattern>
                    <rect width="100%" height="100%" fill="url(#grid)" />
                </svg>
            </div>
        </section>

        {/* Right Sidebar */}
        <aside className="w-64 border-l border-zinc-800 bg-bg-side p-6 hidden xl:block overflow-y-auto">
          <h2 className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest mb-6">Global_Rank</h2>
          <div className="space-y-6">
            <div>
              <div className="text-[10px] text-zinc-500 uppercase font-bold mb-2">High_Record</div>
              <div className="text-3xl font-mono text-accent pink-glow-text">01,240</div>
            </div>
            <div className="h-[px] bg-zinc-800" />
            <div className="space-y-4">
              {[
                { name: "PLAYER_X", score: "1,240" },
                { name: "BIT_RUNNER", score: "0,980" },
                { name: "VOID_WALKER", score: "0,820" },
                { name: "NEURAL_LINK", score: "0,740" }
              ].map((p, i) => (
                <div key={i} className="flex justify-between items-center group">
                  <span className="text-[10px] text-zinc-400 font-mono group-hover:text-zinc-200 transition-colors uppercase tracking-widest">
                    {p.name}
                  </span>
                  <span className="text-xs font-mono text-zinc-300">{p.score}</span>
                </div>
              ))}
              <div className="flex justify-between items-center pt-4 border-t border-zinc-800">
                <span className="text-[10px] text-primary font-mono font-bold tracking-tighter uppercase italic">User_Session</span>
                <span className="text-xs font-mono text-primary">SCAN...</span>
              </div>
            </div>
          </div>
        </aside>
      </main>

      {/* Footer Player Controls */}
      <PlayerFooter 
        currentTrack={currentTrack}
        isPlaying={isPlaying}
        onTogglePlay={() => setIsPlaying(!isPlaying)}
        onNext={handleNext}
        onPrev={handlePrev}
        currentTime={currentTime}
      />
    </div>
  );
}
