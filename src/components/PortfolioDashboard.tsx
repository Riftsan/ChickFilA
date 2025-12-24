import { useMemo } from "react";
import { Project, FunctionalArea, ProjectStatus } from "@/types";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import {
  BarChart3,
  TrendingUp,
  DollarSign,
  CheckCircle2,
  Clock,
  AlertTriangle,
  XCircle,
  Pause,
  Target,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface PortfolioDashboardProps {
  projects: Project[];
  selectedAreas: FunctionalArea[];
}

export function PortfolioDashboard({ projects, selectedAreas }: PortfolioDashboardProps) {
  const filteredProjects = useMemo(() => {
    if (selectedAreas.length === 0) return projects;
    return projects.filter(p => p.functionalArea && selectedAreas.includes(p.functionalArea));
  }, [projects, selectedAreas]);

  const stats = useMemo(() => {
    const statusCounts: Record<ProjectStatus, number> = {
      "Not Started": 0,
      "In Progress": 0,
      "On Hold": 0,
      "Completed": 0,
      "Cancelled": 0,
    };

    let totalBudgeted = 0;
    let totalCommitted = 0;
    let totalActual = 0;
    let totalMilestones = 0;
    let completedMilestones = 0;

    filteredProjects.forEach(project => {
      statusCounts[project.status]++;
      if (project.budget) {
        totalBudgeted += project.budget.budgeted;
        totalCommitted += project.budget.committed;
        totalActual += project.budget.actual;
      }
      if (project.milestones) {
        totalMilestones += project.milestones.length;
        completedMilestones += project.milestones.filter(m => m.status === "Completed").length;
      }
    });

    const commitmentLevelCounts = {
      High: filteredProjects.filter(p => p.commitmentLevel === "High").length,
      "On Deck": filteredProjects.filter(p => p.commitmentLevel === "On Deck").length,
      Backlog: filteredProjects.filter(p => p.commitmentLevel === "Backlog").length,
    };

    const functionalAreaCounts = {
      FOH: projects.filter(p => p.functionalArea === "FOH").length,
      BOH: projects.filter(p => p.functionalArea === "BOH").length,
      SDT: projects.filter(p => p.functionalArea === "SDT").length,
      Leadership: projects.filter(p => p.functionalArea === "Leadership").length,
      Generalist: projects.filter(p => p.functionalArea === "Generalist").length,
    };

    return {
      statusCounts,
      totalBudgeted,
      totalCommitted,
      totalActual,
      totalMilestones,
      completedMilestones,
      milestoneCompletionRate: totalMilestones > 0 ? (completedMilestones / totalMilestones) * 100 : 0,
      commitmentLevelCounts,
      functionalAreaCounts,
      projectCount: filteredProjects.length,
    };
  }, [filteredProjects, projects]);

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value);
  };

  const statusConfig: Record<ProjectStatus, { icon: React.ElementType; color: string; bgColor: string }> = {
    "Not Started": { icon: Clock, color: "text-muted-foreground", bgColor: "bg-muted" },
    "In Progress": { icon: TrendingUp, color: "text-primary", bgColor: "bg-primary/10" },
    "On Hold": { icon: Pause, color: "text-warning", bgColor: "bg-warning/10" },
    "Completed": { icon: CheckCircle2, color: "text-success", bgColor: "bg-success/10" },
    "Cancelled": { icon: XCircle, color: "text-destructive", bgColor: "bg-destructive/10" },
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* KPI Cards Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="p-4 border-2 hover:shadow-medium transition-shadow">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-primary/10">
              <BarChart3 className="h-5 w-5 text-primary" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Total Projects</p>
              <p className="text-2xl font-bold">{stats.projectCount}</p>
            </div>
          </div>
        </Card>

        <Card className="p-4 border-2 hover:shadow-medium transition-shadow">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-success/10">
              <TrendingUp className="h-5 w-5 text-success" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">In Progress</p>
              <p className="text-2xl font-bold">{stats.statusCounts["In Progress"]}</p>
            </div>
          </div>
        </Card>

        <Card className="p-4 border-2 hover:shadow-medium transition-shadow">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-warning/10">
              <AlertTriangle className="h-5 w-5 text-warning" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">On Hold</p>
              <p className="text-2xl font-bold">{stats.statusCounts["On Hold"]}</p>
            </div>
          </div>
        </Card>

        <Card className="p-4 border-2 hover:shadow-medium transition-shadow">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-primary/10">
              <Target className="h-5 w-5 text-primary" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Milestones</p>
              <p className="text-2xl font-bold">{stats.completedMilestones}/{stats.totalMilestones}</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Budget & Status Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Budget Summary */}
        <Card className="p-6 border-2">
          <div className="flex items-center gap-2 mb-4">
            <DollarSign className="h-5 w-5 text-primary" />
            <h3 className="text-lg font-semibold">Budget Summary</h3>
          </div>
          
          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-muted-foreground">Budgeted</span>
                <span className="font-semibold">{formatCurrency(stats.totalBudgeted)}</span>
              </div>
              <Progress value={100} className="h-2" />
            </div>
            
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-muted-foreground">Committed</span>
                <span className="font-semibold">{formatCurrency(stats.totalCommitted)}</span>
              </div>
              <Progress 
                value={stats.totalBudgeted > 0 ? (stats.totalCommitted / stats.totalBudgeted) * 100 : 0} 
                className="h-2 bg-warning/20 [&>div]:bg-warning" 
              />
            </div>
            
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-muted-foreground">Actual Spent</span>
                <span className="font-semibold">{formatCurrency(stats.totalActual)}</span>
              </div>
              <Progress 
                value={stats.totalBudgeted > 0 ? (stats.totalActual / stats.totalBudgeted) * 100 : 0} 
                className="h-2 bg-success/20 [&>div]:bg-success" 
              />
            </div>
          </div>
        </Card>

        {/* Project Status Distribution */}
        <Card className="p-6 border-2">
          <div className="flex items-center gap-2 mb-4">
            <BarChart3 className="h-5 w-5 text-primary" />
            <h3 className="text-lg font-semibold">Status Distribution</h3>
          </div>
          
          <div className="grid grid-cols-2 gap-3">
            {(Object.entries(stats.statusCounts) as [ProjectStatus, number][]).map(([status, count]) => {
              const config = statusConfig[status];
              const Icon = config.icon;
              return (
                <div key={status} className={cn("flex items-center gap-2 p-2 rounded-lg", config.bgColor)}>
                  <Icon className={cn("h-4 w-4", config.color)} />
                  <span className="text-sm flex-1">{status}</span>
                  <Badge variant="secondary" className="font-bold">{count}</Badge>
                </div>
              );
            })}
          </div>
        </Card>
      </div>

      {/* Commitment & Functional Area Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Commitment Level */}
        <Card className="p-6 border-2">
          <h3 className="text-lg font-semibold mb-4">Commitment Level</h3>
          <div className="flex gap-4">
            <div className="flex-1 text-center p-4 rounded-lg bg-success/10 border-2 border-success/20">
              <p className="text-3xl font-bold text-success">{stats.commitmentLevelCounts.High}</p>
              <p className="text-sm text-muted-foreground mt-1">High</p>
            </div>
            <div className="flex-1 text-center p-4 rounded-lg bg-warning/10 border-2 border-warning/20">
              <p className="text-3xl font-bold text-warning">{stats.commitmentLevelCounts["On Deck"]}</p>
              <p className="text-sm text-muted-foreground mt-1">On Deck</p>
            </div>
            <div className="flex-1 text-center p-4 rounded-lg bg-muted border-2">
              <p className="text-3xl font-bold">{stats.commitmentLevelCounts.Backlog}</p>
              <p className="text-sm text-muted-foreground mt-1">Backlog</p>
            </div>
          </div>
        </Card>

        {/* Functional Area Distribution */}
        <Card className="p-6 border-2">
          <h3 className="text-lg font-semibold mb-4">By Functional Area</h3>
          <div className="flex flex-wrap gap-2">
            {(Object.entries(stats.functionalAreaCounts) as [FunctionalArea, number][]).map(([area, count]) => (
              <div 
                key={area} 
                className={cn(
                  "flex items-center gap-2 px-3 py-2 rounded-lg border-2",
                  selectedAreas.includes(area) ? "border-primary bg-primary/10" : "border-muted"
                )}
              >
                <span className="font-medium">{area}</span>
                <Badge variant={selectedAreas.includes(area) ? "default" : "secondary"}>
                  {count}
                </Badge>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
