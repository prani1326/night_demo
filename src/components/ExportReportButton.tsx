import jsPDF from 'jspdf';
import { toast } from 'react-toastify';

export function ExportReportButton() {
  const handleExport = () => {
    const doc = new jsPDF({ orientation: 'landscape' });
    doc.setFontSize(22);
    doc.text('AcadeMetrics Academic Report', 16, 24);
    doc.setFontSize(12);
    doc.text('CGPA Summary, semester analytics, and performance insights.', 16, 34);
    doc.text('Generated with AcadeMetrics dashboard.', 16, 46);
    doc.save('academetrics-report.pdf');
    toast.success('Report exported successfully.');
  };

  return (
    <button
      onClick={handleExport}
      className="rounded-full bg-amber px-5 py-3 text-sm font-semibold uppercase tracking-[0.15em] text-slate-950 transition hover:bg-yellow-400"
    >
      Export PDF
    </button>
  );
}
