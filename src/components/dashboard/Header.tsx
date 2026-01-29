import React from 'react';
import { Menu, Bell, Search, User as UserIcon, GraduationCap } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

interface HeaderProps {
  onMenuClick: () => void;
  role: string;
}

export const Header = ({ onMenuClick, role }: HeaderProps) => {
  return (
    <header className="h-16 border-b border-border bg-white sticky top-0 z-40 px-4 md:px-8 flex items-center justify-between">
      <div className="flex items-center gap-4 flex-1">
        <button
          onClick={onMenuClick}
          className="lg:hidden p-2 text-muted-foreground hover:bg-slate-50 rounded-lg"
        >
          <Menu size={20} />
        </button>

        <div className="hidden md:flex relative max-w-md w-full">
          <Search className="absolute left-3 top-2.5 text-muted-foreground" size={18} />
          <Input
            placeholder="Search for notices, fees, etc..."
            className="pl-10 h-10 bg-slate-50 border-none focus-visible:ring-1 focus-visible:ring-primary/20"
          />
        </div>
      </div>

      <div className="flex items-center gap-3">
        <Button variant="ghost" size="icon" className="relative text-muted-foreground">
          <Bell size={20} />
          <span className="absolute top-2 right-2 w-2 h-2 bg-accent rounded-full border-2 border-white" />
        </Button>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button className="flex items-center gap-2 p-1 hover:bg-slate-50 rounded-full transition-colors outline-none">
              <Avatar className="h-8 w-8 border border-border">
                <AvatarImage src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${role}`} />
                <AvatarFallback><UserIcon size={16} /></AvatarFallback>
              </Avatar>
              <div className="hidden sm:block text-left mr-2">
                <p className="text-xs font-bold leading-none">
                  {role === 'admin' ? 'System Admin' : 'John Doe'}
                </p>
                <p className="text-[10px] text-muted-foreground capitalize mt-1">
                  {role} Account
                </p>
              </div>
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56">
            <DropdownMenuLabel>My Account</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem className="cursor-pointer">Profile Settings</DropdownMenuItem>
            <DropdownMenuItem className="cursor-pointer">Billing History</DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem className="cursor-pointer text-destructive">Logout</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
};
