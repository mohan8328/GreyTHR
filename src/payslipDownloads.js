export const PAYSLIP_FILES = {
  apr2026: { href: "/pdfs/Payslip_Apr_2026.pdf", filename: "Payslip_Apr_2026.pdf" },
  mar2026: { href: "/pdfs/Payslip_Mar_2026.pdf", filename: "Payslip_Mar_2026.pdf" },
  feb2026: { href: "/pdfs/Payslip_Feb_2026.pdf", filename: "Payslip_Feb_2026.pdf" },
  jan2026: { href: "/pdfs/Payslip_Jan_2026.pdf", filename: "Payslip_Jan_2026.pdf" },
};

export function downloadPayslipMonth(monthKey) {
  const file = PAYSLIP_FILES[monthKey];
  if (!file) return;
  const a = document.createElement("a");
  a.href = file.href;
  a.download = file.filename;
  a.rel = "noopener";
  document.body.appendChild(a);
  a.click();
  a.remove();
}
