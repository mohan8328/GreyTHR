export default function DocumentCenter({ visible, onOpenPayslips }) {
  return (
    <section className="panel" aria-labelledby="panel-doc-heading" hidden={!visible}>
      <div className="banner">
        <div className="banner__text">
          <h2 id="panel-doc-heading" className="banner__title">
            We&apos;ve got it sorted for you!
          </h2>
          <p className="banner__desc">
            All Documents are now in one place.. You can now request a new letter if you don&apos;t find the one you were
            looking for..
          </p>
        </div>
        <div className="banner__illus" aria-hidden="true" />
      </div>

      <h3 className="section-title">Documents</h3>
      <div className="card-grid card-grid--5">
        <article className="doc-card">
          <div className="doc-card__icon doc-card__icon--paper" />
          <h4>Documents</h4>
          <button type="button" className="view-all">
            View All
          </button>
        </article>
        <article className="doc-card">
          <div className="doc-card__icon doc-card__icon--payslip" />
          <h4>Payslips</h4>
          <button type="button" className="view-all" onClick={onOpenPayslips}>
            View All
          </button>
        </article>
        <article className="doc-card">
          <div className="doc-card__icon doc-card__icon--f16" />
          <h4>Form 16</h4>
          <button type="button" className="view-all">
            View All
          </button>
        </article>
        <article className="doc-card">
          <div className="doc-card__icon doc-card__icon--policy" />
          <h4>Company Policies</h4>
          <button type="button" className="view-all">
            View All
          </button>
        </article>
        <article className="doc-card">
          <div className="doc-card__icon doc-card__icon--forms" />
          <h4>Forms</h4>
          <button type="button" className="view-all">
            View All
          </button>
        </article>
      </div>

      <h3 className="section-title">Request</h3>
      <div className="card-grid card-grid--1">
        <article className="doc-card doc-card--wide">
          <div className="doc-card__row">
            <div className="doc-card__icon doc-card__icon--letter" />
            <div>
              <h4>Letters</h4>
              <button type="button" className="view-all">
                View All
              </button>
            </div>
          </div>
          <p className="doc-card__meta">
            Pending: 0 &nbsp;&nbsp; Closed: 0
          </p>
        </article>
      </div>
    </section>
  );
}
