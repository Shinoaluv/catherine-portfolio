import { ArrowRight, FileText } from 'lucide-react';
import { Desk } from '../components/Desk';
import { EvidenceLinks } from '../components/EvidenceLinks';
import { Go } from '../components/Go';
import { education, skills } from '../resumeData';

const picks = [
  ['CHI 2027', 'A research paper accepted before graduation', 'Co-author on youth participatory research about AI mediation, begun at UC Santa Cruz’s Science Internship Program.', '/research?open=chi-paper'],
  ['240K+', 'People reached by Sound of the Future', 'A hearing-health nonprofit with 7 chapters, 20+ partners, and 2,500+ care packages delivered.', '/projects?open=sound-of-the-future'],
  ['3 in a row', 'VEX World Championship qualifications', 'I captain the team: design, strategy, scouting, and mentoring younger teams.', '/activities?open=vex'],
  ['14,000+', 'Responses that shaped Double S', 'An ultra-thin, rechargeable tracking sticker, invited to the main stage in Skopje.', '/activities?open=doubles'],
];
export function Glance() {
  return <section id="education" className="glance wrap">
    <figure className="print"><img src="/photos/portrait.webp" width="836" height="836" alt="Catherine Lin" loading="lazy"/><figcaption>Catherine, {education.place}</figcaption></figure>
    <div>
      <h2>{education.school}</h2><p className="muted">{education.place}. CEEB {education.ceeb}</p>
      <dl className="grades">{education.stats.map(s => <div key={s.label}><dt>{s.label}</dt><dd>{s.value}{s.of && <small> {s.of}</small>}</dd>{s.note && <dd className="note">{s.note}</dd>}</div>)}</dl>
      <EvidenceLinks entry="Bridgeland High School"/>
      <dl className="skills">{skills.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v.join(', ')}</dd></div>)}</dl>
    </div>
  </section>;
}
export const Home = props => <>
  <section className="hero"><div className="hero-copy wrap">
    <h1>Hi, I’m Catherine.</h1>
    <div><p>I research how AI changes people’s lives, captain a robotics team, run a hearing-health nonprofit, and take a lot of photos. This is my desk. <strong>Pick anything to zoom in.</strong></p>
      <p className="hurry"><Go to="/everything">Short on time? See everything on one page</Go></p></div>
  </div><Desk {...props}/></section>
  <Glance/>
  <section className="picks wrap"><h2>Four things to know</h2>
    <ul>{picks.map(([n, t, d, to]) => <li key={n}><Go to={to}><b>{n}</b><span><strong>{t}</strong>{d}</span><ArrowRight size={22} aria-hidden="true"/></Go></li>)}</ul>
    <a className="btn btn-line" href="/catherine-lin-resume.pdf" target="_blank" rel="noreferrer">Read my résumé<FileText size={16} aria-hidden="true"/></a>
  </section>
</>;
