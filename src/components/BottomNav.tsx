"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Home,
  CalendarDays,
  FileText,
  Settings,
  ClipboardList,
} from "lucide-react";
import styles from "@/styles/dashboard.module.css";

const navItems = [
  { href: "/dashboard", icon: Home, label: "Home" },
  { href: "/calendar", icon: CalendarDays, label: "Jadwal" },
  { href: "/quiz", icon: ClipboardList, label: "Quiz" },
  { href: "/documents", icon: FileText, label: "Dokumen" },
  { href: "/settings", icon: Settings, label: "Settings" },
];

export default function BottomNav() {
  const pathname = usePathname();

  return (
    <nav className={styles.bottomNav}>
      {navItems.map((item) => {
        const isActive = pathname === item.href;
        const Icon = item.icon;
        return (
          <Link
            key={item.href}
            href={item.href}
            className={`${styles.bottomNavItem} ${isActive ? styles.active : ""}`}
          >
            <span className={styles.bottomNavIcon}>
              <Icon size={22} />
            </span>
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
