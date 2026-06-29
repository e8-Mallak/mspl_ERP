"use client";

import { Bell, Search, Menu, HelpCircle, Settings } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface TopbarProps {
  onToggleSidebar: () => void;
  pageTitle?: string;
}

export function Topbar({ onToggleSidebar, pageTitle = "Dashboard" }: TopbarProps) {
  return (
    <header className="flex items-center h-16 px-4 border-b border-gray-200 bg-white gap-4 shrink-0">
      <button
        onClick={onToggleSidebar}
        className="p-2 rounded-md text-gray-500 hover:bg-gray-100 transition-colors"
        aria-label="Toggle sidebar"
      >
        <Menu className="w-5 h-5" />
      </button>

      <h1 className="text-base font-semibold text-gray-800 hidden sm:block">{pageTitle}</h1>

      <div className="flex-1 max-w-md ml-4 hidden md:block">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <Input
            placeholder="Search modules, records..."
            className="pl-9 h-9 bg-gray-50 border-gray-200 text-sm"
          />
        </div>
      </div>

      <div className="flex items-center gap-1 ml-auto">
        <button className="relative p-2 rounded-md text-gray-500 hover:bg-gray-100 transition-colors">
          <Bell className="w-5 h-5" />
          <Badge className="absolute -top-0.5 -right-0.5 h-4 w-4 p-0 flex items-center justify-center text-[10px] bg-red-500 text-white border-0">
            3
          </Badge>
        </button>

        <button className="p-2 rounded-md text-gray-500 hover:bg-gray-100 transition-colors">
          <HelpCircle className="w-5 h-5" />
        </button>

        <button className="p-2 rounded-md text-gray-500 hover:bg-gray-100 transition-colors">
          <Settings className="w-5 h-5" />
        </button>

        <DropdownMenu>
          <DropdownMenuTrigger className="flex items-center gap-2 pl-2 pr-3 h-9 rounded-md hover:bg-gray-100 transition-colors ml-1">
            <Avatar className="h-7 w-7">
              <AvatarImage src="" />
              <AvatarFallback className="bg-blue-600 text-white text-xs font-semibold">
                AK
              </AvatarFallback>
            </Avatar>
            <div className="text-left hidden lg:block">
              <p className="text-xs font-semibold text-gray-800 leading-none">Admin Kumar</p>
              <p className="text-[10px] text-gray-400 mt-0.5">Administrator</p>
            </div>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-48">
            <DropdownMenuLabel>My Account</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem>Profile</DropdownMenuItem>
            <DropdownMenuItem>Company Settings</DropdownMenuItem>
            <DropdownMenuItem>Billing</DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem className="text-red-600">Sign Out</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
