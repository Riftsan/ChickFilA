import { Budget } from "@/types";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { DollarSign, TrendingUp, TrendingDown } from "lucide-react";
import { cn } from "@/lib/utils";

interface BudgetCardProps {
  budget: Budget;
}

function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).format(amount);
}

export function BudgetCard({ budget }: BudgetCardProps) {
  const committedPercent = budget.budgeted > 0 ? (budget.committed / budget.budgeted) * 100 : 0;
  const actualPercent = budget.budgeted > 0 ? (budget.actual / budget.budgeted) * 100 : 0;
  const remaining = budget.budgeted - budget.actual;
  const isOverBudget = budget.actual > budget.budgeted;

  return (
    <Card className="p-6">
      <div className="flex items-center gap-2 mb-4">
        <DollarSign className="h-5 w-5 text-primary" />
        <h3 className="text-lg font-semibold">Budget Tracking</h3>
      </div>
      
      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="text-center p-3 bg-muted/50 rounded-lg">
          <p className="text-sm text-muted-foreground">Budgeted</p>
          <p className="text-xl font-bold">{formatCurrency(budget.budgeted)}</p>
        </div>
        <div className="text-center p-3 bg-blue-50 dark:bg-blue-950/30 rounded-lg">
          <p className="text-sm text-muted-foreground">Committed</p>
          <p className="text-xl font-bold text-blue-600 dark:text-blue-400">
            {formatCurrency(budget.committed)}
          </p>
        </div>
        <div className="text-center p-3 bg-primary/5 rounded-lg">
          <p className="text-sm text-muted-foreground">Actual</p>
          <p className={cn(
            "text-xl font-bold",
            isOverBudget ? "text-destructive" : "text-primary"
          )}>
            {formatCurrency(budget.actual)}
          </p>
        </div>
      </div>

      <div className="space-y-4">
        <div>
          <div className="flex justify-between text-sm mb-1">
            <span className="text-muted-foreground">Committed vs Budget</span>
            <span className="font-medium">{committedPercent.toFixed(0)}%</span>
          </div>
          <Progress value={Math.min(committedPercent, 100)} className="h-2" />
        </div>
        
        <div>
          <div className="flex justify-between text-sm mb-1">
            <span className="text-muted-foreground">Actual vs Budget</span>
            <span className={cn(
              "font-medium",
              isOverBudget ? "text-destructive" : ""
            )}>
              {actualPercent.toFixed(0)}%
            </span>
          </div>
          <Progress 
            value={Math.min(actualPercent, 100)} 
            className={cn("h-2", isOverBudget && "[&>div]:bg-destructive")}
          />
        </div>
      </div>

      <div className={cn(
        "mt-4 p-3 rounded-lg flex items-center gap-2",
        isOverBudget ? "bg-destructive/10" : "bg-success/10"
      )}>
        {isOverBudget ? (
          <>
            <TrendingUp className="h-4 w-4 text-destructive" />
            <span className="text-sm text-destructive font-medium">
              Over budget by {formatCurrency(Math.abs(remaining))}
            </span>
          </>
        ) : (
          <>
            <TrendingDown className="h-4 w-4 text-success" />
            <span className="text-sm text-success font-medium">
              {formatCurrency(remaining)} remaining
            </span>
          </>
        )}
      </div>
    </Card>
  );
}