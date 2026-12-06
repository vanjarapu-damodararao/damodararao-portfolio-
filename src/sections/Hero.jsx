import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { builds, person } from '../data/resume';
import Pill from '../components/Pill';

const WORD = 'DEVELOPER';
const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/*
  The giant silver word sits fully behind the photo and is sized to fill
  the width exactly. The mouse moves the layers a little (desktop only,
  off with reduced motion).
*/
export default function Hero() {
  const hero = useRef(null);
  const back = useRef(null);
  const [size, setSize] = useState(null);
  const [n, setN] = useState(0);

  // fit the word to the stage width
  useLayoutEffect(() => {
    const fit = () => {
      const el = back.current;
      if (!el) return;
      el.style.fontSize = '100px';
      const w = el.parentElement.clientWidth;
      setSize((100 * w) / el.scrollWidth);
      el.style.fontSize = '';
    };
    fit();
    document.fonts?.ready.then(fit);
    window.addEventListener('resize', fit);
    return () => window.removeEventListener('resize', fit);
  }, []);

  // rotate the line once through and come back to the first word (under 5 seconds)
  useEffect(() => {
    if (reduced()) return;
    const ids = [1, 2, 3].map((k) => setTimeout(() => setN(k % builds.length), k * 1600));
    return () => ids.forEach(clearTimeout);
  }, []);

  // pointer parallax
  useEffect(() => {
    if (reduced() || !window.matchMedia('(pointer: fine)').matches) return;
    const el = hero.current;
    let raf = 0, x = 0, y = 0;
    const apply = () => { raf = 0; el.style.setProperty('--mx', x.toFixed(3)); el.style.setProperty('--my', y.toFixed(3)); };
    const move = (e) => {
      const r = el.getBoundingClientRect();
      x = (e.clientX - r.left) / r.width - 0.5;
      y = (e.clientY - r.top) / r.height - 0.5;
      if (!raf) raf = requestAnimationFrame(apply);
    };
    el.addEventListener('pointermove', move);
    return () => { el.removeEventListener('pointermove', move); cancelAnimationFrame(raf); };
  }, []);

  const word = (cls, ref) => (
    <p className={`h-word ${cls}`} ref={ref} style={size ? { fontSize: `${size}px` } : undefined} aria-hidden="true">
      {[...WORD].map((c, i) => <span key={i} style={{ '--i': i }}>{c}</span>)}
    </p>
  );

  return (
    <section className="hero" id="home" ref={hero} aria-labelledby="hero-h">
      <div className="h-top">
        <span>{person.name}</span>
        <span className="h-top-r">React · PHP (Laravel) · WordPress</span>
      </div>

      <div className="h-stage">
        {word('h-word-back', back)}
        <img className="h-photo" src={person.photo.src} width={person.photo.width} height={person.photo.height} alt={`Portrait of ${person.name}`} fetchpriority="high" />
        <p className="h-badge"><b>3 yrs</b><span>building for<br />the web</span></p>
      </div>

      <div className="h-foot">
        <div className="h-intro">
          <p className="h-role"><i aria-hidden="true" />{person.role}</p>
          <h1 id="hero-h">{person.name}</h1>
          <p className="h-line">
            <span aria-hidden="true">I build <span className="h-rot"><span key={n}>{builds[n]}</span></span></span>
            <span className="sr">I build {builds.slice(0, -1).join(', ')} and {builds.at(-1)}.</span>
          </p>
          <p className="h-lede">{person.lede}</p>
        </div>
        <div className="h-cta">
          <Pill href="#projects">See my work</Pill>
          <Pill href="#contact" variant="glass">Contact me</Pill>
        </div>
      </div>
    </section>
  );
}
