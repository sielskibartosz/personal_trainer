export default function Section({ id, title, intro, children, className = "" }) {
  return (
    <section id={id} className={`section ${className}`}>
      <div className="section-inner">
        {title && (
          <header className="section-header reveal">
            <h2 className="section-title">{title}</h2>
            {intro && <p className="section-intro">{intro}</p>}
          </header>
        )}
        {children}
      </div>
    </section>
  );
}
