'use client';
import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { heroMedia } from '@/data/projectMedia';

export default function HeroMedia() {
 const video = useRef<HTMLVideoElement>(null);
 const [playing, setPlaying] = useState(false);
 const [failed, setFailed] = useState(false);
 const [loadVideo, setLoadVideo] = useState(false);
 useEffect(() => {
  if (!heroMedia.videoSrc) return;
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
  if (!motion.matches && !connection?.saveData) setLoadVideo(true);
  function reduce() { if (motion.matches) video.current?.pause(); }
  motion.addEventListener('change', reduce);
  return () => motion.removeEventListener('change', reduce);
 }, []);
 useEffect(() => {
  if (loadVideo && !failed) video.current?.play().catch(() => setPlaying(false));
 }, [loadVideo, failed]);
 async function toggle() {
  if (!loadVideo) { setLoadVideo(true); return; }
  if (video.current?.paused) {
   try { await video.current.play(); } catch { setPlaying(false); }
  } else video.current?.pause();
 }
 return <>
  <Image src={heroMedia.poster} alt={heroMedia.alt} fill priority sizes="100vw" className="hero-photo"/>
  {heroMedia.videoSrc && !failed && <>
   {loadVideo && <video ref={video} className="hero-video" src={heroMedia.videoSrc} poster={heroMedia.poster} muted loop playsInline preload="metadata" aria-hidden="true" tabIndex={-1} onPlaying={()=>setPlaying(true)} onPause={()=>setPlaying(false)} onError={()=>{setFailed(true);setPlaying(false);}}/>}
   <button className="hero-video-control" type="button" onClick={toggle} aria-label={playing?'Pause background video':'Play background video'}>{playing?<Pause size={20}/>:<Play size={20}/>}<span>{playing?'Pause video':'Play video'}</span></button>
  </>}
 </>;
}
