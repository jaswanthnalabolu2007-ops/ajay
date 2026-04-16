/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';
import { Zap } from 'lucide-react';
import { motion } from 'motion/react';

const TRACKS = [
  {
    id: 1,
    title: "Midnight Circuitry",
    artist: "AI Synthesis",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    color: "from-elegant-accent to-blue-600",
    cover: "https://picsum.photos/seed/neon1/300/300"
  },
  {
    id: 2,
    title: "Neon Pulse",
    artist: "Virtual Ghost",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
    color: "from-elegant-secondary to-purple-600",
    cover: "https://picsum.photos/seed/neon2/300/300"
  },
  {
    id: 3,
    title: "Data Stream",
    artist: "Bit-Runner",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
    color: "from-lime-500 to-emerald-600",
    cover: "https://picsum.photos/seed/neon3/300/300"
  }
];

export default function App() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <div className="h-screen w-screen overflow-hidden bg-elegant-bg text-elegant-text font-mono flex flex-col">
      <div className="grid grid-cols-[280px_1fr_200px] grid-rows-[60px_1fr_100px] h-full w-full border-2 border-elegant-border box-border">
        {/* Header */}
        <header className="col-span-3 border-b border-[#333] flex items-center px-6 bg-[#0a0a0c]/90 justify-between">
          <div className="text-xl font-bold text-elegant-accent uppercase tracking-[2px] drop-shadow-[0_0_10px_rgba(0,255,159,0.5)]">
            Synth_Snake v1.0
          </div>
          <div className="text-[12px] text-elegant-muted flex items-center gap-2">
            <Zap size={12} className="text-elegant-accent" />
            NODE_READY // AUDIO_SYNCED
          </div>
        </header>

        {/* Left Sidebar - Playlist */}
        <aside className="row-start-2 border-r border-[#222] p-5 bg-[#080808] overflow-y-auto">
          <div className="text-[10px] text-[#555] uppercase mb-4 tracking-[1px]">Track Selection</div>
          <div className="flex flex-col gap-2">
            {TRACKS.map((track, index) => (
              <div 
                key={track.id}
                onClick={() => {
                  setCurrentTrackIndex(index);
                  setIsPlaying(true);
                }}
                className={`p-3 rounded-sm border border-transparent cursor-pointer transition-all ${
                  currentTrackIndex === index 
                    ? 'bg-elegant-accent/5 border-elegant-accent/20' 
                    : 'hover:bg-white/5'
                }`}
              >
                <div className={`text-[13px] ${currentTrackIndex === index ? 'text-white' : 'text-white/70'}`}>
                  {track.title}
                </div>
                <div className="text-[11px] text-[#777]">{track.artist}</div>
              </div>
            ))}
          </div>
        </aside>

        {/* Center - Game */}
        <main className="row-start-2 flex items-center justify-center bg-[radial-gradient(circle,#0f0f12_0%,#050505_100%)] relative overflow-hidden">
          <SnakeGame />
        </main>

        {/* Right Sidebar - Stats */}
        <aside className="row-start-2 border-l border-[#222] p-5 bg-[#080808] flex flex-col gap-5">
          <div className="text-[10px] text-[#555] uppercase mb-1 tracking-[1px]">Game Metrics</div>
          
          <div className="border border-[#222] p-4 rounded-sm text-center">
            <div className="text-xs text-elegant-muted uppercase mb-1">Status</div>
            <div className="text-sm text-green-500 animate-pulse">OPTIMIZED</div>
          </div>

          <div className="border border-[#222] p-4 rounded-sm text-center">
            <div className="text-xs text-elegant-muted uppercase mb-1">Multiplier</div>
            <div className="text-2xl font-bold text-elegant-accent">x1.5</div>
          </div>

          <div className="mt-auto p-4 border border-elegant-accent/10 rounded-sm bg-elegant-accent/5">
            <div className="text-[10px] text-elegant-accent/50 uppercase mb-2">System Log</div>
            <div className="text-[9px] text-elegant-muted leading-relaxed">
              &gt; INITIALIZING_GRID...<br/>
              &gt; SYNCING_AUDIO...<br/>
              &gt; READY_FOR_INPUT
            </div>
          </div>
        </aside>

        {/* Footer - Music Player */}
        <footer className="col-span-3 border-t border-[#333] bg-[#0a0a0c] flex items-center px-8 gap-10">
          <MusicPlayer 
            tracks={TRACKS}
            currentTrackIndex={currentTrackIndex}
            setCurrentTrackIndex={setCurrentTrackIndex}
            isPlaying={isPlaying}
            setIsPlaying={setIsPlaying}
          />
        </footer>
      </div>
    </div>
  );
}

