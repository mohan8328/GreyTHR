export default function PlaceholderPanel({ visible, title }) {
  return (
    <section className="panel" aria-live="polite" hidden={!visible}>
      <div className="placeholder-card card-surface">
        <p className="placeholder-card__title">{title}</p>
        <p className="placeholder-card__desc">
          This is a static replica. Hook this route to your app when ready.
        </p>
      </div>
    </section>
  );
}
