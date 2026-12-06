import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { nav, person } from '../data/resume';

/* Floating pill. The marker slides to the section you are reading. */
export default function Navbar() {
  const [active, setActive] = useState('home');
  const [mark, setMark] = useState(null);
  const list = useRef(null);

  // The active section is the last one whose top has passed 40% of the screen
  // (or the last section, once the page is scrolled to the bottom).
  useEffect(() => {
    const ids = ['home', ...nav.map(([id]) => id)];
    let raf = 0;
    const pick = () => {
      raf = 0;
      const line = window.innerHeight * 0.4;
      const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      let cur = 'home';
      ids.forEach((id) => { const el = document.getElementById(id); if (el && el.getBoundingClientRect().top <= line) cur = id; });
      setActive(atEnd ? ids[ids.length - 1] : cur);
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(pick); };
    pick();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); cancelAnimationFrame(raf); };
  }, []);

  useLayoutEffect(() => {
    const measure = () => {
      const a = list.current.querySelector('[aria-current]');
      setMark(a ? { left: a.offsetLeft, width: a.offsetWidth } : null);
    };
    measure();
    document.fonts?.ready.then(measure);
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, [active]);

  return (
    <header className="nav">
      <nav aria-label="Main">
        <a className="nav-home" href="#home" aria-label={`${person.name}, back to top`}>VD</a>
        <div className="nav-list" ref={list}>
          {mark && <i className="nav-mark" style={mark} aria-hidden="true" />}
          {nav.map(([id, label]) => <a key={id} href={`#${id}`} aria-current={active === id ? 'true' : undefined}>{label}</a>)}
        </div>
      </nav>
    </header>
  );
}
