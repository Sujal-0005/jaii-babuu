import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, SkipForward, SkipBack, Volume2, VolumeX, Code2 } from 'lucide-react';

const TRACKS = [
  {
    id: 1,
    title: "Neon Horizon (Generative Mix)",
    artist: "AI Synth Engine",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-16.mp3",
  },
  {
    id: 2,
    title: "Digital Overture",
    artist: "Neural Net Audio",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-17.mp3",
  },
  {
    id: 3,
    title: "Void Drifter",
    artist: "GPT Beats",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-14.mp3",
  }
];

export default function MusicPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.6);
  const [isMuted, setIsMuted] = useState(false);
  const [progress, setProgress] = useState(0);
  
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const track = TRACKS[currentTrackIndex];

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch((err) => {
          console.error("Autoplay blocked or playback error:", err);
          setIsPlaying(false);
        });
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentTrackIndex]);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = isMuted ? 0 : volume;
    }
  }, [volume, isMuted]);

  const togglePlay = () => setIsPlaying(!isPlaying);

  const nextTrack = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % TRACKS.length);
    setIsPlaying(true);
  };

  const prevTrack = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
    setIsPlaying(true);
  };

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const p = (audioRef.current.currentTime / audioRef.current.duration) * 100;
      setProgress(p || 0);
    }
  };

  const handleTrackEnd = () => {
    nextTrack();
  };

  const toggleMute = () => setIsMuted(!isMuted);

  return (
    <div className="h-24 glass border-t border-white/5 px-8 flex items-center w-full">
      <audio
        ref={audioRef}
        src={track.url}
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleTrackEnd}
      />

      {/* Track Info */}
      <div className="w-1/3 flex items-center space-x-4">
        <div className="w-12 h-12 rounded bg-cyan-500/20 border border-cyan-500/30 flex items-center justify-center">
          <Code2 className="w-6 h-6 text-cyan-400" />
        </div>
        <div className="min-w-0 overflow-hidden">
          <p className="text-sm font-medium truncate neon-text-cyan">{track.title}</p>
          <p className="text-xs opacity-40 truncate flex gap-4">
            <span>{track.artist}</span>
            {audioRef.current && (
              <span>
                {Math.floor(audioRef.current.currentTime / 60).toString().padStart(2, '0')}:
                {Math.floor(audioRef.current.currentTime % 60).toString().padStart(2, '0')} / {' '}
                {audioRef.current.duration ? Math.floor(audioRef.current.duration / 60).toString().padStart(2, '0') : '00'}:
                {audioRef.current.duration ? Math.floor(audioRef.current.duration % 60).toString().padStart(2, '0') : '00'}
              </span>
            )}
          </p>
        </div>
      </div>

      {/* Controls */}
      <div className="w-1/3 flex flex-col items-center space-y-3">
        <div className="flex items-center space-x-8">
          <button onClick={prevTrack} className="opacity-50 hover:opacity-100 transition-opacity">
            <SkipBack size={20} className="fill-current" />
          </button>
          
          <button 
            onClick={togglePlay}
            className="w-10 h-10 rounded-full bg-white text-black flex items-center justify-center hover:scale-105 transition-transform"
          >
            {isPlaying ? <Pause size={20} className="fill-current" /> : <Play size={20} className="fill-current translate-x-0.5" />}
          </button>

          <button onClick={nextTrack} className="opacity-50 hover:opacity-100 transition-opacity">
            <SkipForward size={20} className="fill-current" />
          </button>
        </div>
        
        {/* Progress Bar Container */}
        <div 
          className="w-full max-w-sm h-1 bg-white/10 rounded-full overflow-hidden cursor-pointer"
        >
          <div 
            className="h-full bg-cyan-400 shadow-[0_0_10px_#22d3ee] transition-all duration-200"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Volume */}
      <div className="w-1/3 flex justify-end items-center space-x-4">
        <button 
           onClick={toggleMute}
           className="opacity-40 hover:opacity-100 transition-opacity"
        >
           {isMuted || volume === 0 ? <VolumeX size={20} /> : <Volume2 size={20} />}
        </button>
        <div className="w-24 h-1 bg-white/10 rounded-full overflow-hidden flex items-center group relative cursor-pointer">
          <input 
            type="range" 
            min="0" 
            max="1" 
            step="0.05" 
            value={isMuted ? 0 : volume}
            onChange={(e) => {
              const val = parseFloat(e.target.value);
              setVolume(val);
              if (val > 0 && isMuted) setIsMuted(false);
            }}
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
          />
          <div 
            className="h-full bg-white/60 pointer-events-none"
             style={{ width: `${(isMuted ? 0 : volume) * 100}%` }}
          />
        </div>
      </div>
    </div>
  );
}
