import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  Bell,
  CreditCard,
  Users,
  BookOpen,
  Settings,
  LogOut,
  GraduationCap,
  X
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';

interface SidebarProps {
  role: 'student' | 'parent' | 'admin';
  onClose?: () => void;
}

export const Sidebar = ({ role, onClose }: SidebarProps) => {
  const commonLinks = [
    { name: 'Dashboard', path: role === 'admin' ? '/admin/dashboard' : '/dashboard', icon: LayoutDashboard },
    { name: 'Notices', path: role === 'admin' ? '/admin/notices' : '/dashboard/notices', icon: Bell },
  ];

  const studentParentLinks = [
    ...commonLinks,
    { name: 'Fees', path: '/dashboard/fees', icon: CreditCard },
    // { name: 'Subjects', path: '/dashboard/subjects', icon: BookOpen },
  ];

  const adminLinks = [
    ...commonLinks,
    { name: 'Students', path: '/admin/students', icon: Users },
    { name: 'Fee Management', path: '/admin/fees', icon: CreditCard },
  ];

  const links = role === 'admin' ? adminLinks : studentParentLinks;

  return (
    <aside className="w-full h-full bg-white border-r border-border flex flex-col">
      <div className="h-16 border-b border-border flex items-center justify-between px-6">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-white">
            <GraduationCap size={18} />
          </div>
          <span className="font-display font-bold text-lg">Evaright Junior Academy</span>
        </div>
        {onClose && (
          <button onClick={onClose} className="lg:hidden text-muted-foreground">
            <X size={20} />
          </button>
        )}
      </div>

      <nav className="flex-1 py-6 px-4 space-y-1 overflow-y-auto">
        {links.map((link) => (
          <NavLink
            key={link.name}
            to={link.path}
            onClick={onClose}
            className={({ isActive }) => cn(
              "flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-lg transition-colors",
              isActive
                ? "bg-primary/10 text-primary"
                : "text-muted-foreground hover:bg-slate-50 hover:text-foreground"
            )}
          >
            <link.icon size={18} />
            {link.name}
          </NavLink>
        ))}
      </nav>

      <div className="p-4 border-t border-border space-y-1">
        <button className="w-full flex items-center gap-3 px-3 py-2 text-sm font-medium text-muted-foreground rounded-lg hover:bg-slate-50 hover:text-foreground transition-colors">
          <Settings size={18} />
          Settings
        </button>
        <NavLink to="/login" className="w-full flex items-center gap-3 px-3 py-2 text-sm font-medium text-destructive rounded-lg hover:bg-destructive/5 transition-colors">
          <LogOut size={18} />
          Logout
        </NavLink>
      </div>
    </aside>
  );
};
