import { useEffect, useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, Menu, Moon, Sun, X } from 'lucide-react';
import { Go } from './components/Go';
import { Home } from './pages/Home';
import { About, Activities, Everything, Experience, Honors, NotFound, Projects, Research } from './pages/pages';
import { contact } from './resumeData';

const nav = [['/', 'Home'], ['/research', 'Research'], ['/projects', 'Projects'], ['/activities', 'Activities'], ['/experience', 'Work & service'], ['/honors', 'Honors'], ['/about', 'About me']];
const titles = { ...Object.fromEntries(nav), '/everything': 'Everything' };
// Links to sections of the old one-page site still work.
const oldLinks = { research: '/research', projects: '/projects', activities: '/activities', experience: '/experience', service: '/experience', honors: '/honors', skills: '/#education' };

function Site() {
  const { pathname, hash, search } = useLocation();
  const [open, setOpen] = useState(false), [dark, setDark] = useState(() => document.documentElement.classList.contains('dark'));
  function toggleTheme() { const d = !dark; setDark(d); document.documentElement.classList.toggle('dark', d); try { localStorage.setItem('theme', d ? 'dark' : 'light'); } catch { /* works without storage */ } }
  useEffect(() => { document.title = pathname !== '/' && titles[pathname] ? `${titles[pathname]} | Catherine Lin` : 'Catherine Lin | Research, robotics, and photography'; }, [pathname]);
  useEffect(() => { const el = hash && document.getElementById(hash.slice(1)); if (el) el.scrollIntoView(); else scrollTo(0, 0); }, [pathname, hash, search]);
  const old = pathname === '/' && oldLinks[hash.slice(1)];
  if (old) return <Navigate to={old} replace/>;
  const back = pathname !== '/' && titles[pathname] && <Go to="/" className="btn btn-line"><ArrowLeft size={18} aria-hidden="true"/>Back to main page</Go>;
  const links = nav.map(([to, l]) => <Go nav key={to} to={to} onClick={() => setOpen(false)}>{l}</Go>);
  return <>
    <a className="skip" href="#main">Skip to content</a>
    <header className="top"><div className="wrap top-in">
      <Go to="/" className="mark" onClick={() => setOpen(false)}>Catherine Lin</Go>
      <nav className="nav" aria-label="Main">{links}</nav>
      <div className="top-act"><button type="button" className="icon" aria-label={dark ? 'Switch to light theme' : 'Switch to dark theme'} onClick={toggleTheme}>{dark ? <Sun size={20}/> : <Moon size={20}/>}</button>
        <a className="btn btn-fill small" href="/catherine-lin-resume.pdf" target="_blank" rel="noreferrer">Résumé</a>
        <button type="button" className="icon burger" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>{open ? <X/> : <Menu/>}</button></div>
    </div>{open && <nav id="menu" className="menu wrap" aria-label="Menu">{links}</nav>}</header>
    <main id="main">{back && <div className="wrap back">{back}</div>}<Routes>
      <Route index element={<Home dark={dark} toggleTheme={toggleTheme}/>}/>
      <Route path="research" element={<Research/>}/><Route path="projects" element={<Projects/>}/><Route path="activities" element={<Activities/>}/>
      <Route path="experience" element={<Experience/>}/><Route path="honors" element={<Honors/>}/><Route path="photos" element={<Navigate to="/about?open=cameras" replace/>}/>
      <Route path="about" element={<About/>}/><Route path="everything" element={<Everything/>}/><Route path="*" element={<NotFound/>}/>
    </Routes></main>
    {back && <div className="wrap back-end">{back}</div>}
    <footer id="contact" className="foot"><div className="wrap">
      <h2>Say hi.</h2><a className="mail" href={`mailto:${contact.email}`}>{contact.email}</a>
      <div className="foot-links"><a href={contact.vsco} target="_blank" rel="noreferrer">VSCO<ArrowUpRight size={16} aria-hidden="true"/></a><a href={contact.github} target="_blank" rel="noreferrer">GitHub<ArrowUpRight size={16} aria-hidden="true"/></a><a href="/catherine-lin-resume.pdf" target="_blank" rel="noreferrer">Résumé<ArrowUpRight size={16} aria-hidden="true"/></a><Go to="/everything">Everything on one page</Go></div>
    </div></footer>
  </>;
}
export default function App() { return <BrowserRouter><Site/></BrowserRouter>; }
