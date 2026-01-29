import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { CreditCard, CheckCircle2, AlertCircle, ArrowRight, Download } from 'lucide-react';
import { feeStructure } from '@/lib/mock-data/school';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from '@/components/ui/badge';

const Fees = () => {
  const transactionHistory = [
    { id: 'TXN-001', date: '2023-09-15', amount: 700, status: 'Completed', term: 'Term 3 2023' },
    { id: 'TXN-002', date: '2023-05-10', amount: 650, status: 'Completed', term: 'Term 2 2023' },
    { id: 'TXN-003', date: '2023-01-20', amount: 650, status: 'Completed', term: 'Term 1 2023' },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-display font-bold">Fees Dashboard</h1>
        <p className="text-muted-foreground">Manage your school fees and payment history.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="md:col-span-2 border-border/50 shadow-sm">
          <CardHeader>
            <CardTitle className="text-xl font-display font-bold">Current Term Fee Structure</CardTitle>
            <CardDescription>Term 1, 2024</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-3">
              <div className="flex justify-between items-center py-2 border-b border-dashed">
                <span className="text-sm text-muted-foreground">Tuition Fees</span>
                <span className="text-sm font-bold">${feeStructure.tuition}</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-dashed">
                <span className="text-sm text-muted-foreground">Development Levy</span>
                <span className="text-sm font-bold">${feeStructure.development}</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-dashed">
                <span className="text-sm text-muted-foreground">Transport (Optional)</span>
                <span className="text-sm font-bold">${feeStructure.transport}</span>
              </div>
              <div className="flex justify-between items-center py-4">
                <span className="text-base font-bold">Total Amount Due</span>
                <span className="text-2xl font-bold text-primary">${feeStructure.total}</span>
              </div>
            </div>

            <div className="bg-primary/5 p-4 rounded-xl border border-primary/20 flex gap-4">
              <AlertCircle className="text-primary shrink-0" size={20} />
              <p className="text-xs text-primary leading-relaxed">
                <strong>Important:</strong> All fees must be paid before the second week of the term to avoid late payment penalties.
              </p>
            </div>

            <Button className="w-full h-12 text-base font-bold shadow-lg shadow-primary/20 hover:scale-[1.01] transition-transform" asChild>
              <a href={`tel:*151*050629*${feeStructure.total}%23`}>
                <span className="flex items-center justify-center">
                  <CreditCard className="mr-2" size={18} />
                  {`Dial *151*050629*${feeStructure.total}# to Pay`}
                  <ArrowRight className="ml-2" size={18} />
                </span>
              </a>
            </Button>
          </CardContent>
        </Card>

        <div className="space-y-6">
          <Card className="border-emerald-100 bg-emerald-50/30">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-bold text-emerald-700">Payment Status</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center">
                  <CheckCircle2 size={24} />
                </div>
                <div>
                  <p className="text-xs font-bold text-emerald-800">Term 3 2023 Paid</p>
                  <p className="text-[10px] text-emerald-600 font-medium">Fully Settled</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-border/50 shadow-sm">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-bold">Download Invoice</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-xs text-muted-foreground mb-4">Get your current term's detailed invoice in PDF format.</p>
              <Button variant="outline" className="w-full text-xs font-bold gap-2">
                <Download size={14} />
                Download PDF
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>

      <Card className="border-border/50 shadow-sm">
        <CardHeader>
          <CardTitle className="text-lg font-display font-bold">Transaction History</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Transaction ID</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Term</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {transactionHistory.map((txn) => (
                <TableRow key={txn.id}>
                  <TableCell className="font-mono text-xs">{txn.id}</TableCell>
                  <TableCell className="text-sm">{txn.date}</TableCell>
                  <TableCell className="text-sm">{txn.term}</TableCell>
                  <TableCell className="text-sm font-bold">${txn.amount}</TableCell>
                  <TableCell>
                    <Badge variant="outline" className="bg-emerald-50 text-emerald-600 border-emerald-200">
                      {txn.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground">
                      <Download size={16} />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
};

export default Fees;
