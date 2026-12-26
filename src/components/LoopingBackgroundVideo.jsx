import React, { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';

export default function LoopingBackgroundVideo({ poster, sources, className, playbackRate = 1 }) {
  const videoRef = useRef(null);
  const reduce = useReducedMotion();
  useEffect(() => {
    const video = videoRef.current;
    if (!video || reduce) return;
    let active = true;
    let recoveredPause = false;
    const play = () => {
      if (!active || document.visibilityState === 'hidden' || !video.paused || video.error) return;
      video.defaultMuted = true;
      video.muted = true;
      video.loop = true;
      video.playbackRate = playbackRate;
      video.play().catch(() => {}); // Browser autoplay policy can require a gesture.
    };
    const resume = () => { recoveredPause = false; play(); };
    const recover = () => {
      if (!recoveredPause && document.visibilityState !== 'hidden') {
        recoveredPause = true;
        play();
      }
    };
    const ended = () => { video.currentTime = 0; resume(); };
    video.defaultMuted = true;
    video.muted = true;
    video.playbackRate = playbackRate;
    video.addEventListener('canplay', play);
    video.addEventListener('pause', recover);
    video.addEventListener('ended', ended);
    document.addEventListener('visibilitychange', resume);
    window.addEventListener('pageshow', resume);
    window.addEventListener('pointerdown', resume, { passive: true });
    play();
    return () => {
      active = false;
      video.removeEventListener('canplay', play);
      video.removeEventListener('pause', recover);
      video.removeEventListener('ended', ended);
      document.removeEventListener('visibilitychange', resume);
      window.removeEventListener('pageshow', resume);
      window.removeEventListener('pointerdown', resume);
    };
  }, [reduce, playbackRate]);

  if (reduce) return <img src={poster} alt="" aria-hidden="true" className={className}/>;
  return <video ref={videoRef} autoPlay muted loop playsInline preload="auto" controls={false}
    disablePictureInPicture disableRemotePlayback tabIndex={-1} aria-hidden="true" poster={poster} className={className}>
    {sources.map(src => <source key={src} src={src} type="video/mp4"/>)}
  </video>;
}
