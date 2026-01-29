import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Users, Bell, CreditCard, TrendingUp, UserPlus, FileText, CheckCircle2 } from 'lucide-react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip as ChartTooltip,
  ResponsiveContainer,
  AreaChart,
  Area
} from 'recharts';

const data = [
  { name: 'Jan', students: 400, parents: 380 },
  { name: 'Feb', students: 420, parents: 400 },
  { name: 'Mar', students: 450, parents: 420 },
  { name: 'Apr', students: 480, parents: 450 },
  { name: 'May', students: 500, parents: 470 },
  { name: 'Jun', students: 520, parents: 490 },
];

const feeData = [
  { name: 'Mon', amount: 4000 },
  { name: 'Tue', amount: 3000 },
  { name: 'Wed', amount: 5000 },
  { name: 'Thu', amount: 2780 },
  { name: 'Fri', amount: 1890 },
];

const AdminOverview = () => {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-display font-bold text-foreground">Admin Command Center</h1>
        <p className="text-muted-foreground">Manage school operations and monitor performance.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="border-border/50 shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Total Students</CardTitle>
            <Users size={18} className="text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">524</div>
            <div className="flex items-center gap-1 mt-1 text-emerald-600">
              <TrendingUp size={12} />
              <span className="text-[10px] font-bold">+12% from last term</span>
            </div>
          </CardContent>
        </Card>

        <Card className="border-border/50 shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Total Parents</CardTitle>
            <UserPlus size={18} className="text-accent" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">492</div>
            <div className="flex items-center gap-1 mt-1 text-emerald-600">
              <TrendingUp size={12} />
              <span className="text-[10px] font-bold">+5% from last term</span>
            </div>
          </CardContent>
        </Card>

        <Card className="border-border/50 shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Active Notices</CardTitle>
            <Bell size={18} className="text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">8</div>
            <p className="text-[10px] font-medium text-muted-foreground mt-1">3 published this week</p>
          </CardContent>
        </Card>

        <Card className="border-border/50 shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Fees Collected</CardTitle>
            <CreditCard size={18} className="text-accent" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">$42.5k</div>
            <div className="flex items-center gap-1 mt-1 text-emerald-600">
              <CheckCircle2 size={12} />
              <span className="text-[10px] font-bold">85% of target</span>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card className="border-border/50 shadow-sm">
          <CardHeader>
            <CardTitle className="text-lg font-display font-bold">Enrollment Growth</CardTitle>
            <CardDescription>Student vs Parent accounts registered over 6 months</CardDescription>
          </CardHeader>
          <CardContent className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12 }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12 }} />
                <ChartTooltip
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                  cursor={{ fill: '#f8fafc' }}
                />
                <Bar dataKey="students" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} barSize={30} />
                <Bar dataKey="parents" fill="hsl(var(--accent))" radius={[4, 4, 0, 0]} barSize={30} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="border-border/50 shadow-sm">
          <CardHeader>
            <CardTitle className="text-lg font-display font-bold">Recent Fee Collections</CardTitle>
            <CardDescription>Daily revenue trends for the current week</CardDescription>
          </CardHeader>
          <CardContent className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={feeData}>
                <defs>
                  <linearGradient id="colorAmount" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(var(--accent))" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="hsl(var(--accent))" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12 }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12 }} />
                <ChartTooltip
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                />
                <Area
                  type="monotone"
                  dataKey="amount"
                  stroke="hsl(var(--accent))"
                  strokeWidth={3}
                  fillOpacity={1}
                  fill="url(#colorAmount)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <Card className="border-border/50 shadow-sm">
        <CardHeader>
          <CardTitle className="text-lg font-display font-bold">Quick Actions</CardTitle>
        </CardHeader>
        <CardContent className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <button className="flex items-center gap-4 p-4 rounded-xl border border-border bg-white hover:border-primary/50 hover:bg-primary/5 transition-all text-left group">
            <div className="w-10 h-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-colors">
              <FileText size={20} />
            </div>
            <div>
              <p className="text-sm font-bold">Create Notice</p>
              <p className="text-xs text-muted-foreground">Post a school update</p>
            </div>
          </button>
          <button className="flex items-center gap-4 p-4 rounded-xl border border-border bg-white hover:border-accent/50 hover:bg-accent/5 transition-all text-left group">
            <div className="w-10 h-10 rounded-lg bg-accent/10 text-accent flex items-center justify-center group-hover:bg-accent group-hover:text-white transition-colors">
              <CreditCard size={20} />
            </div>
            <div>
              <p className="text-sm font-bold">Fee Invoice</p>
              <p className="text-xs text-muted-foreground">Generate new invoices</p>
            </div>
          </button>
          <button className="flex items-center gap-4 p-4 rounded-xl border border-border bg-white hover:border-emerald-500/50 hover:bg-emerald-50 transition-all text-left group">
            <div className="w-10 h-10 rounded-lg bg-emerald-100 text-emerald-600 flex items-center justify-center group-hover:bg-emerald-600 group-hover:text-white transition-colors">
              <Users size={20} />
            </div>
            <div>
              <p className="text-sm font-bold">Verify Student</p>
              <p className="text-xs text-muted-foreground">Approve registration</p>
            </div>
          </button>
        </CardContent>
      </Card>
    </div>
  );
};

export default AdminOverview;
