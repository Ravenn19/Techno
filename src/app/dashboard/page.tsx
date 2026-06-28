"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  Bell,
  Search,
  Scale,
  BarChart3,
  Shield,
  Package,
  FileText,
  ChevronRight,
  ClipboardList,
  CalendarDays,
} from "lucide-react";
import CircularProgress from "@/components/CircularProgress";
import BottomNav from "@/components/BottomNav";
import Sidebar from "@/components/Sidebar";
import { getSession, getInitials } from "@/lib/auth";
import styles from "@/styles/dashboard.module.css";

const categories = [
  {
    icon: <Scale size={20} />,
    title: "Legalitas",
    subtitle: "NIB, Merek & Sertifikasi",
    progress: 40,
    iconClass: "catIconLegal",
    color: "#1E88E5",
    href: "/quiz?cat=legal",
  },
  {
    icon: <BarChart3 size={20} />,
    title: "Keuangan",
    subtitle: "Laporan & Rekening",
    progress: 33,
    iconClass: "catIconFinance",
    color: "#10B981",
    href: "/quiz?cat=finance",
  },
  {
    icon: <Shield size={20} />,
    title: "Produksi",
    subtitle: "Kapasitas & Mutu",
    progress: 33,
    iconClass: "catIconProduction",
    color: "#F59E0B",
    href: "/quiz?cat=production",
  },
  {
    icon: <Package size={20} />,
    title: "Kemasan",
    subtitle: "Desain & Logistik",
    progress: 0,
    iconClass: "catIconPackaging",
    color: "#8B5CF6",
    href: "/quiz?cat=packaging",
  },
];

const tasks = [
  {
    icon: "taskIconLegal",
    title: "Assessment Legalitas",
    subtitle: "Legal & Perizinan",
    progress: 100,
  },
  {
    icon: "taskIconFinance",
    title: "Assessment Keuangan",
    subtitle: "Keuangan",
    progress: 75,
  },
  {
    icon: "taskIconProduction",
    title: "Assessment Mutu Produksi",
    subtitle: "Produksi & Mutu",
    progress: 60,
  },
  {
    icon: "taskIconPackaging",
    title: "Assessment Standar Kemasan",
    subtitle: "Kemasan & Logistik",
    progress: 90,
  },
];

const quickActions = [
  {
    icon: <ClipboardList size={22} />,
    title: "Mulai Assessment",
    description: "Ikuti quiz kesiapan ekspor",
    href: "/quiz",
  },
  {
    icon: <FileText size={22} />,
    title: "Cek Dokumen",
    description: "Kelola dokumen ekspor",
    href: "/documents",
  },
  {
    icon: <CalendarDays size={22} />,
    title: "Lihat Jadwal",
    description: "Cek jadwal mendatang",
    href: "/calendar",
  },
  {
    icon: <BarChart3 size={22} />,
    title: "Lihat Progress",
    description: "Pantau perkembangan",
    href: "/dashboard",
  },
];

export default function DashboardPage() {
  const [user, setUser] = useState<{ name: string; email: string; company: string } | null>(null);

  useEffect(() => {
    const session = getSession();
    if (!session) {
      window.location.href = "/login";
      return;
    }
    setUser(session);
  }, []);

  if (!user) return null;

  return (
    <div className="app-layout">
      <Sidebar />
      <div className={styles.dashboardPage}>
      {/* Header */}
      <div className={styles.dashHeader}>
        <div className={styles.dashHeaderOverlay} />
        <div className={styles.dashHeaderContent}>
          <div className={styles.dashTopBar}>
            <div className={styles.dashUser}>
              <div className={styles.dashAvatar}>{getInitials(user.name)}</div>
              <div className={styles.dashUserInfo}>
                <h2>{user.name}</h2>
                <p>{user.company}</p>
              </div>
            </div>
            <div className={styles.dashActions}>
              <button className={styles.dashActionBtn} aria-label="Notifications">
                <Bell size={20} />
                <span className={styles.notifBadge}>3</span>
              </button>
            </div>
          </div>

          <div className={styles.dashWelcome}>
            <h1>Selamat Datang! 👋</h1>
            <p>Pantau progress kesiapan ekspor bisnis Anda</p>
          </div>

          <div className={styles.dashSearch}>
            <Search size={18} className={styles.dashSearchIcon} />
            <input
              type="text"
              className={styles.dashSearchInput}
              placeholder="Cari assessment, dokumen, jadwal..."
            />
          </div>
        </div>
      </div>

      {/* Body */}
      <div className={styles.dashBody}>
        {/* Categories */}
        <div className={styles.dashSection}>
          <div className={styles.dashSectionHeader}>
            <h3 className={styles.dashSectionTitle}>Kategori Assessment</h3>
            <Link href="/quiz" className={styles.dashSectionLink}>
              Lihat Semua <ChevronRight size={16} />
            </Link>
          </div>

          <div className={styles.categoryGrid}>
            {categories.map((cat, i) => (
              <Link key={i} href={cat.href} className={styles.categoryCard}>
                <div className={`${styles.categoryIcon} ${styles[cat.iconClass]}`}>
                  {cat.icon}
                </div>
                <div className={styles.categoryInfo}>
                  <div className={styles.categoryTitle}>{cat.title}</div>
                  <div className={styles.categorySubtitle}>{cat.subtitle}</div>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* History Assessment */}
        <div className={styles.dashSection}>
          <div className={styles.dashSectionHeader}>
            <h3 className={styles.dashSectionTitle}>History Assessment</h3>
            <span className={styles.dashSectionLink}>
              {tasks.length} riwayat <ChevronRight size={16} />
            </span>
          </div>

          <div className={styles.taskList}>
            {tasks.map((task, i) => (
              <div key={i} className={styles.taskCard}>
                <div
                  className={`${styles.taskIcon} ${styles[task.icon as keyof typeof styles]}`}
                >
                  {task.icon === "taskIconLegal" && <Scale size={22} />}
                  {task.icon === "taskIconFinance" && <BarChart3 size={22} />}
                  {task.icon === "taskIconProduction" && <Shield size={22} />}
                  {task.icon === "taskIconPackaging" && <Package size={22} />}
                </div>
                <div className={styles.taskInfo}>
                  <div className={styles.taskTitle}>{task.title}</div>
                  <div className={styles.taskSubtitle}>{task.subtitle}</div>
                </div>
                <div className={styles.taskProgress}>
                  <CircularProgress percentage={task.progress} size={48} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div className={styles.dashSection}>
          <div className={styles.dashSectionHeader}>
            <h3 className={styles.dashSectionTitle}>Aksi Cepat</h3>
          </div>

          <div className={styles.quickActions}>
            {quickActions.map((action, i) => (
              <Link key={i} href={action.href} className={styles.quickActionCard}>
                <div className={styles.quickActionIcon}>{action.icon}</div>
                <div>
                  <div className={styles.quickActionTitle}>{action.title}</div>
                  <div className={styles.quickActionDescription}>
                    {action.description}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>

      <BottomNav />
      </div>
    </div>
  );
}
