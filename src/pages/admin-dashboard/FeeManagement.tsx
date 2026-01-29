import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { CreditCard, Plus, Search, Filter, Download, DollarSign, TrendingUp, AlertTriangle } from 'lucide-react';
import { feeStructure as initialFees } from '@/lib/mock-data/school';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from '@/components/ui/badge';
import { Label } from '@/components/ui/label';

const FeeManagement = () => {
  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-display font-bold">Fee Management</h1>
          <p className="text-muted-foreground">Monitor collections and update fee structures for future terms.</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" className="font-bold">
            <Download className="mr-2" size={18} />
            Export Report
          </Button>
          <Button className="font-bold shadow-lg shadow-primary/20">
            <Plus className="mr-2" size={18} />
            Update Structure
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="border-border/50 shadow-sm">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-bold uppercase tracking-wider text-muted-foreground">Collection Progress</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between mb-2">
              <span className="text-2xl font-bold">$42,500</span>
              <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-1 rounded">85%</span>
            </div>
            <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
              <div className="bg-emerald-500 h-full w-[85%]" />
            </div>
            <p className="text-[10px] text-muted-foreground mt-3">Target: $50,000 for Term 1</p>
          </CardContent>
        </Card>

        <Card className="border-border/50 shadow-sm">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-bold uppercase tracking-wider text-muted-foreground">Outstanding Fees</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between mb-2">
              <span className="text-2xl font-bold text-destructive">$7,500</span>
              <span className="text-xs font-bold text-destructive bg-destructive/5 px-2 py-1 rounded">15%</span>
            </div>
            <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
              <div className="bg-destructive h-full w-[15%]" />
            </div>
            <p className="text-[10px] text-muted-foreground mt-3">42 students with pending balances</p>
          </CardContent>
        </Card>

        <Card className="border-border/50 shadow-sm bg-primary/5 border-primary/20">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-bold uppercase tracking-wider text-primary">Current Term Rates</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div className="flex justify-between text-xs">
                <span>Tuition:</span>
                <span className="font-bold">${initialFees.tuition}</span>
              </div>
              <div className="flex justify-between text-xs">
                <span>Transport:</span>
                <span className="font-bold">${initialFees.transport}</span>
              </div>
              <div className="flex justify-between text-xs">
                <span>Development:</span>
                <span className="font-bold">${initialFees.development}</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="border-border/50 shadow-sm overflow-hidden">
        <div className="p-4 border-b border-border bg-slate-50/50 flex flex-col sm:flex-row justify-between gap-4">
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-3 top-2.5 text-muted-foreground" size={18} />
            <Input placeholder="Search students by name or ID..." className="pl-10 bg-white" />
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" className="h-9 gap-2">
              <Filter size={14} />
              Filter
            </Button>
            <Button variant="outline" size="sm" className="h-9 gap-2">
              <TrendingUp size={14} />
              Sort
            </Button>
          </div>
        </div>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow className="bg-slate-50/50 hover:bg-slate-50/50">
                <TableHead>Student Name</TableHead>
                <TableHead>Grade</TableHead>
                <TableHead>Total Fees</TableHead>
                <TableHead>Amount Paid</TableHead>
                <TableHead>Balance</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {[
                { name: 'Alice Williams', grade: 'Grade 4', total: 700, paid: 700, balance: 0, status: 'Paid' },
                { name: 'Bob Johnson', grade: 'Grade 2', total: 700, paid: 400, balance: 300, status: 'Partial' },
                { name: 'Charlie Brown', grade: 'Grade 5', total: 700, paid: 0, balance: 700, status: 'Unpaid' },
                { name: 'Daisy Miller', grade: 'Grade 1', total: 700, paid: 700, balance: 0, status: 'Paid' },
                { name: 'Ethan Hunt', grade: 'Grade 7', total: 700, paid: 600, balance: 100, status: 'Partial' },
              ].map((row, i) => (
                <TableRow key={i}>
                  <TableCell className="font-bold">{row.name}</TableCell>
                  <TableCell className="text-sm">{row.grade}</TableCell>
                  <TableCell className="text-sm font-medium">${row.total}</TableCell>
                  <TableCell className="text-sm font-medium">${row.paid}</TableCell>
                  <TableCell className={`text-sm font-bold ${row.balance > 0 ? 'text-destructive' : 'text-emerald-600'}`}>
                    ${row.balance}
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline" className={cn(
                      "text-[10px] font-bold uppercase tracking-wider",
                      row.status === 'Paid' && "bg-emerald-50 text-emerald-600 border-emerald-200",
                      row.status === 'Partial' && "bg-amber-50 text-amber-600 border-amber-200",
                      row.status === 'Unpaid' && "bg-destructive/5 text-destructive border-destructive/20",
                    )}>
                      {row.status}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <div className="bg-amber-50 border border-amber-200 p-6 rounded-2xl flex items-start gap-4">
        <AlertTriangle className="text-amber-600 shrink-0" size={24} />
        <div>
          <h4 className="font-bold text-amber-800">Fee Collection Notice</h4>
          <p className="text-sm text-amber-700 leading-relaxed mt-1">
            There are 12 students who have not made any payments for the current term. Automatic reminders will be sent out tomorrow at 9:00 AM.
          </p>
          <Button variant="link" className="px-0 h-auto text-sm font-bold text-amber-900 mt-2">
            Review Reminder Settings →
          </Button>
        </div>
      </div>
    </div>
  );
};

export default FeeManagement;
