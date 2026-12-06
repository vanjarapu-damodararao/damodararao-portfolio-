import { useState } from 'react';
import { abilities, skills } from '../data/resume';
import Title from '../components/Title';

/* A moving strip of every skill (with a pause button), the full list
   by group, and what I can do, taken from the job duties. */
const all = skills.flatMap(([, list]) => list);
const half = Math.ceil(all.length / 2);
const rows = [all.slice(0, half), all.slice(half)];
const startPaused = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export default function Skills() {
  const [paused, setPaused] = useState(startPaused);
  return (
    <section className="sec" id="skills" aria-labelledby="skills-h">
      <div className="wrap">
        <Title id="skills-h" num="02" label="Skills">Skills</Title>
      </div>

      <div className={`marquee${paused ? ' is-paused' : ''}`} aria-hidden="true">
        {rows.map((r, k) => (
          <div className={`mq-row${k ? ' mq-rev' : ''}`} key={k}>
            {[0, 1].map((c) => <div className="mq-track" key={c}>{r.map((s) => <span key={s}>{s}</span>)}</div>)}
          </div>
        ))}
      </div>

      <div className="wrap">
        <div className="mq-ctrl">
          <button type="button" className="chip-btn" aria-pressed={paused} onClick={() => setPaused((p) => !p)}>
            <span aria-hidden="true">{paused ? '▶' : '❚❚'}</span>{paused ? 'Play the strip' : 'Pause the strip'}
          </button>
        </div>

        <dl className="s-groups">
          {skills.map(([g, list]) => (
            <div key={g}>
              <dt>{g}</dt>
              <dd>{list.map((s) => <span key={s}>{s}</span>)}</dd>
            </div>
          ))}
        </dl>

        <h3 className="s-can-h">What I can do</h3>
        <ol className="s-can">
          {abilities.map(([t, d], i) => (
            <li key={t}>
              <span className="s-n">{String(i + 1).padStart(2, '0')}</span>
              <h4>{t}</h4>
              <p>{d}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
