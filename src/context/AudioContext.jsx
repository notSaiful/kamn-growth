import React, { createContext, useContext, useState, useRef, useEffect } from 'react';

const AudioContext = createContext(null);

export function AudioProvider({ children }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(null);
  const wantsAudio = useRef(false);
  const requestId = useRef(0);

  useEffect(() => {
    const audio = audioRef.current;
    return () => {
      wantsAudio.current = false;
      requestId.current++;
      if (audio) { audio.muted = true; audio.pause(); }
    };
  }, []);

  const toggleAudio = () => {
    const audio = audioRef.current;
    if (!audio) return;
    const id = ++requestId.current;
    if (wantsAudio.current || !audio.paused) {
      wantsAudio.current = false;
      // Pause and mute immediately, including on iOS where volume writes may be ignored.
      audio.muted = true;
      audio.pause();
      setIsPlaying(false);
      return;
    }
    wantsAudio.current = true;
    audio.muted = false;
    audio.volume = 0.75;
    audio.play().then(() => {
      if (id !== requestId.current) return;
      if (!wantsAudio.current) { audio.muted = true; audio.pause(); return; }
      setIsPlaying(!audio.paused);
    }).catch(() => {
      if (id !== requestId.current) return;
      wantsAudio.current = false;
      audio.muted = true;
      setIsPlaying(false);
    });
  };

  return (
    <AudioContext.Provider value={{ isPlaying, toggleAudio }}>
      <audio ref={audioRef} loop playsInline preload="none" className="hidden"
        onPlay={() => {
          const audio = audioRef.current;
          if (!wantsAudio.current && audio) { audio.muted = true; audio.pause(); return; }
          setIsPlaying(true);
        }}
        onPause={() => { if (audioRef.current?.paused) { wantsAudio.current = false; setIsPlaying(false); } }}
        onError={() => { wantsAudio.current = false; setIsPlaying(false); }}>
        <source src="/assets/videoplayback-19.mp4" type="audio/mp4" />
        <source src="/assets/ambient-audio.m4a" type="audio/mp4" />
        <source src="/assets/ambient-audio.mp4" type="audio/mp4" />
      </audio>
      {children}
    </AudioContext.Provider>
  );
}

export function useAudio() {
  const context = useContext(AudioContext);
  if (!context) throw new Error('useAudio must be used within an AudioProvider');
  return context;
}
