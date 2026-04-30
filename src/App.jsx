import { useCallback, useState } from "react";
import Sidebar from "./components/Sidebar.jsx";
import DocumentCenter from "./components/DocumentCenter.jsx";
import PayslipPanel from "./components/PayslipPanel.jsx";
import PlaceholderPanel from "./components/PlaceholderPanel.jsx";

export default function App() {
  const [view, setView] = useState("documents");
  const [placeholderTitle, setPlaceholderTitle] = useState("Section");
  const [salaryOpen, setSalaryOpen] = useState(true);
  const [activeTopNav, setActiveTopNav] = useState("home");
  const [activeSalaryPanel, setActiveSalaryPanel] = useState(null);

  const goHome = useCallback(() => {
    setView("documents");
    setActiveTopNav("home");
    setActiveSalaryPanel(null);
  }, []);

  const goEngage = useCallback(() => {
    setView("placeholder");
    setPlaceholderTitle("Engage");
    setActiveTopNav("engage");
    setActiveSalaryPanel(null);
  }, []);

  const goPayslips = useCallback(() => {
    setSalaryOpen(true);
    setView("payslips");
    setActiveTopNav(null);
    setActiveSalaryPanel("payslips");
  }, []);

  const onSalaryItemClick = useCallback((panel, label) => {
    setActiveSalaryPanel(panel);
    if (panel === "payslips") {
      goPayslips();
      return;
    }
    setView("placeholder");
    setPlaceholderTitle(label);
    setActiveTopNav(null);
  }, [goPayslips]);

  return (
    <div className="app-root">
      <Sidebar
        salaryOpen={salaryOpen}
        onToggleSalary={() => setSalaryOpen((o) => !o)}
        activeTopNav={activeTopNav}
        onHome={goHome}
        onEngage={goEngage}
        activeSalaryPanel={activeSalaryPanel}
        onSalaryItemClick={onSalaryItemClick}
      />
      <main className="main">
        <header className="main__top">
          <h1 className="main__title">Document Center</h1>
          <div className="main__actions">
            <button type="button" className="btn-quicklinks">
              Quick Links ▾
            </button>
            <button type="button" className="btn-icon" aria-label="Notifications">
              <span className="bell">🔔</span>
            </button>
            <button type="button" className="btn-icon" aria-label="Log out">
              <span aria-hidden="true">⏻</span>
            </button>
          </div>
        </header>

        <DocumentCenter visible={view === "documents"} onOpenPayslips={goPayslips} />
        <PayslipPanel visible={view === "payslips"} />
        <PlaceholderPanel visible={view === "placeholder"} title={placeholderTitle} />
      </main>
    </div>
  );
}
