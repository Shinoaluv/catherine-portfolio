import { useEffect, useRef, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { reducedMotion } from './Go';

const at = f => (f[0] === '/' ? f : `/media/${f}`);
// Silent clip that plays only while it is on screen, with a pause button.
function Loop({ name, w, h, text }) {
  const v = useRef(null), stopped = useRef(reducedMotion()); const [playing, setPlaying] = useState(false);
  useEffect(() => { const el = v.current; const io = new IntersectionObserver(([e]) => { if (e.isIntersecting && !stopped.current) el.play().catch(() => {}); else el.pause(); }, { threshold: 0.35 }); io.observe(el); return () => io.disconnect(); }, []);
  const toggle = () => { const el = v.current; stopped.current = !el.paused; if (el.paused) el.play().catch(() => {}); else el.pause(); };
  return <div className="loop"><video ref={v} src={at(`${name}.mp4`)} poster={at(`${name}.jpg`)} width={w} height={h} muted loop playsInline preload="none" aria-label={text} onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)}/>
    <button type="button" onClick={toggle} aria-label={`${playing ? 'Pause' : 'Play'} clip: ${text}`}>{playing ? <Pause size={18}/> : <Play size={18}/>}</button></div>;
}
export function Media({ items }) {
  return <div className="media">{items.map(m => <figure key={m.img || m.video || m.film} className={m.film ? 'film' : undefined} style={{ '--r': m.w / m.h }}>
    {m.img && <img src={at(`${m.img}.webp`)} width={m.w} height={m.h} alt={m.alt || m.text} loading="lazy"/>}
    {m.video && <Loop name={m.video} w={m.w} h={m.h} text={m.text}/>}
    {m.film && <video src={at(`${m.film}.mp4`)} poster={at(`${m.film}.jpg`)} width={m.w} height={m.h} controls playsInline preload="none" aria-label={m.text}/>}
    <figcaption>{m.text}</figcaption></figure>)}</div>;
}
