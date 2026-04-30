import { useState } from "react";
import { downloadPayslipMonth } from "../payslipDownloads.js";

const MONTH_KEYS = ["apr2026", "mar2026", "feb2026", "jan2026"];
const MONTH_LABELS = { apr2026: "Apr 2026", mar2026: "Mar 2026", feb2026: "Feb 2026", jan2026: "Jan 2026" };

export default function PayslipPanel({ visible }) {
  const [payslipTab, setPayslipTab] = useState("payslip");
  const [month, setMonth] = useState("apr2026");

  const triggerDownload = (key = month) => {
    downloadPayslipMonth(key);
  };

  const handleMonthChange = (e) => {
    const next = e.target.value;
    setMonth(next);
    if (visible) triggerDownload(next);
  };

  return (
    <section className="panel panel--payslips" aria-labelledby="payslip-heading" hidden={!visible}>
      <h2 id="payslip-heading" className="visually-hidden">
        Payslips
      </h2>
      <div className="payslip-toolbar">
        <div className="segmented" role="tablist" aria-label="Payslip type">
          <button
            type="button"
            className={`segmented__btn${payslipTab === "payslip" ? " segmented__btn--active" : ""}`}
            role="tab"
            aria-selected={payslipTab === "payslip"}
            onClick={() => setPayslipTab("payslip")}
          >
            Payslip
          </button>
          <button
            type="button"
            className={`segmented__btn${payslipTab === "reimb" ? " segmented__btn--active" : ""}`}
            role="tab"
            aria-selected={payslipTab === "reimb"}
            onClick={() => setPayslipTab("reimb")}
          >
            Reimb. Payslip
          </button>
        </div>
        <div className="payslip-toolbar__right">
          <button type="button" className="btn-download" aria-label="Download payslip" onClick={() => triggerDownload()}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          <label className="sr-only" htmlFor="payslip-month">
            Select month
          </label>
          <select id="payslip-month" className="payslip-select" name="month" value={month} onChange={handleMonthChange}>
            {MONTH_KEYS.map((k) => (
              <option key={k} value={k}>
                {MONTH_LABELS[k]}
              </option>
            ))}
          </select>
        </div>
      </div>
      <div className="payslip-preview card-surface">
        <p className="payslip-preview__hint">
          Preview area — connect your payroll API or embed PDF viewer here.
        </p>
      </div>
    </section>
  );
}
