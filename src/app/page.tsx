"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  Globe,
  ArrowRight,
  Shield,
  BarChart3,
  Package,
  Scale,
  Menu,
  X,
  ChevronRight,
  Zap,
} from "lucide-react";
import styles from "@/styles/landing.module.css";

export default function LandingPage() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [stats, setStats] = useState({ users: 0, assessments: 0, categories: 0 });

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Animated counter
  useEffect(() => {
    const targets = { users: 1250, assessments: 5800, categories: 12 };
    const duration = 2000;
    const steps = 60;
    const interval = duration / steps;
    let step = 0;

    const timer = setInterval(() => {
      step++;
      const progress = step / steps;
      const eased = 1 - Math.pow(1 - progress, 3);
      setStats({
        users: Math.round(targets.users * eased),
        assessments: Math.round(targets.assessments * eased),
        categories: Math.round(targets.categories * eased),
      });
      if (step >= steps) clearInterval(timer);
    }, interval);

    return () => clearInterval(timer);
  }, []);

  const features = [
    {
      icon: <Scale size={28} />,
      title: "Legal & Perizinan",
      description:
        "Evaluasi kelengkapan dokumen hukum, NIB, sertifikasi, dan merek dagang Anda.",
    },
    {
      icon: <BarChart3 size={28} />,
      title: "Keuangan",
      description:
        "Analisis kesiapan finansial, pembukuan, rekening bank, dan pricing ekspor.",
    },
    {
      icon: <Shield size={28} />,
      title: "Produksi & Mutu",
      description:
        "Ukur kapasitas produksi, quality control, dan supply chain management.",
    },
    {
      icon: <Package size={28} />,
      title: "Kemasan & Logistik",
      description:
        "Periksa standar kemasan ekspor, pengiriman, dan pemahaman Incoterms.",
    },
  ];

  const steps = [
    {
      num: 1,
      title: "Daftar Akun",
      description:
        "Buat akun gratis dan lengkapi profil bisnis Anda dalam hitungan menit.",
    },
    {
      num: 2,
      title: "Ikuti Assessment",
      description:
        "Jawab pertanyaan penilaian di 4 kategori utama kesiapan ekspor.",
    },
    {
      num: 3,
      title: "Dapatkan Hasil",
      description:
        "Terima skor, analisis detail, dan rekomendasi langkah selanjutnya.",
    },
  ];

  return (
    <main>
      {/* Navbar */}
      <nav
        className={`${styles.navbar} ${scrolled ? styles.scrolled : ""}`}
      >
        <div className={styles.navContent}>
          <Link href="/" className={styles.logo}>
            <span className={styles.logoIcon}>
              <Globe size={22} />
            </span>
            Expoready
          </Link>

          <div className={styles.navLinks}>
            <a href="#features" className={styles.navLink}>
              Fitur
            </a>
            <a href="#how-it-works" className={styles.navLink}>
              Cara Kerja
            </a>
            <a href="#cta" className={styles.navLink}>
              Mulai
            </a>
          </div>

          <div className={styles.navButtons}>
            <Link href="/login" className={styles.navBtnLogin}>
              Masuk
            </Link>
            <Link href="/register" className={styles.navBtnRegister}>
              Daftar Gratis
            </Link>
          </div>

          <button
            className={styles.mobileMenuBtn}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        <div
          className={`${styles.mobileMenu} ${mobileMenuOpen ? styles.open : ""}`}
        >
          <a
            href="#features"
            className={styles.mobileNavLink}
            onClick={() => setMobileMenuOpen(false)}
          >
            Fitur
          </a>
          <a
            href="#how-it-works"
            className={styles.mobileNavLink}
            onClick={() => setMobileMenuOpen(false)}
          >
            Cara Kerja
          </a>
          <div className={styles.mobileBtns}>
            <Link href="/login" className="btn-secondary" style={{ flex: 1, textAlign: "center" }}>
              Masuk
            </Link>
            <Link href="/register" className="btn-primary" style={{ flex: 1, textAlign: "center" }}>
              Daftar
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.heroOverlay} />

        {/* Floating shapes */}
        <div className={`${styles.floatingShape} ${styles.shape1}`} />
        <div className={`${styles.floatingShape} ${styles.shape2}`} />
        <div className={`${styles.floatingShape} ${styles.shape3}`} />

        <div className={styles.heroContent}>
          <div className={styles.heroLeft}>
            <div className={styles.heroBadge}>
              <span className={styles.heroBadgeDot} />
              Platform Assessment Ekspor #1 Indonesia
            </div>

            <h1 className={styles.heroTitle}>
              Get{" "}
              <span className={styles.heroTitleHighlight}>Export Ready</span>
              <br />
              dengan Smart Assessment
            </h1>

            <p className={styles.heroDescription}>
              Evaluasi kesiapan ekspor bisnis Anda secara menyeluruh. Dapatkan
              skor, analisis detail, dan roadmap langkah demi langkah untuk
              menembus pasar internasional.
            </p>

            <div className={styles.heroActions}>
              <Link
                href="/register"
                className={`${styles.heroBtn} ${styles.heroBtnPrimary}`}
              >
                Mulai Assessment
                <ArrowRight size={20} />
              </Link>
              <a
                href="#how-it-works"
                className={`${styles.heroBtn} ${styles.heroBtnSecondary}`}
              >
                Pelajari Lebih
              </a>
            </div>

            <div className={styles.heroStats}>
              <div className={styles.heroStat}>
                <div className={styles.heroStatNumber}>{stats.users.toLocaleString()}+</div>
                <div className={styles.heroStatLabel}>UMKM Terdaftar</div>
              </div>
              <div className={styles.heroStat}>
                <div className={styles.heroStatNumber}>{stats.assessments.toLocaleString()}+</div>
                <div className={styles.heroStatLabel}>Assessment Selesai</div>
              </div>
              <div className={styles.heroStat}>
                <div className={styles.heroStatNumber}>{stats.categories}+</div>
                <div className={styles.heroStatLabel}>Kategori Penilaian</div>
              </div>
            </div>
          </div>

          <div className={styles.heroRight}>
            <div className={styles.heroVisual}>
              <div className={styles.heroCard}>
                <div className={styles.heroCardHeader}>
                  <div className={styles.heroCardAvatar}>LS</div>
                  <div>
                    <div className={styles.heroCardName}>Lucas Scott</div>
                    <div className={styles.heroCardRole}>
                      PT. Nusantara Export
                    </div>
                  </div>
                </div>

                <div className={styles.heroCardCategories}>
                  <div className={styles.heroCategoryChip}>
                    <Scale size={16} /> Legal
                  </div>
                  <div className={styles.heroCategoryChip}>
                    <BarChart3 size={16} /> Finance
                  </div>
                  <div className={styles.heroCategoryChip}>
                    <Shield size={16} /> Production
                  </div>
                  <div className={styles.heroCategoryChip}>
                    <Package size={16} /> Packaging
                  </div>
                </div>

                <div className={styles.heroCardProgress}>
                  <div className={styles.heroProgressLabel}>
                    Assessment Progress — 67%
                  </div>
                  <div className={styles.heroProgressBar}>
                    <div
                      className={styles.heroProgressFill}
                      style={{ width: "67%" }}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className={styles.features}>
        <div className={styles.featuresHeader}>
          <div className={styles.sectionLabel}>
            <Zap size={14} />
            FITUR UTAMA
          </div>
          <h2 className={styles.sectionTitle}>
            4 Pilar Kesiapan Ekspor
          </h2>
          <p className={styles.sectionDescription}>
            Assessment komprehensif yang mencakup semua aspek penting untuk
            memastikan bisnis Anda siap menembus pasar global.
          </p>
        </div>

        <div className={styles.featuresGrid}>
          {features.map((feature, index) => (
            <div
              key={index}
              className={styles.featureCard}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className={styles.featureIcon}>{feature.icon}</div>
              <h3 className={styles.featureTitle}>{feature.title}</h3>
              <p className={styles.featureDescription}>
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className={styles.howItWorks}>
        <div className={styles.featuresHeader}>
          <div className={styles.sectionLabel}>
            <ChevronRight size={14} />
            CARA KERJA
          </div>
          <h2 className={styles.sectionTitle}>3 Langkah Mudah</h2>
          <p className={styles.sectionDescription}>
            Proses assessment yang simpel dan terarah untuk mengukur kesiapan
            ekspor bisnis Anda.
          </p>
        </div>

        <div className={styles.stepsGrid}>
          {steps.map((step, index) => (
            <div key={index} className={styles.stepCard}>
              <div className={styles.stepNumber}>{step.num}</div>
              {index < steps.length - 1 && (
                <div className={styles.stepConnector} />
              )}
              <h3 className={styles.stepTitle}>{step.title}</h3>
              <p className={styles.stepDescription}>{step.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section id="cta" className={styles.cta}>
        <div className={`${styles.floatingShape} ${styles.shape1}`} />
        <div className={`${styles.floatingShape} ${styles.shape2}`} />
        <div className={styles.ctaContent}>
          <h2 className={styles.ctaTitle}>
            Siap Memulai Perjalanan Ekspor Anda?
          </h2>
          <p className={styles.ctaDescription}>
            Bergabung dengan ribuan UMKM Indonesia yang telah menilai dan
            meningkatkan kesiapan ekspor mereka bersama Expoready.
          </p>
          <Link href="/register" className={styles.ctaBtn}>
            Mulai Assessment Gratis
            <ArrowRight size={20} />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className={styles.footer}>
        <div className={styles.footerContent}>
          <div>
            <div className={styles.footerLogo}>
              <span className={styles.footerLogoIcon}>
                <Globe size={18} />
              </span>
              Expoready
            </div>
            <p className={styles.footerDescription}>
              Platform penilaian kesiapan ekspor untuk membantu UMKM Indonesia
              menembus pasar internasional dengan percaya diri.
            </p>
          </div>

          <div>
            <h4 className={styles.footerTitle}>Platform</h4>
            <Link href="/dashboard" className={styles.footerLink}>
              Dashboard
            </Link>
            <Link href="/quiz" className={styles.footerLink}>
              Assessment
            </Link>
            <Link href="/documents" className={styles.footerLink}>
              Dokumen
            </Link>
            <Link href="/calendar" className={styles.footerLink}>
              Jadwal
            </Link>
          </div>

          <div>
            <h4 className={styles.footerTitle}>Kategori</h4>
            <span className={styles.footerLink}>Legal & Perizinan</span>
            <span className={styles.footerLink}>Keuangan</span>
            <span className={styles.footerLink}>Produksi & Mutu</span>
            <span className={styles.footerLink}>Kemasan & Logistik</span>
          </div>

          <div>
            <h4 className={styles.footerTitle}>Lainnya</h4>
            <span className={styles.footerLink}>Tentang Kami</span>
            <span className={styles.footerLink}>Kebijakan Privasi</span>
            <span className={styles.footerLink}>Syarat & Ketentuan</span>
            <span className={styles.footerLink}>Kontak</span>
          </div>
        </div>

        <div className={styles.footerBottom}>
          © 2026 Expoready. All rights reserved. Dibuat untuk UMKM Indonesia
          🇮🇩
        </div>
      </footer>
    </main>
  );
}
