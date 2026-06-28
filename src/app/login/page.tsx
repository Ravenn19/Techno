"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowLeft,
  Globe,
  Shield,
  BarChart3,
  Package,
  Scale,
  AlertCircle,
} from "lucide-react";
import { login } from "@/lib/auth";
import styles from "@/styles/auth.module.css";

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    // Simulate brief loading
    setTimeout(() => {
      const result = login(email, password);
      if (result.success) {
        window.location.href = "/dashboard";
      } else {
        setError(result.error || "Login gagal");
        setLoading(false);
      }
    }, 600);
  };

  return (
    <div className={styles.authPage}>
      {/* Left Panel */}
      <div className={styles.authLeft}>
        <div className={styles.authLeftOverlay} />
        <div className={styles.authLeftContent}>
          <h2 className={styles.authLeftTitle}>
            Selamat Datang Kembali di Expoready
          </h2>
          <p className={styles.authLeftDescription}>
            Lanjutkan perjalanan Anda menuju kesiapan ekspor. Cek progress
            assessment dan pantau perkembangan bisnis Anda.
          </p>
          <div className={styles.authLeftVisual}>
            <div className={styles.authChip}>
              <Scale size={16} /> Legal
            </div>
            <div className={styles.authChip}>
              <BarChart3 size={16} /> Keuangan
            </div>
            <div className={styles.authChip}>
              <Shield size={16} /> Produksi
            </div>
            <div className={styles.authChip}>
              <Package size={16} /> Logistik
            </div>
          </div>
        </div>
      </div>

      {/* Right Panel */}
      <div className={styles.authRight}>
        <form className={styles.authForm} onSubmit={handleSubmit}>
          <Link href="/" className={styles.authBackLink}>
            <ArrowLeft size={18} />
            Kembali ke Home
          </Link>

          <h1 className={styles.authTitle}>Welcome! 👋</h1>
          <p className={styles.authSubtitle}>
            Masukkan email dan password Anda untuk melanjutkan.
          </p>

          <div className={styles.authInputGroup}>
            <label className={styles.authLabel}>Email</label>
            <div className={styles.authInputWrapper}>
              <span className={styles.authInputIcon}>
                <Mail size={18} />
              </span>
              <input
                type="email"
                className={styles.authInput}
                placeholder="nama@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
          </div>

          <div className={styles.authInputGroup}>
            <label className={styles.authLabel}>Password</label>
            <div className={styles.authInputWrapper}>
              <span className={styles.authInputIcon}>
                <Lock size={18} />
              </span>
              <input
                type={showPassword ? "text" : "password"}
                className={styles.authInput}
                placeholder="Masukkan password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <button
                type="button"
                className={styles.authTogglePassword}
                onClick={() => setShowPassword(!showPassword)}
                aria-label="Toggle password visibility"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          <div className={styles.authOptions}>
            <label className={styles.authCheckbox}>
              <input type="checkbox" defaultChecked />
              Ingat saya
            </label>
            <Link href="#" className={styles.authForgot}>
              Lupa password?
            </Link>
          </div>

          {error && (
            <div className={styles.authError}>
              <AlertCircle size={16} />
              {error}
            </div>
          )}

          <button type="submit" className={styles.authSubmitBtn} disabled={loading}>
            {loading ? "Memproses..." : "Masuk"}
          </button>

          <div className={styles.authDivider}>
            <span className={styles.authDividerLine} />
            <span className={styles.authDividerText}>atau masuk dengan</span>
            <span className={styles.authDividerLine} />
          </div>

          <div className={styles.authSocial}>
            <button type="button" className={styles.authSocialBtn}>
              <Globe size={20} />
              Google
            </button>
            <button type="button" className={styles.authSocialBtn}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M18.71 19.5C17.88 20.74 17 21.95 15.66 21.97C14.32 21.99 13.89 21.18 12.37 21.18C10.84 21.18 10.37 21.95 9.1 21.99C7.79 22.03 6.8 20.68 5.96 19.47C4.25 16.99 2.97 12.5 4.7 9.5C5.55 8.03 7.13 7.1 8.82 7.08C10.1 7.06 11.32 7.95 12.11 7.95C12.89 7.95 14.37 6.87 15.92 7.05C16.57 7.08 18.39 7.31 19.56 9C19.47 9.06 17.09 10.46 17.12 13.34C17.16 16.81 20.14 17.92 20.17 17.93C20.14 18 19.56 19.97 18.71 19.5ZM13 3.5C13.73 2.67 14.94 2.04 15.94 2C16.07 3.17 15.6 4.35 14.9 5.19C14.21 6.04 13.07 6.7 11.95 6.61C11.8 5.46 12.36 4.26 13 3.5Z"/>
              </svg>
              Apple
            </button>
          </div>

          <p className={styles.authSwitch}>
            Belum punya akun?{" "}
            <Link href="/register" className={styles.authSwitchLink}>
              Daftar sekarang
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}
