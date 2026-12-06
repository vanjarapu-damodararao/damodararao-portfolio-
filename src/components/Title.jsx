/* Section title: a giant word with a small numbered label. outline = stroke only. */
export default function Title({ id, num, label, children, outline = false }) {
  return (
    <header className="t-head">
      <p className="t-label"><span>{num}</span>{label}</p>
      <h2 id={id} className={`t-big${outline ? ' t-outline' : ''}`}>{children}</h2>
    </header>
  );
}
