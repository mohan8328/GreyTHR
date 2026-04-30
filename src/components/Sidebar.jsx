import { SALARY_NAV } from "../salaryLinks.js";

export default function Sidebar({
  salaryOpen,
  onToggleSalary,
  activeTopNav,
  onHome,
  onEngage,
  activeSalaryPanel,
  onSalaryItemClick,
}) {
  return (
    <aside className="sidebar">
      <div className="sidebar__brand">
        <span className="brand-msg">.msg</span>
        <span className="brand-global">global</span>
      </div>

      <div className="sidebar__profile">
        <div className="sidebar__avatar" aria-hidden="true">
          <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <circle cx="12" cy="8" r="4" />
            <path d="M4 20c0-4 4-6 8-6s8 2 8 6" strokeLinecap="round" />
          </svg>
        </div>
        <div className="sidebar__profile-text">
          <p className="sidebar__greet">Hi Mohan,</p>
          <a href="#profile" className="link-muted" onClick={(e) => e.preventDefault()}>
            View My Info
          </a>
        </div>
        <button type="button" className="btn-icon sidebar__gear" aria-label="Settings">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="3" />
            <path d="M12 1v2m0 18v2M4.22 4.22l1.42 1.42m12.72 12.72l1.42 1.42M1 12h2m18 0h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" strokeLinecap="round" />
          </svg>
        </button>
      </div>

      <nav className="sidebar__nav">
        <button
          type="button"
          className={`nav-item${activeTopNav === "home" ? " nav-item--active" : ""}`}
          onClick={onHome}
        >
          <span className="nav-icon" aria-hidden="true">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" strokeLinejoin="round" />
            </svg>
          </span>
          Home
        </button>
        <button
          type="button"
          className={`nav-item${activeTopNav === "engage" ? " nav-item--active" : ""}`}
          onClick={onEngage}
        >
          <span className="nav-icon" aria-hidden="true">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 00-2.91-.09z" />
              <path d="M12 15l-3-3a22 22 0 012-3.95A12.88 12.88 0 0122 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 01-4 2z" />
              <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0" />
              <path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
          Engage
        </button>
        <button type="button" className="nav-item nav-item--parent">
          <span className="nav-icon" aria-hidden="true">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="3" y="3" width="7" height="7" />
              <rect x="14" y="3" width="7" height="7" />
              <rect x="3" y="14" width="7" height="7" />
              <rect x="14" y="14" width="7" height="7" />
            </svg>
          </span>
          My Worklife
          <span className="chevron">▾</span>
        </button>
        <button type="button" className="nav-item nav-item--parent">
          <span className="nav-icon" aria-hidden="true">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
            </svg>
          </span>
          To do
          <span className="chevron">▾</span>
        </button>

        <div className="nav-group">
          <button
            type="button"
            className={`nav-item nav-item--parent nav-item--salary${salaryOpen ? " nav-item--open" : ""}`}
            aria-expanded={salaryOpen}
            onClick={onToggleSalary}
          >
            <span className="nav-icon" aria-hidden="true">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 2v20M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6" strokeLinecap="round" />
              </svg>
            </span>
            Salary
            <span className={`chevron${salaryOpen ? " chevron--open" : ""}`}>{salaryOpen ? "▴" : "▾"}</span>
          </button>
          <div className="nav-sub" role="group" aria-label="Salary" hidden={!salaryOpen}>
            {SALARY_NAV.map(({ panel, label }) => (
              <button
                key={panel}
                type="button"
                className={`nav-sub__item${activeSalaryPanel === panel ? " nav-sub__item--active" : ""}`}
                onClick={() => onSalaryItemClick(panel, label)}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      </nav>
    </aside>
  );
}
