import { Project, InnoPhase } from "@/types";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ProjectStatusBadge } from "@/components/ProjectStatusBadge";
import { cn } from "@/lib/utils";

interface ProjectCharterOverviewProps {
  project: Project;
}

const INNO_PHASES: InnoPhase[] = ["Anticipate", "Understand", "Imagine", "Prototype", "Validate", "Launch"];

export function ProjectCharterOverview({ project }: ProjectCharterOverviewProps) {
  return (
    <div className="space-y-6">
      {/* Header with Phase Progress */}
      <Card className="p-0 overflow-hidden">
        <div className="bg-primary text-primary-foreground p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs uppercase tracking-wide opacity-80">Project Charter</p>
              <h2 className="text-xl font-bold mt-1">{project.title}</h2>
            </div>
            <div className="text-right">
              <p className="text-xs uppercase tracking-wide opacity-80">Design</p>
              <p className="text-sm font-medium">Restaurant Development</p>
            </div>
          </div>
        </div>
        
        {/* Status & Phase Progress Bar */}
        <div className="p-4 bg-muted/30">
          <div className="flex items-center justify-between gap-6">
            <div className="flex items-center gap-3">
              <span className="text-sm text-muted-foreground">Status:</span>
              <ProjectStatusBadge status={project.status} />
            </div>
            <div className="flex items-center gap-3">
              <span className="text-sm text-muted-foreground">Phase:</span>
              <div className="flex gap-1">
                {INNO_PHASES.map((phase) => (
                  <div
                    key={phase}
                    className={cn(
                      "px-3 py-1 text-xs font-medium rounded transition-colors",
                      project.innoPhase === phase
                        ? "bg-primary text-primary-foreground"
                        : "bg-muted text-muted-foreground"
                    )}
                  >
                    {phase.toUpperCase()}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Card>

      {/* Project Leadership Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="p-4">
          <h3 className="text-xs font-semibold uppercase text-muted-foreground mb-2">Project Lead</h3>
          {project.staffLead ? (
            <div className="flex items-center gap-2">
              <Avatar className="h-8 w-8">
                <AvatarImage src={project.staffLead.avatar} alt={project.staffLead.name} />
                <AvatarFallback>{project.staffLead.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
              </Avatar>
              <span className="font-medium">{project.staffLead.name}</span>
            </div>
          ) : (
            <span className="text-muted-foreground">Unassigned</span>
          )}
        </Card>
        
        <Card className="p-4">
          <h3 className="text-xs font-semibold uppercase text-muted-foreground mb-2">Project Team Leader</h3>
          {project.projectTeamLeader ? (
            <div className="flex items-center gap-2">
              <Avatar className="h-8 w-8">
                <AvatarImage src={project.projectTeamLeader.avatar} alt={project.projectTeamLeader.name} />
                <AvatarFallback>{project.projectTeamLeader.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
              </Avatar>
              <span className="font-medium">{project.projectTeamLeader.name}</span>
            </div>
          ) : (
            <span className="text-muted-foreground">Unassigned</span>
          )}
        </Card>
        
        <Card className="p-4">
          <h3 className="text-xs font-semibold uppercase text-muted-foreground mb-2">Charter Approver</h3>
          <span className="font-medium">{project.charterApprover || "Not specified"}</span>
        </Card>
      </div>

      {/* Stakeholders Section */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-4">Stakeholders</h3>
        
        <div className="flex items-center gap-4 mb-4">
          <span className="text-sm text-muted-foreground">Level of Effort:</span>
          <div className="flex gap-2">
            <Badge className="bg-red-500 text-white">HIGH</Badge>
            <Badge className="bg-yellow-500 text-black">MED</Badge>
            <Badge className="bg-green-500 text-white">LOW</Badge>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h4 className="text-sm font-semibold mb-3">Design Stakeholders</h4>
            <div className="space-y-2">
              {project.designStakeholders && project.designStakeholders.length > 0 ? (
                project.designStakeholders.map((sh, idx) => (
                  <div key={idx} className="flex items-center gap-2">
                    <div className={cn(
                      "w-3 h-3 rounded-full",
                      sh.levelOfEffort === "High" ? "bg-red-500" :
                      sh.levelOfEffort === "Med" ? "bg-yellow-500" : "bg-green-500"
                    )} />
                    <span className="text-sm">{sh.person.name}</span>
                  </div>
                ))
              ) : (
                <span className="text-sm text-muted-foreground">No stakeholders assigned</span>
              )}
            </div>
          </div>
          
          <div>
            <h4 className="text-sm font-semibold mb-3">Enterprise Stakeholders</h4>
            <div className="space-y-2">
              {project.enterpriseStakeholders && project.enterpriseStakeholders.length > 0 ? (
                project.enterpriseStakeholders.map((sh, idx) => (
                  <div key={idx} className="flex items-center gap-2">
                    <div className={cn(
                      "w-3 h-3 rounded-full",
                      sh.levelOfEffort === "High" ? "bg-red-500" :
                      sh.levelOfEffort === "Med" ? "bg-yellow-500" : "bg-green-500"
                    )} />
                    <span className="text-sm">{sh.person.name}</span>
                  </div>
                ))
              ) : (
                <span className="text-sm text-muted-foreground">No stakeholders assigned</span>
              )}
            </div>
          </div>
        </div>
      </Card>

      {/* Problem to Solve Section */}
      <Card className="p-6">
        <div className="flex items-start gap-4">
          <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-sm flex-shrink-0">
            1
          </div>
          <div className="flex-1">
            <h3 className="text-lg font-semibold mb-2">Problem to Solve</h3>
            {project.strategicFit && (
              <p className="text-sm text-muted-foreground mb-3">
                <span className="font-medium">Strategic Fit:</span> {project.strategicFit}
              </p>
            )}
            <p className="text-sm leading-relaxed">{project.problemToSolve || "No problem statement defined"}</p>
          </div>
        </div>
      </Card>

      {/* Outcomes Section - 3 Columns */}
      <Card className="p-6">
        <div className="flex items-start gap-4 mb-6">
          <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-sm flex-shrink-0">
            2
          </div>
          <h3 className="text-lg font-semibold">Expected Outcomes</h3>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Customer */}
          <div className="border rounded-lg p-4">
            <h4 className="font-semibold text-primary mb-1">Customer</h4>
            <p className="text-xs text-muted-foreground mb-4">Desirability / Does it meet a need?</p>
            
            <div className="space-y-4">
              <div>
                <h5 className="text-xs font-semibold uppercase text-muted-foreground mb-1">What is the expected outcome?</h5>
                <p className="text-sm">{project.customerOutcome?.expectedOutcome || "Not defined"}</p>
              </div>
              <div>
                <h5 className="text-xs font-semibold uppercase text-muted-foreground mb-1">How do we know if it is working?</h5>
                <p className="text-sm">{project.customerOutcome?.howWeKnow || "Not defined"}</p>
              </div>
            </div>
          </div>
          
          {/* Operator */}
          <div className="border rounded-lg p-4">
            <h4 className="font-semibold text-primary mb-1">Operator</h4>
            <p className="text-xs text-muted-foreground mb-4">Feasibility / Can we execute it?</p>
            
            <div className="space-y-4">
              <div>
                <h5 className="text-xs font-semibold uppercase text-muted-foreground mb-1">What is the expected outcome?</h5>
                <p className="text-sm">{project.operatorOutcome?.expectedOutcome || "Not defined"}</p>
              </div>
              <div>
                <h5 className="text-xs font-semibold uppercase text-muted-foreground mb-1">How do we know if it is working?</h5>
                <p className="text-sm">{project.operatorOutcome?.howWeKnow || "Not defined"}</p>
              </div>
            </div>
          </div>
          
          {/* CFA, Inc. */}
          <div className="border rounded-lg p-4">
            <h4 className="font-semibold text-primary mb-1">CFA, Inc.</h4>
            <p className="text-xs text-muted-foreground mb-4">Viability / Is it worth it?</p>
            
            <div className="space-y-4">
              <div>
                <h5 className="text-xs font-semibold uppercase text-muted-foreground mb-1">What is the expected outcome?</h5>
                <p className="text-sm">{project.cfaOutcome?.expectedOutcome || "Not defined"}</p>
              </div>
              <div>
                <h5 className="text-xs font-semibold uppercase text-muted-foreground mb-1">How do we know if it is working?</h5>
                <p className="text-sm">{project.cfaOutcome?.howWeKnow || "Not defined"}</p>
              </div>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}
