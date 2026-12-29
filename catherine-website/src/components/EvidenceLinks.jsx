import { Fragment } from 'react';
import { ArrowUpRight, FileText } from 'lucide-react';
import { evidenceLinks } from '../evidenceLinks';

// Only allow web links and same-site paths; never execute a pasted URL as code.
function usableUrl(value) {
  const url = typeof value === 'string' ? value.trim() : '';
  if (url.startsWith('/') && !url.startsWith('//') && !url.includes('\\')) return url;
  try {
    const parsed = new URL(url);
    return ['https:', 'http:'].includes(parsed.protocol) ? parsed.href : null;
  } catch { return null; }
}

export function EvidenceLinks({ entry }) {
  const links = (evidenceLinks[entry] || []).filter(l => usableUrl(l.url));
  if (!links.length) return null;
  return <div className="evidence" role="group" aria-label={`Links for ${entry}`}>
    {links.map(l => { const href = usableUrl(l.url); const Icon = href.startsWith('/') ? FileText : ArrowUpRight;
      return <Fragment key={l.url}>{l.article && <p className="article"><strong>{l.article}</strong> <span className="stamp">{l.date}</span></p>}<a className="btn btn-line" href={href} target="_blank" rel="noreferrer">{l.label}<Icon size={16} aria-hidden="true"/></a></Fragment>; })}
  </div>;
}
