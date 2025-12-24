import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import { format } from "date-fns";
import { Project } from "@/types";

export async function exportProjectToPDF(project: Project) {
  const doc = new jsPDF({ unit: "mm", format: "a4", compress: true });
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 20;
  const contentWidth = pageWidth - 2 * margin;
  
  // Theme colors
  const theme = {
    primary: [36, 66, 110] as [number, number, number],
    muted: [75, 85, 99] as [number, number, number],
    border: [226, 232, 240] as [number, number, number],
    zebra: [248, 250, 252] as [number, number, number],
    success: [34, 197, 94] as [number, number, number],
    warning: [245, 158, 11] as [number, number, number],
    danger: [239, 68, 68] as [number, number, number],
  };

  let yPos = 0;

  const checkPageBreak = (requiredSpace: number) => {
    if (yPos + requiredSpace > pageHeight - 25) {
      doc.addPage();
      yPos = 20;
      return true;
    }
    return false;
  };

  const addSectionHeader = (title: string) => {
    checkPageBreak(20);
    doc.setFontSize(12);
    doc.setFont("helvetica", "bold");
    doc.setTextColor(0, 0, 0);
    doc.text(title, margin, yPos);
    yPos += 8;
  };

  const addDivider = () => {
    doc.setDrawColor(...theme.border);
    doc.line(margin, yPos, pageWidth - margin, yPos);
    yPos += 8;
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
  yPos = 52;
  
  // Basic info row
  if (project.functionalArea) {
    doc.text(`Functional Area: ${project.functionalArea}`, margin, yPos);
  }
  if (project.projectOwnership) {
    doc.text(`Ownership: ${project.projectOwnership}`, pageWidth / 2, yPos);
  }
  yPos += 6;
  
  // Staff Lead & Design Consultant
  if (project.staffLead || project.designConsultant) {
    if (project.staffLead) {
      doc.text(`Staff Lead: ${project.staffLead.name}`, margin, yPos);
    }
    if (project.designConsultant) {
      doc.text(`Design Consultant: ${project.designConsultant.name}`, pageWidth / 2, yPos);
    }
    yPos += 6;
  }
  
  // Dates
  if (project.startDate && project.endDate) {
    doc.text(`Start: ${format(new Date(project.startDate), "PPP")}`, margin, yPos);
    doc.text(`End: ${format(new Date(project.endDate), "PPP")}`, pageWidth / 2, yPos);
    yPos += 6;
  }
  
  // Status and Commitment
  doc.text(`Status: ${project.status}`, margin, yPos);
  if (project.commitmentLevel) {
    doc.text(`Commitment: ${project.commitmentLevel}`, pageWidth / 2, yPos);
  }
  yPos += 6;
  
  // Additional metadata
  if (project.innoPhase || project.category) {
    if (project.innoPhase) {
      doc.text(`Innovation Phase: ${project.innoPhase}`, margin, yPos);
    }
    if (project.category) {
      doc.text(`Category: ${project.category}`, pageWidth / 2, yPos);
    }
    yPos += 6;
  }
  
  if (project.requestedBy || project.businessOutcome) {
    if (project.requestedBy) {
      doc.text(`Requested By: ${project.requestedBy}`, margin, yPos);
    }
    if (project.businessOutcome) {
      doc.text(`Business Outcome: ${project.businessOutcome}`, pageWidth / 2, yPos);
    }
    yPos += 6;
  }
  
  if (project.levelOfEffort) {
    doc.text(`Level of Effort: ${project.levelOfEffort}`, margin, yPos);
    yPos += 6;
  }
  
  yPos += 4;
  addDivider();
  
  // Problem to Solve section
  if (project.problemToSolve) {
    addSectionHeader("Problem to Solve");
    doc.setFontSize(10);
    doc.setFont("helvetica", "normal");
    doc.setTextColor(...theme.muted);
    const problemLines = doc.splitTextToSize(project.problemToSolve, contentWidth);
    doc.text(problemLines, margin, yPos);
    yPos += problemLines.length * 5 + 8;
  }
  
  // Additional Info section
  if (project.additionalInfo) {
    addSectionHeader("Additional Information");
    doc.setFontSize(10);
    doc.setFont("helvetica", "normal");
    doc.setTextColor(...theme.muted);
    const infoLines = doc.splitTextToSize(project.additionalInfo, contentWidth);
    doc.text(infoLines, margin, yPos);
    yPos += infoLines.length * 5 + 8;
  }
  
  // Budget section
  if (project.budget) {
    addSectionHeader("Budget Overview");
    
    const formatCurrency = (amount: number) => 
      new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(amount);
    
    autoTable(doc, {
      startY: yPos,
      head: [["Budgeted", "Committed", "Actual", "Remaining"]],
      body: [[
        formatCurrency(project.budget.budgeted),
        formatCurrency(project.budget.committed),
        formatCurrency(project.budget.actual),
        formatCurrency(project.budget.budgeted - project.budget.actual)
      ]],
      margin: { left: margin, right: margin },
      theme: "grid",
      styles: {
        fontSize: 9,
        cellPadding: 3,
        halign: 'center',
        lineColor: theme.border,
        lineWidth: 0.2,
      },
      headStyles: {
        fillColor: theme.primary,
        textColor: 255,
        fontStyle: "bold",
      },
    });
    
    yPos = (doc as any).lastAutoTable.finalY + 10;
  }
  
  // Milestones section
  if (project.milestones && project.milestones.length > 0) {
    checkPageBreak(40);
    addSectionHeader("Milestones");
    
    const tableData = project.milestones.map(milestone => [
      milestone.title,
      format(new Date(milestone.targetDate), "MM/dd/yyyy"),
      milestone.status,
      milestone.description || "—"
    ]);
    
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
        lineColor: theme.border,
        lineWidth: 0.2,
      },
      headStyles: {
        fillColor: theme.primary,
        textColor: 255,
        fontStyle: "bold",
      },
      alternateRowStyles: {
        fillColor: theme.zebra,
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
    checkPageBreak(40);
    addSectionHeader("Accomplishments");
    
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
        lineColor: theme.border,
        lineWidth: 0.2,
      },
      headStyles: {
        fillColor: theme.primary,
        textColor: 255,
        fontStyle: "bold",
      },
      alternateRowStyles: {
        fillColor: theme.zebra,
      },
      columnStyles: {
        0: { cellWidth: 28, halign: 'center' },
        1: { cellWidth: 'auto' },
        2: { cellWidth: 30 },
      },
    });
    
    yPos = (doc as any).lastAutoTable.finalY + 10;
  }
  
  // Resource Allocation section
  if (project.resourceNeeds && project.resourceNeeds.length > 0) {
    checkPageBreak(40);
    addSectionHeader("Resource Allocation");
    
    const resourceTableData = project.resourceNeeds.map(resource => [
      resource.person.name,
      resource.role,
      `${resource.allocation}%`,
      resource.availability === 'green' ? 'Available' : 
        resource.availability === 'yellow' ? 'Limited' : 'Unavailable'
    ]);
    
    autoTable(doc, {
      startY: yPos,
      head: [["Team Member", "Role", "Allocation", "Availability"]],
      body: resourceTableData,
      margin: { left: margin, right: margin },
      theme: "grid",
      styles: {
        fontSize: 8,
        cellPadding: 2,
        overflow: 'linebreak',
        lineColor: theme.border,
        lineWidth: 0.2,
      },
      headStyles: {
        fillColor: theme.primary,
        textColor: 255,
        fontStyle: "bold",
      },
      alternateRowStyles: {
        fillColor: theme.zebra,
      },
      columnStyles: {
        0: { cellWidth: 50 },
        1: { cellWidth: 40, halign: 'center' },
        2: { cellWidth: 30, halign: 'center' },
        3: { cellWidth: 'auto', halign: 'center' },
      },
    });
    
    yPos = (doc as any).lastAutoTable.finalY + 10;
  }
  
  // Project Materials section
  if (project.materials && project.materials.length > 0) {
    checkPageBreak(40);
    addSectionHeader("Project Materials");
    
    const materialsTableData = project.materials.map(material => [
      material.name,
      material.type,
      material.uploadedBy.name,
      format(new Date(material.uploadedAt), "MM/dd/yyyy")
    ]);
    
    autoTable(doc, {
      startY: yPos,
      head: [["Material", "Type", "Uploaded By", "Date"]],
      body: materialsTableData,
      margin: { left: margin, right: margin },
      theme: "grid",
      styles: {
        fontSize: 8,
        cellPadding: 2,
        overflow: 'linebreak',
        lineColor: theme.border,
        lineWidth: 0.2,
      },
      headStyles: {
        fillColor: theme.primary,
        textColor: 255,
        fontStyle: "bold",
      },
      alternateRowStyles: {
        fillColor: theme.zebra,
      },
      columnStyles: {
        0: { cellWidth: 'auto' },
        1: { cellWidth: 30, halign: 'center' },
        2: { cellWidth: 35 },
        3: { cellWidth: 28, halign: 'center' },
      },
    });
    
    yPos = (doc as any).lastAutoTable.finalY + 10;
  }
  
  // Collaboration Notes section
  if (project.collaborationNotes && project.collaborationNotes.length > 0) {
    checkPageBreak(40);
    addSectionHeader("Collaboration Notes");
    
    const notesTableData = project.collaborationNotes.map(note => [
      format(new Date(note.createdAt), "MM/dd/yyyy"),
      note.author.name,
      note.content
    ]);
    
    autoTable(doc, {
      startY: yPos,
      head: [["Date", "Author", "Note"]],
      body: notesTableData,
      margin: { left: margin, right: margin },
      theme: "grid",
      styles: {
        fontSize: 8,
        cellPadding: 2,
        overflow: 'linebreak',
        lineColor: theme.border,
        lineWidth: 0.2,
      },
      headStyles: {
        fillColor: theme.primary,
        textColor: 255,
        fontStyle: "bold",
      },
      alternateRowStyles: {
        fillColor: theme.zebra,
      },
      columnStyles: {
        0: { cellWidth: 28, halign: 'center' },
        1: { cellWidth: 35 },
        2: { cellWidth: 'auto' },
      },
    });
  }
  
  // Add footer to all pages
  const pageCount = doc.getNumberOfPages();
  const timestamp = format(new Date(), "PPP 'at' p");
  
  for (let i = 1; i <= pageCount; i++) {
    doc.setPage(i);
    doc.setFontSize(8);
    doc.setFont("helvetica", "italic");
    doc.setTextColor(...theme.muted);
    doc.text(
      `Generated on ${timestamp}`,
      margin,
      pageHeight - 10
    );
    doc.text(
      `Page ${i} of ${pageCount}`,
      pageWidth - margin,
      pageHeight - 10,
      { align: "right" }
    );
  }
  
  // Save the PDF
  doc.save(`${project.title.replace(/[^a-zA-Z0-9]/g, "_")}_Report.pdf`);
}
