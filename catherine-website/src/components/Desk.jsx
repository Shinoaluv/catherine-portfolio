import { useEffect, useRef, useState } from 'react';
import { ArrowRight, X } from 'lucide-react';
import { hotspots } from '../desk/hotspots';
import { reducedMotion, useShutter } from './Go';

const mains = Object.entries(hotspots).filter(([, h]) => h.main);
const extras = Object.entries(hotspots).filter(([, h]) => !h.main && h.title);
const d = new Date(); const today = `${d.getFullYear()} ${d.getMonth() + 1} ${d.getDate()}`;

export function Desk({ dark, toggleTheme }) {
  const canvas = useRef(null), brackets = useRef(null), api = useRef(null), card = useRef(null), opener = useRef(null), pick = useRef(null);
  const [ready, setReady] = useState(false), [failed, setFailed] = useState(false), [open, setOpen] = useState(null), [hover, setHover] = useState(null), [flash, setFlash] = useState(0);
  const shutter = useShutter();

  function choose(id) {
    if (id && hotspots[id].action === 'theme') { toggleTheme(); return; }
    if (id === open) return;
    setOpen(id); setHover(null); api.current?.setHover(null); api.current?.go(id);
    if (id && !reducedMotion()) setFlash(n => n + 1);
    if (!id) opener.current?.focus?.({ preventScroll: true });
  }
  useEffect(() => { pick.current = choose; });
  useEffect(() => { api.current?.setNight(dark); }, [dark]);
  useEffect(() => { if (!open) return; card.current?.focus({ preventScroll: true });
    const s = card.current?.parentElement; const r = s?.getBoundingClientRect(); if (r && (r.top < 60 || r.bottom > innerHeight)) s.scrollIntoView({ block: 'start', behavior: reducedMotion() ? 'auto' : 'smooth' }); }, [open]);
  useEffect(() => {
    if (!open) return; const k = e => { if (e.key === 'Escape') pick.current(null); };
    addEventListener('keydown', k); return () => removeEventListener('keydown', k);
  }, [open]);
  useEffect(() => {
    let gone = false, inst;
    Promise.all([import('../desk/scene'), document.fonts.load('700 40px "Onest Variable"').catch(() => {})]).then(([{ createDesk }]) => {
      if (gone) return;
      inst = api.current = createDesk(canvas.current, {
        night: document.documentElement.classList.contains('dark'), reduced: reducedMotion,
        onReady: () => setReady(true), onHover: setHover, onPick: id => { opener.current = null; pick.current(id); },
        onFrame: r => { const b = brackets.current; if (!b) return; b.style.opacity = r ? 1 : 0; if (r) { b.style.transform = `translate(${r.x - 10}px,${r.y - 10}px)`; b.style.width = `${r.w + 20}px`; b.style.height = `${r.h + 20}px`; } },
      });
    }).catch(() => { if (!gone) setFailed(true); });
    return () => { gone = true; inst?.dispose(); api.current = null; };
  }, []);

  const h = open && hotspots[open];
  const chip = ([id, s]) => <button key={id} type="button" className="chip" aria-pressed={open === id}
    onClick={e => { opener.current = e.currentTarget; choose(id); }} onMouseEnter={() => !open && api.current?.setHover(id)} onMouseLeave={() => !open && api.current?.setHover(null)}
    onFocus={() => !open && api.current?.setHover(id)} onBlur={() => !open && api.current?.setHover(null)}>{s.nav || s.name}</button>;

  return <div className="desk">
    <div className={`stage ${ready ? 'is-ready' : ''} ${open ? 'is-open' : ''}`}>
      <img className="poster" src={dark ? '/desk-night.webp' : '/desk-day.webp'} alt="A pink desk in 3D with a laptop, camera, robot, care package, trophy, newspaper, restaurant OPEN sign, framed portrait of a strong woman, drinks, snacks, and a sleeping cat"/>
      {!failed && <canvas ref={canvas} aria-hidden="true"/>}
      <div className="brackets" ref={brackets} aria-hidden="true"><i/><i/><i/><i/>{hover && !open && <span>{hotspots[hover].name}{hover === 'lamp' ? (dark ? ': lights on' : ': lights off') : ''}</span>}</div>
      <span className="date-stamp" aria-hidden="true">{today}</span>
      {flash > 0 && <div key={flash} className="flash" aria-hidden="true"/>}
      {h && <section className="snap" ref={card} tabIndex={-1} aria-label={h.title} key={open}>
        <button type="button" className="snap-x" aria-label="Zoom out" onClick={() => choose(null)}><X size={20}/></button>
        <h2>{h.title}</h2><p>{h.text}</p>
        <button type="button" className="btn btn-fill" onClick={e => shutter(h.to, e.clientX || undefined, e.clientY || undefined)}>{h.cta}<ArrowRight size={18} aria-hidden="true"/></button>
      </section>}
    </div>
    <div className="chips wrap">
      <div role="group" aria-label="My work, on the desk"><span className="chips-label">My work</span>{mains.map(chip)}</div>
      <div role="group" aria-label="About me, on the desk"><span className="chips-label">Just me</span>{extras.map(chip)}</div>
    </div>
  </div>;
}
