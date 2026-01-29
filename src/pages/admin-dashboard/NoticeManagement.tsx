import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Bell, Plus, Search, MoreVertical, Edit2, Trash2, Eye } from 'lucide-react';
import { notices as initialNotices } from '@/lib/mock-data/school';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from '@/components/ui/badge';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger
} from "@/components/ui/dropdown-menu";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';

const NoticeManagement = () => {
  const [notices, setNotices] = React.useState(initialNotices);

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-display font-bold">Notice Management</h1>
          <p className="text-muted-foreground">Create, edit and manage school-wide announcements.</p>
        </div>

        <Dialog>
          <DialogTrigger asChild>
            <Button className="font-bold shadow-lg shadow-primary/20">
              <Plus className="mr-2" size={18} />
              Create Notice
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[500px]">
            <DialogHeader>
              <DialogTitle>Create New Notice</DialogTitle>
              <DialogDescription>
                Post a new announcement for students and parents.
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="title">Notice Title</Label>
                <Input id="title" placeholder="e.g. Term 1 Sports Day" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="description">Announcement Content</Label>
                <Textarea id="description" placeholder="Provide details about the announcement..." className="min-h-[120px]" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="date">Scheduled Date</Label>
                <Input id="date" type="date" defaultValue={new Date().toISOString().split('T')[0]} />
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline">Save as Draft</Button>
              <Button type="submit">Publish Notice</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      <Card className="border-border/50 shadow-sm overflow-hidden">
        <div className="p-4 border-b border-border bg-slate-50/50 flex flex-col sm:flex-row justify-between gap-4">
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-3 top-2.5 text-muted-foreground" size={18} />
            <Input placeholder="Search notices by title..." className="pl-10 bg-white" />
          </div>
          <div className="flex items-center gap-2">
            <Badge variant="outline" className="bg-white text-xs font-medium cursor-pointer hover:bg-slate-50">All (8)</Badge>
            <Badge variant="outline" className="bg-white text-xs font-medium cursor-pointer hover:bg-slate-50 text-emerald-600">Published (6)</Badge>
            <Badge variant="outline" className="bg-white text-xs font-medium cursor-pointer hover:bg-slate-50 text-amber-600">Drafts (2)</Badge>
          </div>
        </div>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow className="bg-slate-50/50 hover:bg-slate-50/50">
                <TableHead className="w-[40%]">Notice Title</TableHead>
                <TableHead>Date Posted</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Views</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {notices.map((notice) => (
                <TableRow key={notice.id} className="group cursor-default">
                  <TableCell className="font-bold">{notice.title}</TableCell>
                  <TableCell className="text-sm text-muted-foreground">{notice.date}</TableCell>
                  <TableCell>
                    <Badge variant="outline" className="bg-emerald-50 text-emerald-600 border-emerald-200">
                      Published
                    </Badge>
                  </TableCell>
                  <TableCell className="text-sm font-medium">124</TableCell>
                  <TableCell className="text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground">
                          <MoreVertical size={16} />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem className="cursor-pointer gap-2">
                          <Eye size={14} /> View
                        </DropdownMenuItem>
                        <DropdownMenuItem className="cursor-pointer gap-2">
                          <Edit2 size={14} /> Edit
                        </DropdownMenuItem>
                        <DropdownMenuItem className="cursor-pointer gap-2 text-destructive">
                          <Trash2 size={14} /> Delete
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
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

export default NoticeManagement;
