import { useState } from 'react';
import { earlier, projects } from '../data/resume';
import Title from '../components/Title';
import Pill from '../components/Pill';

function Project({ p, i }) {
  const [k, setK] = useState(0);
  const [label, src, alt] = p.screens[k];
  return (
    <article className="work" id={p.id} aria-labelledby={`${p.id}-h`}>
      <div className="w-head">
        <span className="w-n">{String(i + 1).padStart(2, '0')}</span>
        <h3 id={`${p.id}-h`}>{p.name}</h3>
        <p className="w-what">{p.what}<span>{p.year}</span></p>
      </div>

      <div className="w-shot">
        <img key={src} src={src} alt={alt} width="1440" height="900" loading="lazy" />
      </div>
      <div className="w-tabs" role="group" aria-label={`${p.name} screens`}>
        {p.screens.map(([l], j) => <button key={l} type="button" aria-pressed={j === k} onClick={() => setK(j)}>{l}</button>)}
        <span className="w-demo">Screens show demo data</span>
      </div>
      <p className="sr" aria-live="polite">{label} screen</p>

      <div className="w-body">
        <ul className="w-points">{p.points.map((x) => <li key={x}>{x}</li>)}</ul>
        <div className="w-side">
          <p className="w-stack-h">Built with</p>
          <p className="w-stack">{p.stack.map((s) => <span key={s}>{s}</span>)}</p>
          <div className="w-cta">
            <Pill href={p.url} target="_blank" rel="noreferrer">Open {p.name}</Pill>
            <span className="pill pill-glass is-off" aria-disabled="true"><span className="pill-t">GitHub · Coming Soon</span></span>
          </div>
        </div>
      </div>
    </article>
  );
}

export default function Projects() {
  return (
    <section className="sec" id="projects" aria-labelledby="pro-h">
      <div className="wrap">
        <Title id="pro-h" num="04" label="Personal projects">Selected work</Title>
        {projects.map((p, i) => <Project key={p.id} p={p} i={i} />)}

        <div className="earlier" id="earlier">
          <h3>Earlier projects</h3>
          <div className="e-grid">
            {earlier.map((p) => (
              <article key={p.name} className="e-card">
                <h4>{p.name}</h4>
                <p>{p.text}</p>
                <p className="e-stack">{p.stack}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
