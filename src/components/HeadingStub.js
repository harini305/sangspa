/** Compact text-only heading for inner pages (no image), perforated like a tear-off stub. */
export default function HeadingStub({ title, lead, side, next = 'var(--forest)' }) {
  return (
    <section className="stub t-paper" style={{ '--next': next }}>
      <div className="wrap stub__grid" data-reveal>
        <div>
          <h1 data-r>{title}</h1>
          {lead ? <p className="lead" data-r>{lead}</p> : null}
        </div>
        {side ? <div className="stub__side" data-r>{side}</div> : null}
      </div>
    </section>
  );
}
