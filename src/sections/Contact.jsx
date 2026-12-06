import { useRef, useState } from 'react';
import { person } from '../data/resume';
import Title from '../components/Title';
import Pill, { Arrow, Down } from '../components/Pill';

/* The form posts to my CRM's public endpoint (the workspace key can only
   create a lead). Keys live in .env (VITE_LP_*). */
const topics = ['Job opportunity', 'Website', 'Web application', 'WordPress', 'Something else'];
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const LP = {
  endpoint: import.meta.env.VITE_LP_ENDPOINT,
  publicKey: import.meta.env.VITE_LP_PUBLIC_KEY,
  workspaceKey: import.meta.env.VITE_LP_WORKSPACE_KEY,
};

export default function Contact() {
  const empty = { name: '', email: '', topic: topics[0], message: '', company: '' };
  const [v, setV] = useState(empty);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | sent | error
  const opened = useRef(Date.now());
  const set = (k) => (e) => { setV((s) => ({ ...s, [k]: e.target.value })); setErrors((x) => ({ ...x, [k]: undefined })); };
  const mailto = `mailto:${person.email}?subject=${encodeURIComponent(`${v.topic} from your portfolio`)}&body=${encodeURIComponent(v.message)}`;
  const err = (k) => ({ 'aria-invalid': !!errors[k], 'aria-describedby': errors[k] ? `cf-${k}-err` : undefined });

  const submit = async (e) => {
    e.preventDefault();
    const er = {};
    if (v.name.trim().length < 2) er.name = 'Enter your name.';
    if (!EMAIL_RE.test(v.email.trim())) er.email = 'Enter an email I can reply to, like you@company.com.';
    if (v.message.trim().length < 10) er.message = 'Write a line or two about what you need.';
    setErrors(er);
    if (Object.keys(er).length) { document.getElementById(`cf-${Object.keys(er)[0]}`)?.focus(); return; }
    // Spam: the hidden field is filled, or the form was sent in under 3 seconds.
    if (v.company || Date.now() - opened.current < 3000) { setStatus('sent'); return; }
    setStatus('sending');
    try {
      const res = await fetch(LP.endpoint, {
        method: 'POST',
        headers: { apikey: LP.publicKey, 'Content-Type': 'application/json' },
        body: JSON.stringify({
          api_key: LP.workspaceKey,
          payload: { name: v.name.trim(), email: v.email.trim(), service: v.topic, message: v.message.trim(), form: 'Portfolio contact form', page: window.location.href },
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) throw new Error(data.message || res.status);
      setStatus('sent');
    } catch {
      setStatus('error');
    }
  };

  const field = (k, label, input) => (
    <div className={`f-row${k === 'message' ? ' f-wide' : ''}`}>
      <label htmlFor={`cf-${k}`}>{label}</label>
      {input}
      {errors[k] && <span className="f-err" id={`cf-${k}-err`}>{errors[k]}</span>}
    </div>
  );
  const direct = [
    ['Email', person.email, `mailto:${person.email}`],
    ['Phone', person.phone, `tel:${person.phone.replace(/\s/g, '')}`],
    ...person.links.map((s) => [s.label, s.url.replace(/^https:\/\/(www\.)?/, ''), s.url]),
    ['Resume', 'Download PDF', person.resume],
  ];

  return (
    <section className="sec contact" id="contact" aria-labelledby="contact-h">
      <div className="wrap">
        <Title id="contact-h" num="05" label="Contact">Let’s talk</Title>
        <div className="c-grid">
          <div className="c-left">
            <p className="c-lead">Hiring a web developer, or need a website, web application or WordPress work? Send a message and I’ll reply by email.</p>
            <ul className="c-links">
              {direct.map(([l, t, href]) => (
                <li key={l}>
                  <a href={href} {...(href.startsWith('http') ? { target: '_blank', rel: 'noreferrer' } : {})} {...(href === person.resume ? { download: true } : {})}>
                    <span className="c-l">{l}</span><span className="c-t">{t}</span><span className="c-a">{href === person.resume ? <Down /> : <Arrow />}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <form className="c-form" onSubmit={submit} noValidate>
            {status === 'sent' ? (
              <div className="f-done" role="status">
                <p className="f-done-h">Message sent</p>
                <p>Thanks, your message is in. I’ll reply to the email address you gave.</p>
                <button type="button" className="chip-btn" onClick={() => { setStatus('idle'); setV(empty); opened.current = Date.now(); }}>Send another message</button>
              </div>
            ) : (
              <>
                <div className="f-grid">
                  {field('name', 'Your name', <input id="cf-name" autoComplete="name" value={v.name} onChange={set('name')} {...err('name')} />)}
                  {field('email', 'Email to reply to', <input id="cf-email" type="email" autoComplete="email" value={v.email} onChange={set('email')} {...err('email')} />)}
                  <fieldset className="f-row f-wide f-topics">
                    <legend>What is it about?</legend>
                    <div>
                      {topics.map((t) => (
                        <label key={t} className={v.topic === t ? 'is-on' : undefined}>
                          <input type="radio" name="topic" value={t} checked={v.topic === t} onChange={set('topic')} />{t}
                        </label>
                      ))}
                    </div>
                  </fieldset>
                  {field('message', 'What you need, and when', <textarea id="cf-message" rows="5" value={v.message} onChange={set('message')} {...err('message')} />)}
                </div>
                <label className="hp" aria-hidden="true">Company <input tabIndex={-1} autoComplete="off" value={v.company} onChange={set('company')} /></label>
                <div className="f-foot">
                  <Pill disabled={status === 'sending'}>{status === 'sending' ? 'Sending…' : 'Send message'}</Pill>
                  <div aria-live="polite">
                    {status === 'error' && <p className="f-fail">The message didn’t send. Please email me instead: <a href={mailto}>{person.email}</a></p>}
                  </div>
                </div>
              </>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
