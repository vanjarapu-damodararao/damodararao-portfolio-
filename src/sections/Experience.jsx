import { useEffect, useRef } from 'react';
import { jobs } from '../data/resume';
import Title from '../components/Title';

/* Going back in time: a big year, then what started that year.
   Each year fills in from outline to solid as it reaches the middle of the screen. */
const [gtg, big] = jobs;
const years = [
  ['2025', [gtg]],
  ['2023', [big]],
];

export default function Experience() {
  const list = useRef(null);
  useEffect(() => {
    const els = list.current.querySelectorAll('.y-block');
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && e.target.classList.add('is-in')), { rootMargin: '0px 0px -45% 0px' });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <section className="sec" id="experience" aria-labelledby="exp-h">
      <div className="wrap">
        <Title id="exp-h" num="03" label="Experience, going back in time">Experience</Title>
        <ol className="years" ref={list}>
          {years.map(([y, items]) => (
            <li className="y-block" key={y}>
              <p className="y-num" aria-label={`From ${y}`}><span aria-hidden="true">{y}</span></p>
              <div className="y-items">
                {items.map((job) => (
                  <article className="y-item" key={job.id}>
                    <p className="y-when">{job.from} to {job.to}</p>
                    <h3>{job.title}<span>{job.company}</span></h3>
                    <p className="y-about">{job.about}</p>
                    <ul>{job.duties.map((d) => <li key={d}>{d}</li>)}</ul>
                  </article>
                ))}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
