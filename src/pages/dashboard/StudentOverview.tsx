import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Bell, CreditCard, BookOpen, GraduationCap, TrendingUp, Calendar } from 'lucide-react';
import { notices, feeStructure } from '@/lib/mock-data/school';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';

const StudentOverview = () => {
  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-display font-bold">Welcome back, John!</h1>
          <p className="text-muted-foreground">Here's what's happening at Evaright Junior Academy today.</p>
        </div>
        <div className="flex items-center gap-2 px-4 py-2 bg-white border border-border rounded-xl shadow-sm">
          <Calendar size={18} className="text-primary" />
          <span className="text-sm font-medium">{new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="border-border/50 shadow-sm hover:shadow-md transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Pending Fees</CardTitle>
            <CreditCard size={18} className="text-accent" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${feeStructure.total}</div>
            <p className="text-xs text-muted-foreground mt-1">Due by end of Term 1</p>
            <Button variant="link" className="px-0 h-auto text-xs font-bold text-accent mt-4" asChild>
              <Link to="/dashboard/fees">Pay Now →</Link>
            </Button>
          </CardContent>
        </Card>

        <Card className="border-border/50 shadow-sm hover:shadow-md transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Active Notices</CardTitle>
            <Bell size={18} className="text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{notices.length}</div>
            <p className="text-xs text-muted-foreground mt-1">Check for new updates</p>
            <Button variant="link" className="px-0 h-auto text-xs font-bold text-primary mt-4" asChild>
              <Link to="/dashboard/notices">View All →</Link>
            </Button>
          </CardContent>
        </Card>

        <Card className="border-border/50 shadow-sm hover:shadow-md transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Attendance</CardTitle>
            <TrendingUp size={18} className="text-emerald-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">98.5%</div>
            <p className="text-xs text-muted-foreground mt-1">Above school average</p>
            <div className="w-full bg-slate-100 h-1.5 rounded-full mt-5">
              <div className="bg-emerald-500 h-full rounded-full w-[98.5%]" />
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card className="border-border/50 shadow-sm">
          <CardHeader>
            <CardTitle className="text-lg font-display font-bold">Latest Notices</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {notices.slice(0, 3).map((notice) => (
              <div key={notice.id} className="flex gap-4 group">
                <div className="w-10 h-10 shrink-0 bg-primary/5 text-primary rounded-xl flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-colors">
                  <Bell size={18} />
                </div>
                <div className="space-y-1">
                  <p className="text-sm font-bold group-hover:text-primary transition-colors">{notice.title}</p>
                  <p className="text-xs text-muted-foreground leading-relaxed">{notice.description}</p>
                  <p className="text-[10px] text-primary/60 font-medium uppercase tracking-wider">{notice.date}</p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="border-border/50 shadow-sm overflow-hidden">
          <CardHeader className="pb-0">
            <CardTitle className="text-lg font-display font-bold">School Overview</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <div className="p-6 space-y-4">
              <div className="aspect-video rounded-xl bg-slate-100 overflow-hidden relative">
                <img
                  src="https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=600&auto=format&fit=crop"
                  alt="School activity"
                  className="w-full h-full object-cover opacity-80"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/40 to-transparent flex items-end p-4">
                  <p className="text-white font-bold text-sm">Welcome back to the new term!</p>
                </div>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">
                We are excited to have you back. Don't forget to check your subjects dashboard for the new timetable.
              </p>
              <Button variant="outline" className="w-full" asChild>
                <Link to="/dashboard/subjects">View Timetable</Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default StudentOverview;
