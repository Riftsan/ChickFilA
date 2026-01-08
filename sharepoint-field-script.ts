/* Hit 'ctrl + d' or 'cmd + d' to run the code */
/* Check output from browser console */

import { spfi, SPBrowser } from "@pnp/sp/presets/all";

const sp = spfi().using(SPBrowser({ baseUrl: (window as any)._spPageContextInfo.webAbsoluteUrl }));

const LIST_NAME = "Portafolio Management";

(async () => {
  console.log("Starting field creation for Portfolio Management list...");
  
  const list = sp.web.lists.getByTitle(LIST_NAME);

  // ========== TEXT FIELDS ==========
  const textFields = [
    { internalName: "ProjectTitle", displayName: "Request Name", description: "The name that will identify this request" },
    { internalName: "ProblemToSolve", displayName: "Problem To Solve", description: "The problem or opportunity this project addresses" },
    { internalName: "AdditionalInfo", displayName: "Additional Information", description: "Extra context or background information" },
    { internalName: "SprintStart", displayName: "Sprint Start", description: "The sprint or quarter when work begins (e.g., Q1-2025)" },
    { internalName: "CharterApprover", displayName: "Charter Approver", description: "Person who approves the charter" },
    { internalName: "StrategicFit", displayName: "Strategic Fit", description: "How this project aligns with strategy" },
    { internalName: "CustomerExpectedOutcome", displayName: "Customer Expected Outcome", description: "Expected outcome for customers" },
    { internalName: "CustomerHowWeKnow", displayName: "Customer How We Know", description: "How we measure customer outcome" },
    { internalName: "OperatorExpectedOutcome", displayName: "Operator Expected Outcome", description: "Expected outcome for operators" },
    { internalName: "OperatorHowWeKnow", displayName: "Operator How We Know", description: "How we measure operator outcome" },
    { internalName: "CFAExpectedOutcome", displayName: "CFA Expected Outcome", description: "Expected outcome for CFA" },
    { internalName: "CFAHowWeKnow", displayName: "CFA How We Know", description: "How we measure CFA outcome" },
  ];

  // ========== CHOICE FIELDS ==========
  const choiceFields = [
    {
      internalName: "ProjectStatus",
      displayName: "Status",
      description: "Traffic light status showing project health",
      choices: ["Not Assigned", "Green", "Yellow", "Red", "Archived", "Rejected"]
    },
    {
      internalName: "InnoPhase",
      displayName: "Inno Phase",
      description: "Innovation framework phase",
      choices: ["Anticipate", "Understand", "Imagine", "Prototype", "Validate", "Launch"]
    },
    {
      internalName: "FunctionalArea",
      displayName: "Functional Area",
      description: "The restaurant area this project impacts",
      choices: ["FOH", "BOH", "SDT", "Generalist", "Leadership"]
    },
    {
      internalName: "RestaurantArea",
      displayName: "Restaurant Area",
      description: "Specific restaurant area",
      choices: [
        // FOH
        "Inside Service", "Ordering Zone", "Pick Up Zone", "Dining Area", "Play Area", "Sales Channel",
        // BOH
        "Walk-In", "Assembly", "Chicken Prep", "Breakfast", "Produce Area", "Warewashing", "Auxiliary-Service", "Office & Admin", "Beverage Zone", "Dessert + Treat",
        // SDT
        "Drive-Thru Lane", "Exterior Signage", "Parking", "Site Layout",
        // Other
        "Other"
      ]
    },
    {
      internalName: "CommitmentLevel",
      displayName: "Commitment Level",
      description: "Priority level for the project",
      choices: ["To Be Considered", "High", "On Deck", "Backlog"]
    },
    {
      internalName: "ProjectOwnership",
      displayName: "Project Ownership",
      description: "Who leads the project",
      choices: ["Brand Led", "Design Led", "Design Led | Develop", "Stakeholder Led"]
    },
    {
      internalName: "ProjectGroup",
      displayName: "Project Group",
      description: "Project grouping",
      choices: ["Strategies", "Standards"]
    },
    {
      internalName: "ProjectCategory",
      displayName: "Category",
      description: "Project classification",
      choices: ["SOS", "Core", "Liaisons"]
    },
    {
      internalName: "BusinessOutcome",
      displayName: "Business Outcome",
      description: "Expected deliverable type",
      choices: ["POV", "Strategy", "Standard", "Detail", "Pre-Defined Solution", "Consultation"]
    },
    {
      internalName: "RequestedBy",
      displayName: "Requested By",
      description: "The role that initiated this request",
      choices: ["Design Consultant", "Project Leader", "Design Development Leadership", "Design Operations", "External Partner", "Other"]
    },
    {
      internalName: "Sponsor",
      displayName: "Sponsor",
      description: "Executive sponsor",
      choices: ["Design Leadership", "Develop Leadership"]
    },
    {
      internalName: "AssessmentValidation",
      displayName: "Assessment & Validation",
      description: "Whether formal assessment is required",
      choices: ["Yes", "No"]
    },
    {
      internalName: "LevelOfEffort",
      displayName: "Level of Effort",
      description: "Effort level required",
      choices: ["High", "Low"]
    },
    {
      internalName: "LevelOfRisk",
      displayName: "Level of Risk",
      description: "Risk level for this project",
      choices: ["High", "Medium", "Low"]
    },
    {
      internalName: "AssessmentStatus",
      displayName: "Assessment Status",
      description: "Current assessment status",
      choices: ["Pass", "Fail", "Pending"]
    },
  ];

  // ========== DATE FIELDS ==========
  const dateFields = [
    { internalName: "RequestDate", displayName: "Request Date", description: "Date when the project was requested" },
    { internalName: "ProjectedStartDate", displayName: "Projected Start Date", description: "Projected start date for work" },
    { internalName: "ProjectedEndDate", displayName: "Projected End Date", description: "Projected completion date" },
    { internalName: "ActualStartDate", displayName: "Actual Start Date", description: "Actual start date when work began" },
    { internalName: "ActualEndDate", displayName: "Actual End Date", description: "Actual completion date" },
    { internalName: "LastUpdated", displayName: "Last Updated", description: "Last modification date" },
  ];

  // ========== BOOLEAN FIELDS ==========
  const booleanFields = [
    { internalName: "RequiresBudget", displayName: "Requires Budget", description: "Whether this project requires budget allocation" },
    { internalName: "RequiresAttention", displayName: "Requires Attention", description: "Flag for leadership to request updates" },
  ];

  // ========== NUMBER/CURRENCY FIELDS ==========
  const currencyFields = [
    { internalName: "BudgetBudgeted", displayName: "Budget - Budgeted", description: "Budgeted amount" },
    { internalName: "BudgetCommitted", displayName: "Budget - Committed", description: "Committed amount" },
    { internalName: "BudgetActual", displayName: "Budget - Actual", description: "Actual spent amount" },
  ];

  // ========== PERSON/USER FIELDS ==========
  const personFields = [
    { internalName: "StaffLead", displayName: "Staff Lead", description: "Primary team member responsible for project" },
    { internalName: "DesignConsultant", displayName: "Design Consultant", description: "Design team member providing consultation" },
    { internalName: "ProjectTeamLeader", displayName: "Project Team Leader", description: "Team leader for the project" },
    { internalName: "RequesterPerson", displayName: "Requester Person", description: "Person who made the request" },
  ];

  // ========== MULTI-PERSON FIELDS (People Picker - Allow Multiple) ==========
  const multiPersonFields = [
    { internalName: "SupportingTeamMembers", displayName: "Supporting Team Members", description: "Additional team members supporting the project" },
  ];

  // ========== NOTE (Multi-line Text) FIELDS ==========
  const noteFields = [
    { internalName: "ChangeHistoryJSON", displayName: "Change History (JSON)", description: "JSON data for change history/audit trail" },
    { internalName: "MilestonesJSON", displayName: "Milestones (JSON)", description: "JSON data for project milestones" },
    { internalName: "AccomplishmentsJSON", displayName: "Accomplishments (JSON)", description: "JSON data for accomplishments" },
    { internalName: "ResourceNeedsJSON", displayName: "Resource Needs (JSON)", description: "JSON data for resource allocations" },
    { internalName: "MaterialsJSON", displayName: "Materials (JSON)", description: "JSON data for project materials" },
    { internalName: "CollaborationNotesJSON", displayName: "Collaboration Notes (JSON)", description: "JSON data for collaboration notes" },
    { internalName: "InvoicesJSON", displayName: "Invoices (JSON)", description: "JSON data for invoice entries" },
    { internalName: "DesignStakeholdersJSON", displayName: "Design Stakeholders (JSON)", description: "JSON data for design stakeholders" },
    { internalName: "EnterpriseStakeholdersJSON", displayName: "Enterprise Stakeholders (JSON)", description: "JSON data for enterprise stakeholders" },
  ];

  // =====================
  // CREATE TEXT FIELDS
  // =====================
  console.log("\n📝 Creating Text Fields...");
  for (const field of textFields) {
    try {
      await list.fields.addText(field.internalName, {
        Title: field.displayName,
        Description: field.description,
        MaxLength: 255,
      });
      console.log(`  ✅ Created: ${field.displayName}`);
    } catch (e: any) {
      if (e.message?.includes("already exists")) {
        console.log(`  ⏭️ Skipped (exists): ${field.displayName}`);
      } else {
        console.error(`  ❌ Error creating ${field.displayName}:`, e.message);
      }
    }
  }

  // =====================
  // CREATE CHOICE FIELDS
  // =====================
  console.log("\n🔽 Creating Choice Fields...");
  for (const field of choiceFields) {
    try {
      await list.fields.addChoice(field.internalName, {
        Title: field.displayName,
        Description: field.description,
        Choices: field.choices,
        EditFormat: 1, // Dropdown
      });
      console.log(`  ✅ Created: ${field.displayName}`);
    } catch (e: any) {
      if (e.message?.includes("already exists")) {
        console.log(`  ⏭️ Skipped (exists): ${field.displayName}`);
      } else {
        console.error(`  ❌ Error creating ${field.displayName}:`, e.message);
      }
    }
  }

  // =====================
  // CREATE DATE FIELDS
  // =====================
  console.log("\n📅 Creating Date Fields...");
  for (const field of dateFields) {
    try {
      await list.fields.addDateTime(field.internalName, {
        Title: field.displayName,
        Description: field.description,
        DisplayFormat: 1, // DateOnly
        FriendlyDisplayFormat: 0, // Disabled
      });
      console.log(`  ✅ Created: ${field.displayName}`);
    } catch (e: any) {
      if (e.message?.includes("already exists")) {
        console.log(`  ⏭️ Skipped (exists): ${field.displayName}`);
      } else {
        console.error(`  ❌ Error creating ${field.displayName}:`, e.message);
      }
    }
  }

  // =====================
  // CREATE BOOLEAN FIELDS
  // =====================
  console.log("\n✓ Creating Boolean Fields...");
  for (const field of booleanFields) {
    try {
      await list.fields.addBoolean(field.internalName, {
        Title: field.displayName,
        Description: field.description,
      });
      console.log(`  ✅ Created: ${field.displayName}`);
    } catch (e: any) {
      if (e.message?.includes("already exists")) {
        console.log(`  ⏭️ Skipped (exists): ${field.displayName}`);
      } else {
        console.error(`  ❌ Error creating ${field.displayName}:`, e.message);
      }
    }
  }

  // =====================
  // CREATE CURRENCY FIELDS
  // =====================
  console.log("\n💰 Creating Currency Fields...");
  for (const field of currencyFields) {
    try {
      await list.fields.addCurrency(field.internalName, {
        Title: field.displayName,
        Description: field.description,
        MinimumValue: 0,
        CurrencyLocaleId: 1033, // US Dollar
      });
      console.log(`  ✅ Created: ${field.displayName}`);
    } catch (e: any) {
      if (e.message?.includes("already exists")) {
        console.log(`  ⏭️ Skipped (exists): ${field.displayName}`);
      } else {
        console.error(`  ❌ Error creating ${field.displayName}:`, e.message);
      }
    }
  }

  // =====================
  // CREATE PERSON FIELDS
  // =====================
  console.log("\n👤 Creating Person Fields...");
  for (const field of personFields) {
    try {
      await list.fields.addUser(field.internalName, {
        Title: field.displayName,
        Description: field.description,
        SelectionMode: 0, // PeopleOnly
      });
      console.log(`  ✅ Created: ${field.displayName}`);
    } catch (e: any) {
      if (e.message?.includes("already exists")) {
        console.log(`  ⏭️ Skipped (exists): ${field.displayName}`);
      } else {
        console.error(`  ❌ Error creating ${field.displayName}:`, e.message);
      }
    }
  }

  // =====================
  // CREATE MULTI-PERSON FIELDS
  // =====================
  console.log("\n👥 Creating Multi-Person Fields...");
  for (const field of multiPersonFields) {
    try {
      await list.fields.addUser(field.internalName, {
        Title: field.displayName,
        Description: field.description,
        SelectionMode: 0, // PeopleOnly
        AllowMultipleValues: true,
      });
      console.log(`  ✅ Created: ${field.displayName}`);
    } catch (e: any) {
      if (e.message?.includes("already exists")) {
        console.log(`  ⏭️ Skipped (exists): ${field.displayName}`);
      } else {
        console.error(`  ❌ Error creating ${field.displayName}:`, e.message);
      }
    }
  }

  // =====================
  // CREATE NOTE (MULTI-LINE) FIELDS
  // =====================
  console.log("\n📄 Creating Note/Multi-line Fields (for JSON data)...");
  for (const field of noteFields) {
    try {
      await list.fields.addMultilineText(field.internalName, {
        Title: field.displayName,
        Description: field.description,
        NumberOfLines: 6,
        RichText: false,
        AllowHyperlink: false,
      });
      console.log(`  ✅ Created: ${field.displayName}`);
    } catch (e: any) {
      if (e.message?.includes("already exists")) {
        console.log(`  ⏭️ Skipped (exists): ${field.displayName}`);
      } else {
        console.error(`  ❌ Error creating ${field.displayName}:`, e.message);
      }
    }
  }

  console.log("\n✨ Field creation complete!");
  console.log("📋 Summary:");
  console.log(`   - Text fields: ${textFields.length}`);
  console.log(`   - Choice fields: ${choiceFields.length}`);
  console.log(`   - Date fields: ${dateFields.length}`);
  console.log(`   - Boolean fields: ${booleanFields.length}`);
  console.log(`   - Currency fields: ${currencyFields.length}`);
  console.log(`   - Person fields: ${personFields.length}`);
  console.log(`   - Multi-Person fields: ${multiPersonFields.length}`);
  console.log(`   - Note/JSON fields: ${noteFields.length}`);
  console.log(`   - TOTAL: ${textFields.length + choiceFields.length + dateFields.length + booleanFields.length + currencyFields.length + personFields.length + multiPersonFields.length + noteFields.length} fields`);

})().catch(console.log);
