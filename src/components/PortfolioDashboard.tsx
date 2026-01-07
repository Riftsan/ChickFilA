import { useMemo } from "react";
import { Project, FunctionalArea, TrafficLightStatus } from "@/types";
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
  Target,
  Inbox,
  CalendarPlus,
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
    const statusCounts: Record<TrafficLightStatus, number> = {
      "Not Assigned": 0,
      "Green": 0,
      "Yellow": 0,
      "Red": 0,
      "Archived": 0,
      "Rejected": 0,
    };

    let totalBudgeted = 0;
    let totalCommitted = 0;
    let totalActual = 0;
    let totalMilestones = 0;
    let completedMilestones = 0;

    filteredProjects.forEach(project => {
      const safeStatus = (project.status && project.status in statusCounts)
        ? project.status
        : "Not Assigned";
      statusCounts[safeStatus as TrafficLightStatus]++;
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
      "To Be Considered": filteredProjects.filter(p => p.commitmentLevel === "To Be Considered").length,
      High: filteredProjects.filter(p => p.commitmentLevel === "High").length,
      "On Deck": filteredProjects.filter(p => p.commitmentLevel === "On Deck").length,
      Backlog: filteredProjects.filter(p => p.commitmentLevel === "Backlog").length,
    };

    // New requests in last 7 days and last 30 days
    const now = new Date();
    const sevenDaysAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
    const thirtyDaysAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
    
    const newRequestsThisWeek = filteredProjects.filter(p => {
      const requestDate = p.requestDate ? new Date(p.requestDate) : null;
      return requestDate && requestDate >= sevenDaysAgo;
    }).length;
    
    const newRequestsThisMonth = filteredProjects.filter(p => {
      const requestDate = p.requestDate ? new Date(p.requestDate) : null;
      return requestDate && requestDate >= thirtyDaysAgo;
    }).length;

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
      newRequestsThisWeek,
      newRequestsThisMonth,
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

  const statusConfig: Record<TrafficLightStatus, { icon: React.ElementType; color: string; bgColor: string }> = {
    "Not Assigned": { icon: Clock, color: "text-gray-500", bgColor: "bg-gray-100" },
    "Green": { icon: CheckCircle2, color: "text-green-600", bgColor: "bg-green-100" },
    "Yellow": { icon: AlertTriangle, color: "text-yellow-600", bgColor: "bg-yellow-100" },
    "Red": { icon: Clock, color: "text-red-600", bgColor: "bg-red-100" },
    "Archived": { icon: Clock, color: "text-gray-600", bgColor: "bg-gray-100" },
    "Rejected": { icon: AlertTriangle, color: "text-orange-600", bgColor: "bg-orange-100" },
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* KPI Cards Row - Responsive */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
        <Card className="p-3 sm:p-4 border-2 hover:shadow-medium transition-shadow">
          <div className="flex items-center gap-2 sm:gap-3">
            <div className="p-1.5 sm:p-2 rounded-lg bg-primary/10">
              <BarChart3 className="h-4 w-4 sm:h-5 sm:w-5 text-primary" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Total</p>
              <p className="text-xl sm:text-2xl font-bold">{stats.projectCount}</p>
            </div>
          </div>
        </Card>

        <Card className="p-3 sm:p-4 border-2 hover:shadow-medium transition-shadow bg-blue-50">
          <div className="flex items-center gap-2 sm:gap-3">
            <div className="p-1.5 sm:p-2 rounded-lg bg-blue-100">
              <Inbox className="h-4 w-4 sm:h-5 sm:w-5 text-blue-600" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">To Consider</p>
              <p className="text-xl sm:text-2xl font-bold text-blue-700">{stats.commitmentLevelCounts["To Be Considered"]}</p>
            </div>
          </div>
        </Card>

        <Card className="p-3 sm:p-4 border-2 hover:shadow-medium transition-shadow">
          <div className="flex items-center gap-2 sm:gap-3">
            <div className="p-1.5 sm:p-2 rounded-lg bg-purple-100">
              <CalendarPlus className="h-4 w-4 sm:h-5 sm:w-5 text-purple-600" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">New This Week</p>
              <p className="text-xl sm:text-2xl font-bold text-purple-700">{stats.newRequestsThisWeek}</p>
            </div>
          </div>
        </Card>

        <Card className="p-3 sm:p-4 border-2 hover:shadow-medium transition-shadow">
          <div className="flex items-center gap-2 sm:gap-3">
            <div className="p-1.5 sm:p-2 rounded-lg bg-green-100">
              <TrendingUp className="h-4 w-4 sm:h-5 sm:w-5 text-green-600" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Green</p>
              <p className="text-xl sm:text-2xl font-bold">{stats.statusCounts["Green"]}</p>
            </div>
          </div>
        </Card>

        <Card className="p-3 sm:p-4 border-2 hover:shadow-medium transition-shadow">
          <div className="flex items-center gap-2 sm:gap-3">
            <div className="p-1.5 sm:p-2 rounded-lg bg-yellow-100">
              <AlertTriangle className="h-4 w-4 sm:h-5 sm:w-5 text-yellow-600" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Yellow</p>
              <p className="text-xl sm:text-2xl font-bold">{stats.statusCounts["Yellow"]}</p>
            </div>
          </div>
        </Card>

        <Card className="p-3 sm:p-4 border-2 hover:shadow-medium transition-shadow">
          <div className="flex items-center gap-2 sm:gap-3">
            <div className="p-1.5 sm:p-2 rounded-lg bg-red-100">
              <Clock className="h-4 w-4 sm:h-5 sm:w-5 text-red-600" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Red</p>
              <p className="text-xl sm:text-2xl font-bold">{stats.statusCounts["Red"]}</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Budget & Status Row - Stack on mobile */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
        {/* Budget Summary */}
        <Card className="p-4 sm:p-6 border-2">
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
                className="h-2 bg-yellow-100 [&>div]:bg-yellow-500" 
              />
            </div>
            
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-muted-foreground">Actual Spent</span>
                <span className="font-semibold">{formatCurrency(stats.totalActual)}</span>
              </div>
              <Progress 
                value={stats.totalBudgeted > 0 ? (stats.totalActual / stats.totalBudgeted) * 100 : 0} 
                className="h-2 bg-green-100 [&>div]:bg-green-500" 
              />
            </div>
          </div>
        </Card>

        {/* Project Status Distribution */}
        <Card className="p-4 sm:p-6 border-2">
          <div className="flex items-center gap-2 mb-4">
            <BarChart3 className="h-5 w-5 text-primary" />
            <h3 className="text-lg font-semibold">Status Distribution</h3>
          </div>
          
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 sm:gap-3">
            {(Object.entries(stats.statusCounts) as [TrafficLightStatus, number][]).map(([status, count]) => {
              const config = statusConfig[status] || statusConfig["Not Assigned"];
              const Icon = config.icon;
              return (
                <div key={status} className={cn("flex flex-col items-center gap-1 sm:gap-2 p-2 sm:p-4 rounded-lg", config.bgColor)}>
                  <Icon className={cn("h-5 w-5 sm:h-6 sm:w-6", config.color)} />
                  <span className="text-lg sm:text-2xl font-bold">{count}</span>
                  <span className="text-xs sm:text-sm font-medium text-center">{status}</span>
                </div>
              );
            })}
          </div>
        </Card>
      </div>

      {/* Commitment & Functional Area Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
        {/* Commitment Level */}
        <Card className="p-4 sm:p-6 border-2">
          <h3 className="text-lg font-semibold mb-4">Commitment Level</h3>
          <div className="grid grid-cols-2 sm:flex gap-2 sm:gap-3 sm:flex-wrap">
            <div className="text-center p-3 sm:p-4 rounded-lg bg-blue-100 border-2 border-blue-200 sm:flex-1 sm:min-w-[80px]">
              <p className="text-xl sm:text-2xl font-bold text-blue-700">{stats.commitmentLevelCounts["To Be Considered"]}</p>
              <p className="text-xs text-muted-foreground mt-1">To Consider</p>
            </div>
            <div className="text-center p-3 sm:p-4 rounded-lg bg-green-100 border-2 border-green-200 sm:flex-1 sm:min-w-[80px]">
              <p className="text-xl sm:text-2xl font-bold text-green-700">{stats.commitmentLevelCounts.High}</p>
              <p className="text-xs text-muted-foreground mt-1">High</p>
            </div>
            <div className="text-center p-3 sm:p-4 rounded-lg bg-yellow-100 border-2 border-yellow-200 sm:flex-1 sm:min-w-[80px]">
              <p className="text-xl sm:text-2xl font-bold text-yellow-700">{stats.commitmentLevelCounts["On Deck"]}</p>
              <p className="text-xs text-muted-foreground mt-1">On Deck</p>
            </div>
            <div className="text-center p-3 sm:p-4 rounded-lg bg-muted border-2 sm:flex-1 sm:min-w-[80px]">
              <p className="text-xl sm:text-2xl font-bold">{stats.commitmentLevelCounts.Backlog}</p>
              <p className="text-xs text-muted-foreground mt-1">Backlog</p>
            </div>
          </div>
        </Card>

        {/* Functional Area Distribution */}
        <Card className="p-4 sm:p-6 border-2">
          <h3 className="text-lg font-semibold mb-4">By Functional Area</h3>
          <div className="flex flex-wrap gap-2">
            {(Object.entries(stats.functionalAreaCounts) as [FunctionalArea, number][]).map(([area, count]) => (
              <div 
                key={area} 
                className={cn(
                  "flex items-center gap-2 px-2 sm:px-3 py-1.5 sm:py-2 rounded-lg border-2 text-sm",
                  selectedAreas.includes(area) ? "border-primary bg-primary/10" : "border-muted"
                )}
              >
                <span className="font-medium">{area}</span>
                <Badge variant={selectedAreas.includes(area) ? "default" : "secondary"} className="text-xs">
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
