import { useRef, useState } from 'react';

/*
  PRODUCT SHEET: a full case study for an app (layout: 'product').
  Laid out like one drawing sheet: title block, screens, story,
  architecture, and an honest feature schedule.
  All content comes from src/data/projects.js
*/

const STATUS = { built: 'Built', partial: 'Partly built', planned: 'Planned' };

function LogoMark() {
  return (
    <svg className="lp-mark" width="44" height="44" viewBox="0 0 32 32" aria-hidden="true">
      <rect width="32" height="32" rx="6" fill="#1B2A4A" />
      <path d="M9 22V10h3v9.4h7V22z" fill="#F6F5F1" />
      <rect x="20.5" y="9.5" width="3" height="3" fill="#FF4F1A" />
    </svg>
  );
}

/** A link button, or a muted "coming soon" label when there's no URL yet. */
function LinkButton({ href, children, soon, solid }) {
  if (!href) {
    return (
      <span className="btn soon" aria-disabled="true">
        <span>{soon}</span>
      </span>
    );
  }
  return (
    <a className={`btn ${solid ? 'solid' : ''}`} href={href} target="_blank" rel="noopener noreferrer">
      <span>{children}</span><span className="arr" aria-hidden="true">↗</span>
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

export default function ProductSheet({ project: p, index }) {
  const [shot, setShot] = useState(0);
  const tabRefs = useRef([]);
  const num = String(index + 1).padStart(2, '0');
  const id = p.id;

  // Arrow keys move between the screen tabs (standard tab pattern)
  const onKey = (e) => {
    const n = p.screens.length;
    const next = e.key === 'ArrowRight' ? (shot + 1) % n : e.key === 'ArrowLeft' ? (shot - 1 + n) % n : null;
    if (next === null) return;
    e.preventDefault();
    setShot(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <article className="lp" id={id} aria-labelledby={`${id}-title`}>
      {/* Title block */}
      <header className="lp-top">
        <div className="lp-brand">
          <LogoMark />
          <div>
            <h3 id={`${id}-title`}>{p.title}</h3>
            <p>{p.subtitle}</p>
          </div>
        </div>
        <ul className="lp-chips">
          <li className="chip-kind">{p.kind}</li>
          <li className="chip-status"><i aria-hidden="true" />{p.status}</li>
        </ul>
        <p className="lp-no">Project {num} · {p.meta.join(' · ')}</p>
      </header>

      {/* Case-study navigation */}
      <nav className="lp-nav" aria-label={`${p.title} case study`}>
        <a href={`#${id}-overview`}>Overview</a>
        <a href={`#${id}-screens`}>Screens</a>
        <a href={`#${id}-architecture`}>Architecture</a>
        <a href={`#${id}-features`}>Features</a>
      </nav>

      <div className="lp-show">
        {/* Screens */}
        <div className="lp-stage" id={`${id}-screens`}>
          <div className="lp-tabs" role="tablist" aria-label="App screens">
            {p.screens.map((s, i) => (
              <button
                key={s.label}
                ref={(el) => (tabRefs.current[i] = el)}
                type="button"
                role="tab"
                id={`${id}-tab-${i}`}
                aria-selected={shot === i}
                aria-controls={`${id}-panel`}
                tabIndex={shot === i ? 0 : -1}
                onClick={() => setShot(i)}
                onKeyDown={onKey}
              >
                <span aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>{s.label}
              </button>
            ))}
          </div>
          <div className="lp-browser" role="tabpanel" id={`${id}-panel`} aria-labelledby={`${id}-tab-${shot}`}>
            <div className="lp-bar" aria-hidden="true"><i /><i /><i /><span>leadpilot · {p.screens[shot].label.toLowerCase()}</span></div>
            <div className="lp-screens">
              {p.screens.map((s, i) => (
                <img
                  key={s.src}
                  src={s.src}
                  alt={s.alt}
                  width="1440"
                  height="900"
                  loading="lazy"
                  decoding="async"
                  className={shot === i ? 'on' : ''}
                  aria-hidden={shot !== i}
                />
              ))}
            </div>
          </div>
          {p.mobileScreen && (
            <figure className="lp-phone">
              <img src={p.mobileScreen.src} alt={p.mobileScreen.alt} width="780" height="1688" loading="lazy" decoding="async" />
            </figure>
          )}
          <p className="lp-note">{p.screensNote}</p>
        </div>

        {/* Story */}
        <div className="lp-story" id={`${id}-overview`}>
          <h4>Website enquiries <span className="serif">shouldn’t get lost in an inbox.</span></h4>
          <p className="lp-summary">{p.summary}</p>
          <dl className="lp-dl">
            {p.overview.map(([k, v]) => (
              <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
            ))}
            <div>
              <dt>Stack</dt>
              <dd><ul className="lp-stack" aria-label="Technologies">{p.stack.map((t) => <li key={t}>{t}</li>)}</ul></dd>
            </div>
          </dl>
          <div className="lp-ctas">
            <LinkButton href={p.demoUrl} soon="Live demo · Coming Soon" solid>Live demo</LinkButton>
            <LinkButton href={p.githubUrl} soon="GitHub · Coming Soon">GitHub</LinkButton>
          </div>
          {p.appUrl && (
            <p className="lp-app">
              The production app is live at{' '}
              <a href={p.appUrl} target="_blank" rel="noopener noreferrer">{p.appUrl.replace(/^https?:\/\//, '')}<span className="sr-only"> (opens in a new tab)</span></a>
              {' '}(sign-in required). A public demo login is on the way.
            </p>
          )}
        </div>
      </div>

      {/* Architecture */}
      <section className="lp-arch" id={`${id}-architecture`} aria-labelledby={`${id}-arch-h`}>
        <h4 id={`${id}-arch-h`}>How an enquiry travels</h4>
        <ol className="lp-nodes">
          {p.architecture.map((n, i) => (
            <li key={n.name}>
              <small>{String(i + 1).padStart(2, '0')} · {n.step}</small>
              <b>{n.name}</b>
              <span>{n.text}</span>
            </li>
          ))}
        </ol>
      </section>

      {/* Feature schedule */}
      <section className="lp-feat" id={`${id}-features`} aria-labelledby={`${id}-feat-h`}>
        <h4 id={`${id}-feat-h`}>Feature status</h4>
        <ul>
          {p.features.map(([name, status, note], i) => (
            <li key={name}>
              <span className="n" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
              <span className="t">{name}{note && <em> · {note}</em>}</span>
              <span className={`st ${status}`}>{STATUS[status]}</span>
            </li>
          ))}
        </ul>
      </section>

      <footer className="lp-foot">
        <span>Independent project, designed and built by me</span>
        <span>No invented users, revenue or metrics</span>
      </footer>
    </article>
  );
}
