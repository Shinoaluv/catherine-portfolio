import { EvidenceLinks } from './EvidenceLinks';

export function Entry({ item, level = 2 }) {
  const H = `h${level}`;
  return <article className="entry">
    <div className="entry-side"><p className="stamp">{item.date}</p><p className="role">{item.role}</p></div>
    <div className="entry-main">
      <H>{item.title}</H>
      {item.status && <p className="status">{item.status}</p>}
      {item.lead && <p className="lead">{item.lead}</p>}
      {item.stats && <dl className="stat-row">{item.stats.map(([n, l]) => <div key={l}><dt>{l}</dt><dd>{n}</dd></div>)}</dl>}
      <ul>{item.bullets.map(b => <li key={b}>{b}</li>)}</ul>
      <EvidenceLinks entry={item.title}/>
    </div>
  </article>;
}
export const Entries = ({ items, level }) => <div className="entries">{items.map(i => <Entry key={i.title} item={i} level={level}/>)}</div>;
export const PageHead = ({ title, intro, children }) => <header className="page-head wrap"><h1>{title}</h1>{intro && <p>{intro}</p>}{children}</header>;
