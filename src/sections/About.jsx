import { jobs, person } from '../data/resume';
import Title from '../components/Title';
import Pill, { Down } from '../components/Pill';

export default function About() {
  const [now, before] = jobs;
  return (
    <section className="sec" id="about" aria-labelledby="about-h">
      <div className="wrap">
        <Title id="about-h" num="01" label="About" outline>Hello</Title>
        <div className="about">
          <figure className="a-photo">
            <img src={person.photo.src} width={person.photo.width} height={person.photo.height} alt="" loading="lazy" />
            <figcaption>{person.name}<span>{person.role}</span></figcaption>
          </figure>
          <div className="a-text">
            <p className="a-lead">I’m a web developer with <em>3 years</em> of building client websites and business applications with React, PHP (Laravel) and WordPress.</p>
            <p>Right now I’m a {now.title} at {now.company}, a {now.about.toLowerCase()}, where I build and maintain client websites from development through deployment. Before that I was a {before.title} at {before.company.replace(' Pvt. Ltd.', '')}, building web applications in React and Laravel.</p>
            <div className="a-cta">
              <Pill href={person.resume} download icon={<Down />}>Download resume</Pill>
              <span>PDF, 1 page</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
