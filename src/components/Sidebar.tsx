"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Home,
  CalendarDays,
  FileText,
  Settings,
  ClipboardList,
  Globe,
  LogOut,
} from "lucide-react";
import { getSession, getInitials, logout } from "@/lib/auth";

const menuItems = [
  { href: "/dashboard", icon: Home, label: "Home" },
  { href: "/calendar", icon: CalendarDays, label: "Jadwal" },
  { href: "/quiz", icon: ClipboardList, label: "Quiz" },
  { href: "/documents", icon: FileText, label: "Dokumen" },
  { href: "/settings", icon: Settings, label: "Settings" },
];

export default function Sidebar() {
  const pathname = usePathname();
  const [user, setUser] = useState<{ name: string; email: string; company: string } | null>(null);

  useEffect(() => {
    const session = getSession();
    if (session) {
      setUser(session);
    }
  }, []);

  const handleLogout = () => {
    logout();
    window.location.href = "/";
  };

  return (
    <aside className="app-sidebar">
      <div className="sidebar-logo">
        <span className="sidebar-logo-icon">
          <Globe size={20} />
        </span>
        Expoready
      </div>

      <nav className="sidebar-menu">
        {menuItems.map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`sidebar-menu-item ${isActive ? "active" : ""}`}
            >
              <Icon size={18} />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>

      {user && (
        <div className="sidebar-footer">
          <div className="sidebar-user">
            <div className="sidebar-avatar">{getInitials(user.name)}</div>
            <div className="sidebar-user-info">
              <div className="sidebar-user-name">{user.name}</div>
              <div className="sidebar-user-company">{user.company}</div>
            </div>
          </div>
          <button onClick={handleLogout} className="sidebar-logout-btn">
            <LogOut size={16} />
            <span>Keluar</span>
          </button>
        </div>
      )}
    </aside>
  );
}
