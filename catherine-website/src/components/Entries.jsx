import { EvidenceLinks } from './EvidenceLinks';
import { Media } from './Media';
import { useOpened } from './opened';
import { media } from '../resumeData';

export function Entry({ item, level = 2, opened, plain }) {
  const H = `h${level}`; const m = !plain && media[item.id];
  return <article className={`entry ${opened ? 'opened' : ''}`}>
    <div className="entry-side"><p className="stamp">{item.date}</p><p className="role">{item.role}</p></div>
    <div className="entry-main">
      <H>{item.title}</H>
      {item.status && <p className="status">{item.status}</p>}
      {item.lead && <p className="lead">{item.lead}</p>}
      {item.stats && <dl className="stat-row">{item.stats.map(([n, l]) => <div key={l}><dt>{l}</dt><dd>{n}</dd></div>)}</dl>}
      <ul>{item.bullets.map(b => <li key={b}>{b}</li>)}</ul>
      <EvidenceLinks entry={item.title}/>
    </div>
    {m && <Media items={m}/>}
  </article>;
}
export function Entries({ items, level, more, plain }) {
  const [list, opened] = useOpened(items);
  if (!opened) return <div className="entries">{list.map(i => <Entry key={i.title} item={i} level={level} plain={plain}/>)}</div>;
  return <><div className="entries"><Entry item={list[0]} level={level} opened plain={plain}/></div>{more && <p className="more">{more}</p>}<div className="entries">{list.slice(1).map(i => <Entry key={i.title} item={i} level={level} plain={plain}/>)}</div></>;
}
export const PageHead = ({ title, intro, children }) => <header className="page-head wrap"><h1>{title}</h1>{intro && <p>{intro}</p>}{children}</header>;
