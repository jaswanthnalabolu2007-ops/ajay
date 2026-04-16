import React, { useRef, useEffect, useState } from 'react';
import { Play, Pause, SkipBack, SkipForward } from 'lucide-react';
import { motion } from 'motion/react';

interface Track {
  id: number;
  title: string;
  artist: string;
  url: string;
  color: string;
  cover: string;
}

interface MusicPlayerProps {
  tracks: Track[];
  currentTrackIndex: number;
  setCurrentTrackIndex: (index: number) => void;
  isPlaying: boolean;
  setIsPlaying: (playing: boolean) => void;
}

export default function MusicPlayer({ 
  tracks, 
  currentTrackIndex, 
  setCurrentTrackIndex, 
  isPlaying, 
  setIsPlaying 
}: MusicPlayerProps) {
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const audioRef = useRef<HTMLAudioElement>(null);
  
  const currentTrack = tracks[currentTrackIndex];

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const skipForward = () => {
    setCurrentTrackIndex((currentTrackIndex + 1) % tracks.length);
    setIsPlaying(true);
  };

  const skipBackward = () => {
    setCurrentTrackIndex((currentTrackIndex - 1 + tracks.length) % tracks.length);
    setIsPlaying(true);
  };

  useEffect(() => {
    if (isPlaying && audioRef.current) {
      audioRef.current.play().catch(() => {
        // Handle autoplay block
        setIsPlaying(false);
      });
    }
  }, [currentTrackIndex, isPlaying, setIsPlaying]);

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      setProgress((audioRef.current.currentTime / audioRef.current.duration) * 100);
    }
  };

  const handleLoadedMetadata = () => {
    if (audioRef.current) {
      setDuration(audioRef.current.duration);
    }
  };

  return (
    <div className="flex items-center w-full gap-10">
      <audio
        ref={audioRef}
        src={currentTrack.url}
        onTimeUpdate={handleTimeUpdate}
        onLoadedMetadata={handleLoadedMetadata}
        onEnded={skipForward}
      />

      {/* Track Info */}
      <div className="w-[250px] flex-shrink-0">
        <div className="text-[14px] text-white truncate font-bold">{currentTrack.title}</div>
        <div className="text-[11px] text-[#777] truncate uppercase tracking-widest">{currentTrack.artist}</div>
      </div>

      {/* Controls */}
      <div className="flex items-center gap-5 flex-shrink-0">
        <button 
          onClick={skipBackward}
          className="w-9 h-9 border border-[#444] rounded-full flex items-center justify-center text-white hover:border-elegant-accent transition-colors"
        >
          <SkipBack size={16} fill="currentColor" />
        </button>
        
        <button 
          onClick={togglePlay}
          className="w-12 h-12 border border-elegant-accent rounded-full flex items-center justify-center text-elegant-accent shadow-[0_0_10px_rgba(0,255,159,0.2)] hover:scale-105 active:scale-95 transition-all"
        >
          {isPlaying ? <Pause size={24} fill="currentColor" /> : <Play size={24} fill="currentColor" className="ml-1" />}
        </button>

        <button 
          onClick={skipForward}
          className="w-9 h-9 border border-[#444] rounded-full flex items-center justify-center text-white hover:border-elegant-accent transition-colors"
        >
          <SkipForward size={16} fill="currentColor" />
        </button>
      </div>

      {/* Progress Bar */}
      <div className="flex-grow h-1 bg-[#222] rounded-full relative overflow-hidden group cursor-pointer">
        <motion.div 
          className="absolute inset-y-0 left-0 bg-elegant-accent shadow-[0_0_8px_#00ff9f]"
          style={{ width: `${progress}%` }}
          transition={{ type: "spring", bounce: 0, duration: 0.2 }}
        />
      </div>

      {/* Volume Mock */}
      <div className="w-[100px] flex items-center gap-3 flex-shrink-0">
        <span className="text-[10px] text-elegant-muted">VOL</span>
        <div className="h-[3px] bg-[#444] flex-grow relative">
          <div className="absolute inset-y-0 left-0 w-[70%] bg-white" />
        </div>
      </div>
    </div>
  );
}
