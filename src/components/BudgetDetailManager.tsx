import { useState } from "react";
import { format } from "date-fns";
import { Budget, InvoiceEntry, Person } from "@/types";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Progress } from "@/components/ui/progress";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { DollarSign, Plus, TrendingUp, TrendingDown, Trash2, Receipt } from "lucide-react";
import { cn } from "@/lib/utils";
import { getCurrentUser } from "@/lib/auth";

interface BudgetDetailManagerProps {
  budget: Budget;
  editable?: boolean;
  onUpdate?: (budget: Budget) => void;
}

function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).format(amount);
}

export function BudgetDetailManager({ budget, editable = false, onUpdate }: BudgetDetailManagerProps) {
  const [isAddingCommitted, setIsAddingCommitted] = useState(false);
  const [isAddingActual, setIsAddingActual] = useState(false);
  const [newAmount, setNewAmount] = useState("");
  const [newDescription, setNewDescription] = useState("");
  const [newInvoiceNumber, setNewInvoiceNumber] = useState("");

  const currentUser = getCurrentUser();
  const currentPerson: Person = {
    id: currentUser.email,
    name: currentUser.email.split("@")[0].replace(".", " ").replace(/\b\w/g, l => l.toUpperCase()),
    email: currentUser.email
  };

  const committedPercent = budget.budgeted > 0 ? (budget.committed / budget.budgeted) * 100 : 0;
  const actualPercent = budget.budgeted > 0 ? (budget.actual / budget.budgeted) * 100 : 0;
  const remaining = budget.budgeted - budget.actual;
  const isOverBudget = budget.actual > budget.budgeted;

  const handleAddCommitted = () => {
    const amount = parseFloat(newAmount);
    if (isNaN(amount) || amount <= 0) return;

    const newEntry: InvoiceEntry = {
      id: `invoice-${Date.now()}`,
      invoiceNumber: newInvoiceNumber || `COMMIT-${Date.now()}`,
      amount,
      description: newDescription || "Committed amount",
      project: "committed",
      date: new Date(),
      addedBy: currentPerson
    };

    const updatedBudget: Budget = {
      ...budget,
      committed: budget.committed + amount,
      invoices: [...(budget.invoices || []), newEntry]
    };

    onUpdate?.(updatedBudget);
    resetForm();
    setIsAddingCommitted(false);
  };

  const handleAddActual = () => {
    const amount = parseFloat(newAmount);
    if (isNaN(amount) || amount <= 0) return;

    const newEntry: InvoiceEntry = {
      id: `invoice-${Date.now()}`,
      invoiceNumber: newInvoiceNumber || `INV-${Date.now()}`,
      amount,
      description: newDescription || "Actual spend",
      project: "actual",
      date: new Date(),
      addedBy: currentPerson
    };

    const updatedBudget: Budget = {
      ...budget,
      actual: budget.actual + amount,
      invoices: [...(budget.invoices || []), newEntry]
    };

    onUpdate?.(updatedBudget);
    resetForm();
    setIsAddingActual(false);
  };

  const handleDeleteInvoice = (invoiceId: string) => {
    const invoice = budget.invoices?.find(i => i.id === invoiceId);
    if (!invoice) return;

    const updatedBudget: Budget = {
      ...budget,
      committed: invoice.project === "committed" ? budget.committed - invoice.amount : budget.committed,
      actual: invoice.project === "actual" ? budget.actual - invoice.amount : budget.actual,
      invoices: budget.invoices?.filter(i => i.id !== invoiceId) || []
    };

    onUpdate?.(updatedBudget);
  };

  const resetForm = () => {
    setNewAmount("");
    setNewDescription("");
    setNewInvoiceNumber("");
  };

  const committedInvoices = budget.invoices?.filter(i => i.project === "committed") || [];
  const actualInvoices = budget.invoices?.filter(i => i.project === "actual") || [];

  return (
    <div className="space-y-6">
      {/* Summary Card */}
      <Card className="p-6">
        <div className="flex items-center gap-2 mb-4">
          <DollarSign className="h-5 w-5 text-primary" />
          <h3 className="text-lg font-semibold">Budget Summary</h3>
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

      {/* Action Buttons */}
      {editable && (
        <div className="flex gap-3">
          <Dialog open={isAddingCommitted} onOpenChange={setIsAddingCommitted}>
            <DialogTrigger asChild>
              <Button variant="outline" className="flex-1">
                <Plus className="h-4 w-4 mr-2" />
                Add Committed Amount
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Add Committed Amount</DialogTitle>
              </DialogHeader>
              <div className="space-y-4 pt-4">
                <div>
                  <Label htmlFor="committed-amount">Amount ($)</Label>
                  <Input
                    id="committed-amount"
                    type="number"
                    placeholder="0.00"
                    value={newAmount}
                    onChange={(e) => setNewAmount(e.target.value)}
                  />
                </div>
                <div>
                  <Label htmlFor="committed-ref">Reference/PO Number (optional)</Label>
                  <Input
                    id="committed-ref"
                    placeholder="e.g., PO-12345"
                    value={newInvoiceNumber}
                    onChange={(e) => setNewInvoiceNumber(e.target.value)}
                  />
                </div>
                <div>
                  <Label htmlFor="committed-desc">Description (optional)</Label>
                  <Textarea
                    id="committed-desc"
                    placeholder="What is this commitment for?"
                    value={newDescription}
                    onChange={(e) => setNewDescription(e.target.value)}
                  />
                </div>
                <div className="flex gap-2 justify-end">
                  <Button variant="ghost" onClick={() => { resetForm(); setIsAddingCommitted(false); }}>
                    Cancel
                  </Button>
                  <Button onClick={handleAddCommitted} disabled={!newAmount || parseFloat(newAmount) <= 0}>
                    Add Committed
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>

          <Dialog open={isAddingActual} onOpenChange={setIsAddingActual}>
            <DialogTrigger asChild>
              <Button variant="outline" className="flex-1">
                <Receipt className="h-4 w-4 mr-2" />
                Add Actual Spend
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Add Actual Spend</DialogTitle>
              </DialogHeader>
              <div className="space-y-4 pt-4">
                <div>
                  <Label htmlFor="actual-amount">Amount ($)</Label>
                  <Input
                    id="actual-amount"
                    type="number"
                    placeholder="0.00"
                    value={newAmount}
                    onChange={(e) => setNewAmount(e.target.value)}
                  />
                </div>
                <div>
                  <Label htmlFor="actual-invoice">Invoice Number (optional)</Label>
                  <Input
                    id="actual-invoice"
                    placeholder="e.g., INV-12345"
                    value={newInvoiceNumber}
                    onChange={(e) => setNewInvoiceNumber(e.target.value)}
                  />
                </div>
                <div>
                  <Label htmlFor="actual-desc">Description (optional)</Label>
                  <Textarea
                    id="actual-desc"
                    placeholder="What was this spend for?"
                    value={newDescription}
                    onChange={(e) => setNewDescription(e.target.value)}
                  />
                </div>
                <div className="flex gap-2 justify-end">
                  <Button variant="ghost" onClick={() => { resetForm(); setIsAddingActual(false); }}>
                    Cancel
                  </Button>
                  <Button onClick={handleAddActual} disabled={!newAmount || parseFloat(newAmount) <= 0}>
                    Add Actual
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      )}

      {/* Invoice History */}
      {(committedInvoices.length > 0 || actualInvoices.length > 0) && (
        <Card className="p-6">
          <h4 className="font-semibold mb-4">Transaction History</h4>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Date</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Reference</TableHead>
                <TableHead>Description</TableHead>
                <TableHead className="text-right">Amount</TableHead>
                <TableHead>Added By</TableHead>
                {editable && <TableHead className="w-12"></TableHead>}
              </TableRow>
            </TableHeader>
            <TableBody>
              {[...committedInvoices, ...actualInvoices]
                .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
                .map((invoice) => (
                  <TableRow key={invoice.id}>
                    <TableCell>{format(new Date(invoice.date), "MMM d, yyyy")}</TableCell>
                    <TableCell>
                      <span className={cn(
                        "px-2 py-1 rounded text-xs font-medium",
                        invoice.project === "committed" 
                          ? "bg-blue-100 text-blue-700" 
                          : "bg-green-100 text-green-700"
                      )}>
                        {invoice.project === "committed" ? "Committed" : "Actual"}
                      </span>
                    </TableCell>
                    <TableCell className="font-mono text-sm">{invoice.invoiceNumber}</TableCell>
                    <TableCell className="max-w-[200px] truncate">{invoice.description}</TableCell>
                    <TableCell className="text-right font-medium">{formatCurrency(invoice.amount)}</TableCell>
                    <TableCell className="text-sm text-muted-foreground">{invoice.addedBy.name}</TableCell>
                    {editable && (
                      <TableCell>
                        <Button 
                          size="icon" 
                          variant="ghost" 
                          className="h-7 w-7 text-destructive hover:text-destructive"
                          onClick={() => handleDeleteInvoice(invoice.id)}
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </Button>
                      </TableCell>
                    )}
                  </TableRow>
                ))}
            </TableBody>
          </Table>
        </Card>
      )}
    </div>
  );
}
