import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import { format } from "date-fns";
import { Project } from "@/types";

export async function exportProjectToPDF(project: Project) {
  const doc = new jsPDF({ unit: "mm", format: "a4", compress: true });
  const pageWidth = doc.internal.pageSize.getWidth();
  const margin = 20;
  const contentWidth = pageWidth - 2 * margin;
  
  // Theme (approximate app design tokens)
  const theme = {
    primary: [36, 66, 110] as [number, number, number], // matches --primary
    muted: [75, 85, 99] as [number, number, number],
    border: [226, 232, 240] as [number, number, number],
    zebra: [248, 250, 252] as [number, number, number],
    success: [34, 197, 94] as [number, number, number],
    warning: [245, 158, 11] as [number, number, number],
    danger: [239, 68, 68] as [number, number, number],
  };
  
  // Header banner
  doc.setFillColor(...theme.primary);
  doc.rect(0, 0, pageWidth, 28, "F");
  doc.setTextColor(255, 255, 255);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(14);
  doc.text("Project Report", margin, 18);
  doc.setFontSize(10);
  doc.setFont("helvetica", "normal");
  doc.text(format(new Date(project.lastUpdated), "PPP"), pageWidth - margin, 18, { align: "right" });
  
  // Title
  doc.setTextColor(0, 0, 0);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(20);
  doc.text(project.title, margin, 42);
  
  // Project metadata
  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);
  doc.setTextColor(...theme.muted);
  let yPos = 52;
  
  // Division
  doc.text(`Division: ${project.division}`, margin, yPos);
  yPos += 7;
  
  // Owners
  const ownerNames = project.owners.map(o => o.name).join(", ");
  doc.text(`Owners: ${ownerNames}`, margin, yPos);
  yPos += 7;
  
  // Dates
  doc.text(`Start: ${format(new Date(project.startDate), "PPP")}`, margin, yPos);
  doc.text(`End: ${format(new Date(project.endDate), "PPP")}`, pageWidth / 2, yPos);
  yPos += 7;
  
  // Status and Priority
  doc.text(`Status: ${project.status}`, margin, yPos);
  doc.text(`Priority: ${project.priority}`, pageWidth / 2, yPos);
  yPos += 10;
  
  // Divider
  doc.setDrawColor(...theme.border);
  doc.line(margin, yPos, pageWidth - margin, yPos);
  yPos += 8;
  
  // Project Information section
  if (project.info) {
    doc.setFontSize(12);
    doc.setFont("helvetica", "bold");
    doc.text("Project Information", margin, yPos);
    yPos += 7;
    
    doc.setFontSize(10);
    doc.setFont("helvetica", "normal");
    const infoLines = doc.splitTextToSize(project.info, contentWidth);
    doc.text(infoLines, margin, yPos);
    yPos += infoLines.length * 5 + 7;
  }
  
  // Barriers/Challenges section
  if (project.barriers) {
    doc.setFontSize(12);
    doc.setFont("helvetica", "bold");
    doc.text("Barriers / Challenges", margin, yPos);
    yPos += 7;
    
    doc.setFontSize(10);
    doc.setFont("helvetica", "normal");
    const barrierLines = doc.splitTextToSize(project.barriers, contentWidth);
    doc.text(barrierLines, margin, yPos);
    yPos += barrierLines.length * 5 + 10;
  }
  
  // Milestones section
  if (project.milestones && project.milestones.length > 0) {
    // Check if we need a new page
    if (yPos > 200) {
      doc.addPage();
      yPos = 20;
    }
    
    doc.setFontSize(12);
    doc.setFont("helvetica", "bold");
    doc.text("Milestones", margin, yPos);
    yPos += 10;
    
    // Prepare table data
    const tableData = project.milestones.map(milestone => [
      milestone.title,
      format(new Date(milestone.targetDate), "MM/dd/yyyy"),
      milestone.status,
      milestone.description || ""
    ]);
    
    // Add milestones table
    autoTable(doc, {
      startY: yPos,
      head: [["Milestone", "Target Date", "Status", "Description"]],
      body: tableData,
      margin: { left: margin, right: margin },
      theme: "grid",
      styles: {
        fontSize: 8,
        cellPadding: 2,
        overflow: 'linebreak',
        lineColor: theme.border as [number, number, number],
        lineWidth: 0.2,
      },
      headStyles: {
        fillColor: theme.primary as [number, number, number],
        textColor: 255,
        fontStyle: "bold",
      },
      alternateRowStyles: {
        fillColor: theme.zebra as [number, number, number],
      },
      columnStyles: {
        0: { cellWidth: 40 },
        1: { cellWidth: 28, halign: 'center' },
        2: { cellWidth: 25, halign: 'center' },
        3: { cellWidth: 'auto' },
      },
    });
    
    yPos = (doc as any).lastAutoTable.finalY + 10;
  }
  
  // Accomplishments section
  if (project.accomplishments && project.accomplishments.length > 0) {
    // Check if we need a new page
    if (yPos > 220) {
      doc.addPage();
      yPos = 20;
    }
    
    doc.setFontSize(12);
    doc.setFont("helvetica", "bold");
    doc.text("Accomplishments", margin, yPos);
    yPos += 10;
    
    const accTableData = project.accomplishments.map(acc => [
      format(new Date(acc.date), "MM/dd/yyyy"),
      acc.description,
      acc.addedBy.name
    ]);
    
    autoTable(doc, {
      startY: yPos,
      head: [["Date", "Accomplishment", "Added By"]],
      body: accTableData,
      margin: { left: margin, right: margin },
      theme: "grid",
      styles: {
        fontSize: 8,
        cellPadding: 2,
        overflow: 'linebreak',
        lineColor: theme.border as [number, number, number],
        lineWidth: 0.2,
      },
      headStyles: {
        fillColor: theme.primary as [number, number, number],
        textColor: 255,
        fontStyle: "bold",
      },
      alternateRowStyles: {
        fillColor: theme.zebra as [number, number, number],
      },
      columnStyles: {
        0: { cellWidth: 28, halign: 'center' },
        1: { cellWidth: 'auto' },
        2: { cellWidth: 30 },
      },
    });
  }
  
  // Footer with timestamp
  const addFooter = () => {
    const timestamp = format(new Date(), "PPP 'at' p");
    doc.setFontSize(8);
    doc.setFont("helvetica", "italic");
    doc.text(
      `Generated on ${timestamp}`,
      pageWidth / 2,
      doc.internal.pageSize.getHeight() - 10,
      { align: "center" }
    );
  };
  
  addFooter();
  
  // Save the PDF
  doc.save(`${project.title.replace(/[^a-zA-Z0-9]/g, "_")}_Report.pdf`);
}
