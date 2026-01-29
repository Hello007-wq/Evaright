import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Bell, Calendar, Search, Filter, ChevronRight } from 'lucide-react';
import { notices } from '@/lib/mock-data/school';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

const Notices = () => {
  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-display font-bold">School Notices</h1>
          <p className="text-muted-foreground">Stay updated with the latest announcements from Evaright Junior Academy.</p>
        </div>
        <div className="flex gap-2">
          <div className="relative">
            <Search className="absolute left-3 top-2.5 text-muted-foreground" size={18} />
            <Input placeholder="Search notices..." className="pl-10 w-full md:w-64" />
          </div>
          <Button variant="outline" size="icon">
            <Filter size={18} />
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6">
        {notices.map((notice) => (
          <Card key={notice.id} className="group border-border/50 shadow-sm hover:shadow-md hover:border-primary/30 transition-all cursor-pointer overflow-hidden">
            <div className="flex flex-col md:flex-row h-full">
              <div className="w-full md:w-48 bg-slate-50 flex flex-col items-center justify-center p-6 border-b md:border-b-0 md:border-r border-border group-hover:bg-primary/5 transition-colors">
                <Calendar size={32} className="text-primary mb-2" />
                <p className="text-sm font-bold">{new Date(notice.date).toLocaleDateString('en-US', { day: 'numeric' })}</p>
                <p className="text-xs text-muted-foreground font-medium uppercase tracking-tighter">
                  {new Date(notice.date).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}
                </p>
              </div>
              <CardContent className="flex-1 p-6 flex flex-col justify-between">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <Badge variant="outline" className="bg-primary/5 text-primary border-primary/20">Official Notice</Badge>
                    <span className="text-[10px] text-muted-foreground font-bold uppercase tracking-widest">Posted by: Admin</span>
                  </div>
                  <h3 className="text-xl font-display font-bold group-hover:text-primary transition-colors">{notice.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed max-w-2xl">
                    {notice.description}
                  </p>
                </div>
                <div className="flex items-center justify-end mt-4">
                  <Button variant="ghost" className="text-xs font-bold gap-1 p-0 h-auto hover:bg-transparent hover:text-primary">
                    Read Full Notice
                    <ChevronRight size={14} />
                  </Button>
                </div>
              </CardContent>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default Notices;
