import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { sections, honors, contact } from '../resumeData';
import { Entries, PageHead } from '../components/Entries';
import { DrinkBar } from '../components/DrinkBar';
import { Media } from '../components/Media';
import { useOpened } from '../components/opened';
import { Go } from '../components/Go';
import { Glance } from './Home';

export const Research = () => <><PageHead {...sections.research}/><div className="wrap"><Entries items={sections.research.items} more="More research"/></div></>;
export const Projects = () => <><PageHead {...sections.projects}/><div className="wrap"><Entries items={sections.projects.items} more="More projects"/></div></>;

function Filter({ label, options, value, onChange }) {
  return <div className="filter" role="group" aria-label={label}>{options.map(o => <button key={o} type="button" className="chip" aria-pressed={o === value} onClick={() => onChange(o)}>{o}</button>)}</div>;
}
export function Activities() {
  const [k, setK] = useState('All'); const { items, title, intro } = sections.activities;
  return <><PageHead title={title} intro={intro}><Filter label="Filter activities" options={['All', 'STEM', 'Leadership', 'Ventures', 'Creative']} value={k} onChange={setK}/></PageHead><div className="wrap"><Entries items={items.filter(i => k === 'All' || i.kind === k)} more="More activities"/></div></>;
}
export function Experience() {
  const [, opened] = useOpened(sections.service.items);
  const work = <section className="wrap block"><h2>{sections.work.title}</h2><Entries items={sections.work.items} level={3}/></section>;
  const service = <section className="wrap block"><h2>{sections.service.title}</h2><p className="muted">{sections.service.intro}</p><Entries items={sections.service.items} level={3}/></section>;
  return <><PageHead title="Work and service" intro="A bilingual column, a restaurant, two online shops, and two community projects."/>{opened ? <>{service}{work}</> : <>{work}{service}</>}</>;
}

function HonorList({ level = 'All' }) {
  return honors.map(g => { const rows = g.items.filter(i => level === 'All' || i[1] === level); return rows.length > 0 && <section key={g.group} className="honor"><h2>{g.group}</h2><ul>{rows.map(([t, l, y]) => <li key={t + l + y}><span>{t}</span><span className="lvl">{l}</span><span className="stamp">{y}</span></li>)}</ul></section>; });
}
export function Honors() {
  const [k, setK] = useState('All');
  return <><PageHead title="Honors and awards" intro="Robotics, engineering, science, research, and photography."><Filter label="Filter by level" options={['All', 'International', 'National', 'State', 'Regional', 'District']} value={k} onChange={setK}/></PageHead><div className="wrap"><HonorList level={k}/></div></>;
}
const pic = (img, text, w = 825, h = 1100) => ({ img, w, h, text }), clip = (video, text) => ({ video, w: 540, h: 960, text });
const likes = [
  ['pink', 'Pink', 'And Hello Kitty', 'Pink is my favorite color. You may have noticed. I also love Hello Kitty, so of course we took a photo together.', [pic('hello-kitty', 'Me and Hello Kitty'), pic('cardigan', 'Pink cardigan, taken on my Lumix')]],
  ['snacks', '零食', 'Snacks', 'I love eating, and I especially love trying exotic snacks. Most of them are Asian.', [clip('snacks', 'Trying things on camera'), clip('unbox', 'A whole box to get through')]],
  ['drinks', '咖啡', 'Coffee and drinks', 'I love coffee, energy drinks, and making different drinks. You can mix one yourself at the bottom of this page.', [pic('coffee', 'Good vibes only'), clip('boba', 'Boba time')]],
  ['comedy', '相声', 'Xiangsheng, 单口相声, 脱口秀, and C-pop', 'I’m really big on Chinese culture, and I love its comedy: two-person crosstalk, solo crosstalk, and stand-up. I love listening to music too, and I’m a big C-pop fan.', [{ video: 'costume-change', w: 720, h: 540, text: 'Watch the costume change' }, { video: 'water-sleeves', w: 960, h: 540, text: 'Long sleeves in motion' }, pic('tea-ticket', 'Tea, and a ticket to the show', 1100, 825)]],
  ['cups', '杯子', 'Starbucks cups', 'I started collecting them because I love Starbucks. Now they’re just a part of me.'],
  ['makeup', '抖音', 'Makeup and Douyin', 'I love doing makeup. I watch tutorials on Douyin and experiment with different products.'],
  ['ocean', '大海', 'The ocean', 'I love the ocean, and I love snorkeling.', [pic('snorkel-conch', 'Found a conch', 962, 1100), pic('snorkel-fish', 'The fish came to say hi', 962, 1100), pic('ocean-wave', 'Waist-deep in the clearest water', 1100, 962), pic('harbor', 'The harbor at dusk')]],
];
const roll = [
  { img: '/photos/boston', w: 1600, h: 1200, text: 'Boston, from across the river', alt: 'Boston skyline across the Charles River with a red sailboat on the water' }, { img: '/photos/sunset', w: 1200, h: 1600, text: 'Sunset in a parking lot', alt: 'Two friends holding hands in a parking lot under an orange sunset' },
  pic('snow', 'Bundled up', 1100, 825), pic('dinner', 'Table for three'), pic('leopard', 'We coordinated'), pic('windy', 'The wind won', 1100, 825),
  pic('classroom', 'Best friends, says the shirt', 1100, 995), pic('flowers-night', 'Flowers after dark'), pic('dots', 'Polka dots and sun'), pic('bus', 'Matching shirts on the bus', 1100, 825),
  pic('cave', 'Flash on'), pic('class-selfie', 'Classroom selfie', 660, 1100),
];
function Likes() {
  const [list, opened] = useOpened(likes.map(l => ({ id: l[0], l })));
  return <section className="likes"><div className="wrap"><h2>Things I love</h2><ul>{list.map(({ id, l: [, k, t, d, m] }) => <li key={id} id={id} className={id === opened ? 'opened' : undefined}><b lang={/[一-龥]/.test(k) ? 'zh' : undefined}>{k}</b><div><h3>{t}</h3><p>{d}</p>{id === 'drinks' && <a className="btn btn-line" href="#mix">Mix a drink</a>}{m && <Media items={m}/>}</div></li>)}</ul></div></section>;
}
export function About() {
  const [, opened] = useOpened([{ id: 'photos' }, ...likes.map(l => ({ id: l[0] }))]); const cams = <section className="wrap cams" id="cameras"><div><h2>Two cameras</h2>
    <p>My first camera is a Panasonic Lumix DMC-S3. I’ve had it since I was five, and it’s the reason I take photos at all. The second is a Canon PowerShot ELPH 360 HS that I bought with my own money. They’re like my babies.</p>
    <p>I also run Cat’s Shop, where I resell on Depop, Vinted, and eBay. I do my own product photography.</p>
    <p>I’ve been a freelance photographer since 2021: portraits, cityscapes, nature, and special occasions.</p><a className="btn btn-fill" href={contact.vsco} target="_blank" rel="noreferrer">See my full portfolio on VSCO<ArrowUpRight size={18} aria-hidden="true"/></a></div>
    <figure className="print tilt"><img src="/photos/photobooth.webp" width="1206" height="1588" alt="Photo booth strips on a dark table beside my silver Lumix camera" loading="lazy"/><figcaption>The Lumix, top right</figcaption></figure></section>;
  const film = <section className="wrap block roll" id="roll"><h2>Camera roll</h2><p className="muted">Friends, dinners, sunsets, and a lot of flash.</p><Media items={roll}/></section>;
  return <><PageHead title="About me" intro="The parts of me that don’t fit on a résumé."/>
    {opened === 'photos' ? <>{film}{cams}<Likes/></> : opened ? <><Likes/>{cams}{film}</> : <>{cams}{film}<Likes/></>}
    <section className="wrap block" id="mix"><h2>Make a drink</h2><p className="muted">I love coffee, energy drinks, and making different drinks. Your turn.</p><DrinkBar/></section></>;
}

export const Everything = () => <><PageHead title="Everything, one page" intro="My full résumé in reading order, with every link."/>
  <Glance/>
  {['research', 'projects', 'activities', 'work', 'service'].map(k => <section key={k} className="wrap block" id={k}><h2>{sections[k].title}</h2><Entries items={sections[k].items} level={3} plain/></section>)}
  <div className="wrap block" id="honors"><h2>Honors and awards</h2><HonorList/></div></>;
export const NotFound = () => <PageHead title="Out of frame" intro="There’s no page here."><Go className="btn btn-fill" to="/">Back to my desk</Go></PageHead>;
