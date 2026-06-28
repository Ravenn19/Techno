"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  ChevronLeft,
  ChevronRight,
  Bookmark,
  Monitor,
  Bell,
  Palette,
  Globe,
  Shield,
  LogOut,
  User,
  Moon,
  AlertTriangle,
} from "lucide-react";
import BottomNav from "@/components/BottomNav";
import Sidebar from "@/components/Sidebar";
import { getSession, getInitials, logout } from "@/lib/auth";
import styles from "@/styles/settings.module.css";

export default function SettingsPage() {
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [notifications, setNotifications] = useState(true);
  const [user, setUser] = useState<{ name: string; email: string; company: string } | null>(null);

  useEffect(() => {
    const session = getSession();
    if (!session) {
      window.location.href = "/login";
      return;
    }
    setUser(session);
  }, []);

  const handleLogout = () => {
    logout();
    window.location.href = "/";
  };

  if (!user) return null;

  const generalItems = [
    {
      icon: <Bookmark size={20} />,
      iconClass: styles.iconBlue,
      label: "Pesan Tersimpan",
      sub: "Lihat pesan yang disimpan",
    },
    {
      icon: <Monitor size={20} />,
      iconClass: styles.iconGreen,
      label: "Perangkat",
      sub: "Kelola perangkat terhubung",
    },
  ];

  const preferenceItems = [
    {
      icon: <Bell size={20} />,
      iconClass: styles.iconOrange,
      label: "Notifikasi",
      sub: notifications ? "Aktif" : "Nonaktif",
      toggle: true,
      toggleValue: notifications,
      onToggle: () => setNotifications(!notifications),
    },
    {
      icon: <Palette size={20} />,
      iconClass: styles.iconPurple,
      label: "Tampilan",
      sub: darkMode ? "Mode Gelap" : "Mode Terang",
      toggle: true,
      toggleValue: darkMode,
      onToggle: () => setDarkMode(!darkMode),
    },
    {
      icon: <Globe size={20} />,
      iconClass: styles.iconTeal,
      label: "Bahasa",
      sub: "Bahasa Indonesia",
    },
  ];

  const securityItems = [
    {
      icon: <Shield size={20} />,
      iconClass: styles.iconBlue,
      label: "Privasi & Keamanan",
      sub: "Atur privasi akun Anda",
    },
    {
      icon: <User size={20} />,
      iconClass: styles.iconGreen,
      label: "Edit Profil",
      sub: "Ubah informasi profil",
    },
  ];

  return (
    <div className="app-layout">
      <Sidebar />
      <div className={styles.settingsPage}>
      {/* Header */}
      <div className={styles.settingsHeader}>
        <div className={styles.settingsHeaderTop}>
          <Link href="/dashboard" className={styles.settingsBackBtn}>
            <ChevronLeft size={20} />
          </Link>
          <h1 className={styles.settingsTitle}>Pengaturan</h1>
          <div style={{ width: 40 }} />
        </div>

        <div className={styles.profileSection}>
          <div className={styles.profileAvatar}>{getInitials(user.name)}</div>
          <div className={styles.profileName}>{user.name}</div>
          <div className={styles.profileEmail}>{user.email}</div>
        </div>
      </div>

      {/* Body */}
      <div className={styles.settingsBody}>
        {/* General */}
        <div className={styles.settingsCard}>
          <div className={styles.settingsCardTitle}>Umum</div>
          {generalItems.map((item, i) => (
            <div key={i} className={styles.settingsItem}>
              <div className={`${styles.settingsItemIcon} ${item.iconClass}`}>
                {item.icon}
              </div>
              <div className={styles.settingsItemText}>
                <div className={styles.settingsItemLabel}>{item.label}</div>
                <div className={styles.settingsItemSub}>{item.sub}</div>
              </div>
              <ChevronRight size={18} className={styles.settingsItemArrow} />
            </div>
          ))}
        </div>

        {/* Preferences */}
        <div className={styles.settingsCard}>
          <div className={styles.settingsCardTitle}>Preferensi</div>
          {preferenceItems.map((item, i) => (
            <div key={i} className={styles.settingsItem}>
              <div className={`${styles.settingsItemIcon} ${item.iconClass}`}>
                {item.icon}
              </div>
              <div className={styles.settingsItemText}>
                <div className={styles.settingsItemLabel}>{item.label}</div>
                <div className={styles.settingsItemSub}>{item.sub}</div>
              </div>
              {item.toggle ? (
                <button
                  className={`${styles.settingsToggle} ${item.toggleValue ? styles.active : ""}`}
                  onClick={item.onToggle}
                  aria-label={`Toggle ${item.label}`}
                />
              ) : (
                <ChevronRight
                  size={18}
                  className={styles.settingsItemArrow}
                />
              )}
            </div>
          ))}
        </div>

        {/* Security */}
        <div className={styles.settingsCard}>
          <div className={styles.settingsCardTitle}>Akun & Keamanan</div>
          {securityItems.map((item, i) => (
            <div key={i} className={styles.settingsItem}>
              <div className={`${styles.settingsItemIcon} ${item.iconClass}`}>
                {item.icon}
              </div>
              <div className={styles.settingsItemText}>
                <div className={styles.settingsItemLabel}>{item.label}</div>
                <div className={styles.settingsItemSub}>{item.sub}</div>
              </div>
              <ChevronRight size={18} className={styles.settingsItemArrow} />
            </div>
          ))}
        </div>

        {/* Logout */}
        <button
          className={styles.logoutBtn}
          onClick={() => setShowLogoutModal(true)}
        >
          <LogOut size={20} />
          Keluar
        </button>

        <div className={styles.appVersion}>
          Expoready v1.0.0 — Made for UMKM Indonesia 🇮🇩
        </div>
      </div>

      {/* Logout Modal */}
      {showLogoutModal && (
        <div
          className={styles.modalOverlay}
          onClick={() => setShowLogoutModal(false)}
        >
          <div
            className={styles.modalCard}
            onClick={(e) => e.stopPropagation()}
          >
            <div className={styles.modalIcon}>
              <AlertTriangle size={28} />
            </div>
            <h3 className={styles.modalTitle}>Keluar dari Akun?</h3>
            <p className={styles.modalText}>
              Anda yakin ingin keluar? Anda perlu login kembali untuk mengakses
              dashboard Anda.
            </p>
            <div className={styles.modalActions}>
              <button
                className={styles.modalCancelBtn}
                onClick={() => setShowLogoutModal(false)}
              >
                Batal
              </button>
              <button
                className={styles.modalLogoutBtn}
                onClick={handleLogout}
              >
                Ya, Keluar
              </button>
            </div>
          </div>
        </div>
      )}

      <BottomNav />
      </div>
    </div>
  );
}
