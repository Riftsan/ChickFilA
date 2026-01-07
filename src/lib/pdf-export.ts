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

  const addLabelValue = (label: string, value: string, xOffset = margin) => {
    doc.setFont("helvetica", "bold");
    doc.setFontSize(9);
    doc.setTextColor(...theme.muted);
    doc.text(`${label}:`, xOffset, yPos);
    doc.setFont("helvetica", "normal");
    doc.text(value, xOffset + doc.getTextWidth(`${label}: `), yPos);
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
  
  // Status badge
  doc.setFontSize(10);
  doc.setFont("helvetica", "normal");
  yPos = 50;
  doc.text(`Status: ${project.status}`, margin, yPos);
  if (project.innoPhase) {
    doc.text(`Phase: ${project.innoPhase}`, pageWidth / 2, yPos);
  }
  yPos += 8;
  
  addDivider();
  
  // ===== OVERVIEW SECTION =====
  addSectionHeader("Project Overview");
  
  // Basic info
  doc.setFontSize(9);
  doc.setFont("helvetica", "normal");
  doc.setTextColor(...theme.muted);
  
  if (project.functionalArea) {
    addLabelValue("Functional Area", project.functionalArea);
    yPos += 5;
  }
  if (project.projectOwnership) {
    addLabelValue("Ownership", project.projectOwnership);
    yPos += 5;
  }
  if (project.category) {
    addLabelValue("Category", project.category);
    yPos += 5;
  }
  if (project.commitmentLevel) {
    addLabelValue("Commitment Level", project.commitmentLevel);
    yPos += 5;
  }
  if (project.businessOutcome) {
    addLabelValue("Business Outcome", project.businessOutcome);
    yPos += 5;
  }
  if (project.levelOfEffort) {
    addLabelValue("Level of Effort", project.levelOfEffort);
    yPos += 5;
  }
  if (project.requestedBy) {
    addLabelValue("Requested By", project.requestedBy);
    yPos += 5;
  }
  
  yPos += 4;
  
  // Dates
  if (project.startDate || project.endDate) {
    checkPageBreak(15);
    doc.setFont("helvetica", "bold");
    doc.text("Project Dates:", margin, yPos);
    yPos += 5;
    doc.setFont("helvetica", "normal");
    if (project.startDate) {
      doc.text(`Start: ${format(new Date(project.startDate), "PPP")}`, margin + 5, yPos);
    }
    if (project.endDate) {
      doc.text(`End: ${format(new Date(project.endDate), "PPP")}`, pageWidth / 2, yPos);
    }
    yPos += 8;
  }
  
  // ===== PROJECT LEADERSHIP =====
  if (project.staffLead || project.designConsultant || project.projectTeamLeader || project.charterApprover) {
    checkPageBreak(30);
    addSectionHeader("Project Leadership");
    doc.setFontSize(9);
    doc.setTextColor(...theme.muted);
    
    if (project.staffLead) {
      addLabelValue("Staff Lead", project.staffLead.name);
      yPos += 5;
    }
    if (project.designConsultant) {
      addLabelValue("Design Consultant", project.designConsultant.name);
      yPos += 5;
    }
    if (project.projectTeamLeader) {
      addLabelValue("Project Team Leader", project.projectTeamLeader.name);
      yPos += 5;
    }
    if (project.charterApprover) {
      addLabelValue("Charter Approver", project.charterApprover);
      yPos += 5;
    }
    yPos += 4;
  }
  
  // ===== STAKEHOLDERS =====
  const hasStakeholders = (project.designStakeholders && project.designStakeholders.length > 0) || 
                          (project.enterpriseStakeholders && project.enterpriseStakeholders.length > 0);
  
  if (hasStakeholders) {
    checkPageBreak(40);
    addSectionHeader("Stakeholders");
    
    if (project.designStakeholders && project.designStakeholders.length > 0) {
      doc.setFont("helvetica", "bold");
      doc.setFontSize(10);
      doc.text("Design Stakeholders:", margin, yPos);
      yPos += 5;
      
      const designStakeholderData = project.designStakeholders.map(s => [
        s.person.name,
        s.person.email || "—",
        s.levelOfEffort || "—"
      ]);
      
      autoTable(doc, {
        startY: yPos,
        head: [["Name", "Email", "Level of Effort"]],
        body: designStakeholderData,
        margin: { left: margin, right: margin },
        theme: "grid",
        styles: { fontSize: 8, cellPadding: 2, lineColor: theme.border, lineWidth: 0.2 },
        headStyles: { fillColor: theme.primary, textColor: 255, fontStyle: "bold" },
        alternateRowStyles: { fillColor: theme.zebra },
      });
      yPos = (doc as any).lastAutoTable.finalY + 8;
    }
    
    if (project.enterpriseStakeholders && project.enterpriseStakeholders.length > 0) {
      checkPageBreak(30);
      doc.setFont("helvetica", "bold");
      doc.setFontSize(10);
      doc.text("Enterprise Stakeholders:", margin, yPos);
      yPos += 5;
      
      const enterpriseStakeholderData = project.enterpriseStakeholders.map(s => [
        s.person.name,
        s.person.email || "—",
        s.levelOfEffort || "—"
      ]);
      
      autoTable(doc, {
        startY: yPos,
        head: [["Name", "Email", "Level of Effort"]],
        body: enterpriseStakeholderData,
        margin: { left: margin, right: margin },
        theme: "grid",
        styles: { fontSize: 8, cellPadding: 2, lineColor: theme.border, lineWidth: 0.2 },
        headStyles: { fillColor: theme.primary, textColor: 255, fontStyle: "bold" },
        alternateRowStyles: { fillColor: theme.zebra },
      });
      yPos = (doc as any).lastAutoTable.finalY + 8;
    }
  }
  
  // ===== PROBLEM TO SOLVE =====
  if (project.problemToSolve) {
    checkPageBreak(30);
    addSectionHeader("Problem to Solve");
    doc.setFontSize(10);
    doc.setFont("helvetica", "normal");
    doc.setTextColor(...theme.muted);
    const problemLines = doc.splitTextToSize(project.problemToSolve, contentWidth);
    doc.text(problemLines, margin, yPos);
    yPos += problemLines.length * 5 + 8;
  }
  
  // ===== STRATEGIC FIT =====
  if (project.strategicFit) {
    checkPageBreak(30);
    addSectionHeader("Strategic Fit");
    doc.setFontSize(10);
    doc.setFont("helvetica", "normal");
    doc.setTextColor(...theme.muted);
    const fitLines = doc.splitTextToSize(project.strategicFit, contentWidth);
    doc.text(fitLines, margin, yPos);
    yPos += fitLines.length * 5 + 8;
  }
  
  // ===== ADDITIONAL INFO =====
  if (project.additionalInfo) {
    checkPageBreak(30);
    addSectionHeader("Additional Information");
    doc.setFontSize(10);
    doc.setFont("helvetica", "normal");
    doc.setTextColor(...theme.muted);
    const infoLines = doc.splitTextToSize(project.additionalInfo, contentWidth);
    doc.text(infoLines, margin, yPos);
    yPos += infoLines.length * 5 + 8;
  }
  
  // ===== EXPECTED OUTCOMES =====
  const hasOutcomes = project.customerOutcome || project.operatorOutcome || project.cfaOutcome;
  
  if (hasOutcomes) {
    checkPageBreak(40);
    addSectionHeader("Expected Outcomes");
    
    const outcomeData: string[][] = [];
    
    if (project.customerOutcome) {
      outcomeData.push([
        "Customer",
        project.customerOutcome.expectedOutcome || "—",
        project.customerOutcome.howWeKnow || "—"
      ]);
    }
    if (project.operatorOutcome) {
      outcomeData.push([
        "Operator",
        project.operatorOutcome.expectedOutcome || "—",
        project.operatorOutcome.howWeKnow || "—"
      ]);
    }
    if (project.cfaOutcome) {
      outcomeData.push([
        "CFA, Inc.",
        project.cfaOutcome.expectedOutcome || "—",
        project.cfaOutcome.howWeKnow || "—"
      ]);
    }
    
    autoTable(doc, {
      startY: yPos,
      head: [["For", "Expected Outcome", "How We Know It's Working"]],
      body: outcomeData,
      margin: { left: margin, right: margin },
      theme: "grid",
      styles: { fontSize: 8, cellPadding: 3, overflow: 'linebreak', lineColor: theme.border, lineWidth: 0.2 },
      headStyles: { fillColor: theme.primary, textColor: 255, fontStyle: "bold" },
      alternateRowStyles: { fillColor: theme.zebra },
      columnStyles: { 0: { cellWidth: 25 }, 1: { cellWidth: 'auto' }, 2: { cellWidth: 50 } },
    });
    yPos = (doc as any).lastAutoTable.finalY + 10;
  }
  
  // ===== MILESTONES =====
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
      styles: { fontSize: 8, cellPadding: 2, overflow: 'linebreak', lineColor: theme.border, lineWidth: 0.2 },
      headStyles: { fillColor: theme.primary, textColor: 255, fontStyle: "bold" },
      alternateRowStyles: { fillColor: theme.zebra },
      columnStyles: { 0: { cellWidth: 40 }, 1: { cellWidth: 28, halign: 'center' }, 2: { cellWidth: 25, halign: 'center' }, 3: { cellWidth: 'auto' } },
    });
    yPos = (doc as any).lastAutoTable.finalY + 10;
  }
  
  // ===== BUDGET =====
  if (project.budget) {
    checkPageBreak(40);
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
      styles: { fontSize: 9, cellPadding: 3, halign: 'center', lineColor: theme.border, lineWidth: 0.2 },
      headStyles: { fillColor: theme.primary, textColor: 255, fontStyle: "bold" },
    });
    yPos = (doc as any).lastAutoTable.finalY + 8;
    
    // Invoices
    if (project.budget.invoices && project.budget.invoices.length > 0) {
      doc.setFont("helvetica", "bold");
      doc.setFontSize(10);
      doc.text("Invoices:", margin, yPos);
      yPos += 5;
      
      const invoiceData = project.budget.invoices.map(inv => [
        inv.invoiceNumber,
        inv.description,
        formatCurrency(inv.amount),
        format(new Date(inv.date), "MM/dd/yyyy")
      ]);
      
      autoTable(doc, {
        startY: yPos,
        head: [["Invoice #", "Description", "Amount", "Date"]],
        body: invoiceData,
        margin: { left: margin, right: margin },
        theme: "grid",
        styles: { fontSize: 8, cellPadding: 2, lineColor: theme.border, lineWidth: 0.2 },
        headStyles: { fillColor: theme.primary, textColor: 255, fontStyle: "bold" },
        alternateRowStyles: { fillColor: theme.zebra },
      });
      yPos = (doc as any).lastAutoTable.finalY + 10;
    }
  }
  
  // ===== RESOURCE ALLOCATION =====
  if (project.resourceNeeds && project.resourceNeeds.length > 0) {
    checkPageBreak(40);
    addSectionHeader("Resource Allocation");
    
    const resourceTableData = project.resourceNeeds.map(resource => [
      resource.person.name,
      resource.role,
      `${resource.allocation}%`,
      resource.availability === 'green' ? 'Available' : resource.availability === 'yellow' ? 'Limited' : 'Unavailable'
    ]);
    
    autoTable(doc, {
      startY: yPos,
      head: [["Team Member", "Role", "Allocation", "Availability"]],
      body: resourceTableData,
      margin: { left: margin, right: margin },
      theme: "grid",
      styles: { fontSize: 8, cellPadding: 2, overflow: 'linebreak', lineColor: theme.border, lineWidth: 0.2 },
      headStyles: { fillColor: theme.primary, textColor: 255, fontStyle: "bold" },
      alternateRowStyles: { fillColor: theme.zebra },
      columnStyles: { 0: { cellWidth: 50 }, 1: { cellWidth: 40, halign: 'center' }, 2: { cellWidth: 30, halign: 'center' }, 3: { cellWidth: 'auto', halign: 'center' } },
    });
    yPos = (doc as any).lastAutoTable.finalY + 10;
  }
  
  // ===== PROJECT MATERIALS =====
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
      styles: { fontSize: 8, cellPadding: 2, overflow: 'linebreak', lineColor: theme.border, lineWidth: 0.2 },
      headStyles: { fillColor: theme.primary, textColor: 255, fontStyle: "bold" },
      alternateRowStyles: { fillColor: theme.zebra },
      columnStyles: { 0: { cellWidth: 'auto' }, 1: { cellWidth: 30, halign: 'center' }, 2: { cellWidth: 35 }, 3: { cellWidth: 28, halign: 'center' } },
    });
    yPos = (doc as any).lastAutoTable.finalY + 10;
  }
  
  // ===== ACCOMPLISHMENTS =====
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
      styles: { fontSize: 8, cellPadding: 2, overflow: 'linebreak', lineColor: theme.border, lineWidth: 0.2 },
      headStyles: { fillColor: theme.primary, textColor: 255, fontStyle: "bold" },
      alternateRowStyles: { fillColor: theme.zebra },
      columnStyles: { 0: { cellWidth: 28, halign: 'center' }, 1: { cellWidth: 'auto' }, 2: { cellWidth: 30 } },
    });
    yPos = (doc as any).lastAutoTable.finalY + 10;
  }
  
  // ===== COLLABORATION NOTES =====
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
      styles: { fontSize: 8, cellPadding: 2, overflow: 'linebreak', lineColor: theme.border, lineWidth: 0.2 },
      headStyles: { fillColor: theme.primary, textColor: 255, fontStyle: "bold" },
      alternateRowStyles: { fillColor: theme.zebra },
      columnStyles: { 0: { cellWidth: 28, halign: 'center' }, 1: { cellWidth: 35 }, 2: { cellWidth: 'auto' } },
    });
    yPos = (doc as any).lastAutoTable.finalY + 10;
  }
  
  // ===== CHANGE HISTORY =====
  if (project.changeHistory && project.changeHistory.length > 0) {
    checkPageBreak(40);
    addSectionHeader("Change History");
    
    const sortedChanges = [...project.changeHistory].sort(
      (a, b) => new Date(b.changedAt).getTime() - new Date(a.changedAt).getTime()
    );
    
    const historyTableData = sortedChanges.map(change => [
      format(new Date(change.changedAt), "MM/dd/yyyy HH:mm"),
      change.changedBy.name,
      change.fieldName || (["status_change", "rejection", "archive"].includes(change.changeType) ? "Status" : "Field"),
      change.previousValue || "—",
      change.newValue || "—",
      change.reason || "—"
    ]);
    
    autoTable(doc, {
      startY: yPos,
      head: [["Date", "Changed By", "Field", "Previous", "New", "Reason"]],
      body: historyTableData,
      margin: { left: margin, right: margin },
      theme: "grid",
      styles: { fontSize: 7, cellPadding: 2, overflow: 'linebreak', lineColor: theme.border, lineWidth: 0.2 },
      headStyles: { fillColor: theme.primary, textColor: 255, fontStyle: "bold" },
      alternateRowStyles: { fillColor: theme.zebra },
      columnStyles: { 
        0: { cellWidth: 28 }, 
        1: { cellWidth: 25 }, 
        2: { cellWidth: 22 }, 
        3: { cellWidth: 25 }, 
        4: { cellWidth: 25 }, 
        5: { cellWidth: 'auto' } 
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
    doc.text(`Generated on ${timestamp}`, margin, pageHeight - 10);
    doc.text(`Page ${i} of ${pageCount}`, pageWidth - margin, pageHeight - 10, { align: "right" });
  }
  
  // Save the PDF
  doc.save(`${project.title.replace(/[^a-zA-Z0-9]/g, "_")}_Report.pdf`);
}
