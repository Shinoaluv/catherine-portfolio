import { useRef, useState } from 'react';
import { ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { sections, honors, photos, contact } from '../resumeData';
import { Entries, PageHead } from '../components/Entries';
import { DrinkBar } from '../components/DrinkBar';
import { Go } from '../components/Go';
import { Glance } from './Home';

export const Research = () => <><PageHead {...sections.research}/><div className="wrap"><Entries items={sections.research.items}/></div></>;
export const Projects = () => <><PageHead {...sections.projects}/><div className="wrap"><Entries items={sections.projects.items}/></div></>;

function Filter({ label, options, value, onChange }) {
  return <div className="filter" role="group" aria-label={label}>{options.map(o => <button key={o} type="button" className="chip" aria-pressed={o === value} onClick={() => onChange(o)}>{o}</button>)}</div>;
}
export function Activities() {
  const [k, setK] = useState('All'); const { items, title, intro } = sections.activities;
  return <><PageHead title={title} intro={intro}><Filter label="Filter activities" options={['All', 'STEM', 'Leadership', 'Ventures', 'Creative']} value={k} onChange={setK}/></PageHead><div className="wrap"><Entries items={items.filter(i => k === 'All' || i.kind === k)}/></div></>;
}
export const Experience = () => <><PageHead title="Work and service" intro="A bilingual column, a restaurant, two online shops, and two community projects."/>
  <section className="wrap block"><h2>{sections.work.title}</h2><Entries items={sections.work.items} level={3}/></section>
  <section className="wrap block"><h2>{sections.service.title}</h2><p className="muted">{sections.service.intro}</p><Entries items={sections.service.items} level={3}/></section></>;

function HonorList({ level = 'All' }) {
  return honors.map(g => { const rows = g.items.filter(i => level === 'All' || i[1] === level); return rows.length > 0 && <section key={g.group} className="honor"><h2>{g.group}</h2><ul>{rows.map(([t, l, y]) => <li key={t + l + y}><span>{t}</span><span className="lvl">{l}</span><span className="stamp">{y}</span></li>)}</ul></section>; });
}
export function Honors() {
  const [k, setK] = useState('All');
  return <><PageHead title="Honors and awards" intro="Robotics, engineering, science, research, and photography."><Filter label="Filter by level" options={['All', 'International', 'National', 'State', 'Regional', 'District']} value={k} onChange={setK}/></PageHead><div className="wrap"><HonorList level={k}/></div></>;
}
export function Photos() {
  const [i, setI] = useState(0); const p = photos[i]; const step = n => setI((i + n + photos.length) % photos.length); const x0 = useRef(null);
  return <><PageHead title="Photos" intro="Portraits, cityscapes, nature, and special occasions. I’ve been a freelance photographer since 2021."/>
    <section className="wrap" aria-label="Photo viewer" onKeyDown={e => { if (e.key === 'ArrowLeft') step(-1); if (e.key === 'ArrowRight') step(1); }}>
      <div className="cam">
        <div className="lcd" onPointerDown={e => { x0.current = e.clientX; }} onPointerUp={e => { const dx = e.clientX - x0.current; if (Math.abs(dx) > 40) step(dx > 0 ? -1 : 1); }}><img key={p.src} src={`/photos/${p.src}.webp`} width={p.w} height={p.h} alt={p.alt} draggable="false"/>{p.stamp && <span className="date-stamp">{p.stamp}</span>}</div>
        <div className="cam-side"><div className="pad"><button type="button" aria-label="Previous photo" onClick={() => step(-1)}><ChevronLeft/></button><span aria-hidden="true">{i + 1}/{photos.length}</span><button type="button" aria-label="Next photo" onClick={() => step(1)}><ChevronRight/></button></div>
          <div aria-live="polite"><h2>{p.title}</h2>{p.camera && <p>{p.camera}</p>}</div></div>
      </div>
      <a className="btn btn-fill" href={contact.vsco} target="_blank" rel="noreferrer">See my full portfolio on VSCO<ArrowUpRight size={18} aria-hidden="true"/></a>
    </section></>;
}
const likes = [
  ['相声', 'Xiangsheng, 单口相声, and 脱口秀', 'I’m really big on Chinese culture, and I love its comedy: two-person crosstalk, solo crosstalk, and stand-up.'],
  ['C-pop', 'What’s in my headphones', 'I love listening to music, and I’m a big C-pop fan.'],
  ['零食', 'Snacks I can’t name yet', 'I love eating, and I especially love finding exotic snacks. Most of them are Asian.'],
  ['杯子', 'Starbucks cups', 'I started collecting them because I love Starbucks. Now they’re just a part of me.'],
  ['抖音', 'Makeup and Douyin', 'I love doing makeup. I watch tutorials on Douyin and experiment with different products.'],
  ['大海', 'The ocean', 'I love the ocean, and I love snorkeling.'],
  ['Pink', 'And Hello Kitty', 'Pink is my favorite color. You may have noticed.'],
];
export const About = () => <><PageHead title="About me" intro="The parts of me that don’t fit on a résumé."/>
  <section className="wrap cams"><div><h2>Two cameras</h2>
    <p>My first camera is a Panasonic Lumix DMC-S3. I’ve had it since I was five, and it’s the reason I take photos at all. The second is a Canon PowerShot ELPH 360 HS that I bought with my own money. They’re like my babies.</p>
    <p>I also run Cat’s Shop, where I resell on Depop, Vinted, and eBay. I do my own product photography.</p><Go className="btn btn-line" to="/photos">See my photos</Go></div>
    <figure className="print tilt"><img src="/photos/photobooth.webp" width="1206" height="1588" alt="Photo booth strips on a dark table beside my silver Lumix camera" loading="lazy"/><figcaption>The Lumix, top right</figcaption></figure></section>
  <section className="likes"><div className="wrap"><h2>Things I love</h2><ul>{likes.map(([k, t, d]) => <li key={k}><b lang={/[一-龥]/.test(k) ? 'zh' : undefined}>{k}</b><div><h3>{t}</h3><p>{d}</p></div></li>)}</ul></div></section>
  <section className="wrap block" id="drinks"><h2>Make a drink</h2><p className="muted">I love coffee, energy drinks, and making different drinks. Your turn.</p><DrinkBar/></section></>;

export const Everything = () => <><PageHead title="Everything, one page" intro="My full résumé in reading order, with every link."/>
  <Glance/>
  {['research', 'projects', 'activities', 'work', 'service'].map(k => <section key={k} className="wrap block" id={k}><h2>{sections[k].title}</h2><Entries items={sections[k].items} level={3}/></section>)}
  <div className="wrap block" id="honors"><h2>Honors and awards</h2><HonorList/></div></>;
export const NotFound = () => <PageHead title="Out of frame" intro="There’s no page here."><Go className="btn btn-fill" to="/">Back to my desk</Go></PageHead>;
