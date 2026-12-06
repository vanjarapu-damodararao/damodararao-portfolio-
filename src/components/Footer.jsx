import { person } from '../data/resume';

export default function Footer() {
  return (
    <footer className="foot">
      <div className="wrap foot-in">
        <p>{person.name}, {person.role.toLowerCase()}</p>
        <a href="#home">Back to top</a>
      </div>
    </footer>
  );
}
