import { useState } from "react";
import { Budget } from "@/types";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { DollarSign, Plus, X } from "lucide-react";

interface BudgetFormProps {
  budget?: Budget;
  onSave: (budget: Budget) => void;
  onCancel?: () => void;
}

export function BudgetForm({ budget, onSave, onCancel }: BudgetFormProps) {
  const [budgeted, setBudgeted] = useState(budget?.budgeted?.toString() || "");
  const [committed, setCommitted] = useState(budget?.committed?.toString() || "");
  const [actual, setActual] = useState(budget?.actual?.toString() || "");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      budgeted: parseFloat(budgeted) || 0,
      committed: parseFloat(committed) || 0,
      actual: parseFloat(actual) || 0,
    });
  };

  const formatCurrencyInput = (value: string): string => {
    // Remove non-numeric characters except decimal point
    return value.replace(/[^0-9.]/g, "");
  };

  return (
    <Card className="p-6">
      <div className="flex items-center gap-2 mb-4">
        <DollarSign className="h-5 w-5 text-primary" />
        <h3 className="text-lg font-semibold">
          {budget ? "Edit Budget" : "Add Budget"}
        </h3>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <Label htmlFor="budgeted">Budgeted Amount</Label>
          <div className="relative mt-1">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">$</span>
            <Input
              id="budgeted"
              type="text"
              inputMode="decimal"
              value={budgeted}
              onChange={(e) => setBudgeted(formatCurrencyInput(e.target.value))}
              placeholder="0.00"
              className="pl-7"
            />
          </div>
        </div>

        <div>
          <Label htmlFor="committed">Committed Amount</Label>
          <div className="relative mt-1">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">$</span>
            <Input
              id="committed"
              type="text"
              inputMode="decimal"
              value={committed}
              onChange={(e) => setCommitted(formatCurrencyInput(e.target.value))}
              placeholder="0.00"
              className="pl-7"
            />
          </div>
        </div>

        <div>
          <Label htmlFor="actual">Actual Amount</Label>
          <div className="relative mt-1">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">$</span>
            <Input
              id="actual"
              type="text"
              inputMode="decimal"
              value={actual}
              onChange={(e) => setActual(formatCurrencyInput(e.target.value))}
              placeholder="0.00"
              className="pl-7"
            />
          </div>
        </div>

        <div className="flex justify-end gap-2 pt-4">
          {onCancel && (
            <Button type="button" variant="outline" onClick={onCancel}>
              <X className="mr-2 h-4 w-4" />
              Cancel
            </Button>
          )}
          <Button type="submit">
            <Plus className="mr-2 h-4 w-4" />
            {budget ? "Update Budget" : "Save Budget"}
          </Button>
        </div>
      </form>
    </Card>
  );
}
