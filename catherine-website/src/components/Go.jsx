import { flushSync } from 'react-dom';
import { Link, NavLink, useNavigate } from 'react-router-dom';

export const reducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

// Page changes open like a camera shutter, from wherever you clicked.
export function useShutter() {
  const navigate = useNavigate();
  return (to, x = innerWidth / 2, y = innerHeight / 2) => {
    if (!document.startViewTransition || reducedMotion()) { navigate(to); return; }
    const s = document.documentElement.style; s.setProperty('--sx', `${x}px`); s.setProperty('--sy', `${y}px`);
    document.startViewTransition(() => flushSync(() => navigate(to)));
  };
}
export function Go({ to, nav, onClick, children, ...rest }) {
  const shutter = useShutter(); const Tag = nav ? NavLink : Link;
  return <Tag to={to} {...rest} onClick={e => {
    onClick?.(e);
    if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    e.preventDefault(); shutter(to, e.clientX || undefined, e.clientY || undefined);
  }}>{children}</Tag>;
}
