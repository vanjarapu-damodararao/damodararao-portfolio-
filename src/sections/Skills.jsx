import SectionHeading from '../components/SectionHeading';
import { skills } from '../data/skills';

/*
  SKILLS: one unified "specimen sheet" of the technologies I use.
  Each cell is signed with a small piece of real syntax instead of a logo.
  Edit src/data/skills.js
*/
export default function Skills() {
  return (
    <section className="block skills" id="skills" aria-labelledby="skills-h">
      <div className="wrap">
        <SectionHeading index="05" label="Skills & technologies" id="skills-h" title="The tools behind" accent="the work.">
          <p>The technologies I use to build websites and web applications.</p>
        </SectionHeading>

        <ul className="spec" data-reveal>
          {skills.map((s, i) => (
            <li className="spec-cell" key={s.name}>
              <span className="spec-n" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
              <code className="spec-token" aria-hidden="true">{s.token}</code>
              <h3 className="spec-name">{s.name}</h3>
              <p className="spec-use">{s.use}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
