"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ChevronLeft,
  Search,
  Check,
  FileText,
  File,
  Shield,
  BarChart3,
  Package,
} from "lucide-react";
import BottomNav from "@/components/BottomNav";
import Sidebar from "@/components/Sidebar";
import styles from "@/styles/documents.module.css";

interface DocItem {
  title: string;
  meta: string;
  status: "required" | "optional" | "done";
  completed: boolean;
  icon: React.ReactNode;
}

const documentSections: {
  title: string;
  id: string;
  items: DocItem[];
}[] = [
  {
    title: "Legal & Perizinan",
    id: "legal",
    items: [
      {
        title: "Nomor Induk Berusaha (NIB)",
        meta: "Wajib • Berlaku 5 tahun",
        status: "done",
        completed: true,
        icon: <Shield size={18} />,
      },
      {
        title: "NPWP Badan Usaha",
        meta: "Wajib • Pajak",
        status: "done",
        completed: true,
        icon: <FileText size={18} />,
      },
      {
        title: "Sertifikasi Halal BPJPH",
        meta: "Wajib untuk produk makanan",
        status: "required",
        completed: false,
        icon: <Shield size={18} />,
      },
      {
        title: "Pendaftaran Merek Dagang DJKI",
        meta: "Wajib • Proses 6-12 bulan",
        status: "required",
        completed: false,
        icon: <File size={18} />,
      },
      {
        title: "Izin Edar BPOM",
        meta: "Wajib untuk F&B dan kosmetik",
        status: "required",
        completed: false,
        icon: <Shield size={18} />,
      },
    ],
  },
  {
    title: "Keuangan",
    id: "finance",
    items: [
      {
        title: "Laporan Keuangan Audited",
        meta: "Wajib • Tahunan",
        status: "required",
        completed: false,
        icon: <BarChart3 size={18} />,
      },
      {
        title: "Rekening Bank Perusahaan",
        meta: "Wajib • Termasuk valas",
        status: "done",
        completed: true,
        icon: <BarChart3 size={18} />,
      },
      {
        title: "Price List Ekspor (FOB/CIF)",
        meta: "Wajib • Incoterms 2020",
        status: "required",
        completed: false,
        icon: <FileText size={18} />,
      },
    ],
  },
  {
    title: "Produksi & Mutu",
    id: "production",
    items: [
      {
        title: "SOP Quality Control",
        meta: "Wajib • Dokumentasi proses",
        status: "required",
        completed: false,
        icon: <Shield size={18} />,
      },
      {
        title: "Sertifikat ISO 9001",
        meta: "Opsional • Nilai tambah",
        status: "optional",
        completed: false,
        icon: <File size={18} />,
      },
      {
        title: "Kontrak Supplier Bahan Baku",
        meta: "Wajib • Jaminan supply",
        status: "done",
        completed: true,
        icon: <FileText size={18} />,
      },
    ],
  },
  {
    title: "Kemasan & Logistik",
    id: "packaging",
    items: [
      {
        title: "Desain Kemasan Ekspor",
        meta: "Wajib • Multi-bahasa",
        status: "required",
        completed: false,
        icon: <Package size={18} />,
      },
      {
        title: "Barcode GS1 Internasional",
        meta: "Wajib • Registrasi GS1",
        status: "optional",
        completed: false,
        icon: <File size={18} />,
      },
      {
        title: "Kontrak Freight Forwarder",
        meta: "Opsional • Rekomendasi",
        status: "optional",
        completed: false,
        icon: <FileText size={18} />,
      },
    ],
  },
];

export default function DocumentsPage() {
  const [activeTab, setActiveTab] = useState("all");
  const [docs, setDocs] = useState(documentSections);

  const allDocs = docs.flatMap((s) => s.items);
  const totalDocs = allDocs.length;
  const completedDocs = allDocs.filter((d) => d.completed).length;
  const requiredRemaining = allDocs.filter(
    (d) => !d.completed && d.status === "required"
  ).length;

  const toggleComplete = (sectionIndex: number, itemIndex: number) => {
    const newDocs = [...docs];
    const item = newDocs[sectionIndex].items[itemIndex];
    item.completed = !item.completed;
    if (item.completed) {
      item.status = "done";
    } else {
      item.status = "required";
    }
    setDocs(newDocs);
  };

  const filteredSections = docs
    .map((section) => ({
      ...section,
      items: section.items.filter((item) => {
        if (activeTab === "all") return true;
        if (activeTab === "pending") return !item.completed;
        if (activeTab === "done") return item.completed;
        return true;
      }),
    }))
    .filter((section) => section.items.length > 0);

  return (
    <div className="app-layout">
      <Sidebar />
      <div className={styles.documentsPage}>
      {/* Header */}
      <div className={styles.docHeader}>
        <div className={styles.docHeaderTop}>
          <Link href="/dashboard" className={styles.docHeaderBtn}>
            <ChevronLeft size={20} />
          </Link>
          <h1 className={styles.docHeaderTitle}>Dokumen Ekspor</h1>
          <button className={styles.docHeaderBtn} aria-label="Search">
            <Search size={20} />
          </button>
        </div>

        <div className={styles.docStats}>
          <div className={styles.docStat}>
            <div className={styles.docStatValue}>{totalDocs}</div>
            <div className={styles.docStatLabel}>Total</div>
          </div>
          <div className={styles.docStat}>
            <div className={styles.docStatValue}>{completedDocs}</div>
            <div className={styles.docStatLabel}>Selesai</div>
          </div>
          <div className={styles.docStat}>
            <div className={styles.docStatValue}>{requiredRemaining}</div>
            <div className={styles.docStatLabel}>Wajib</div>
          </div>
        </div>
      </div>

      {/* Body */}
      <div className={styles.docBody}>
        {/* Tabs */}
        <div className={styles.docTabs}>
          {[
            { id: "all", label: "Semua" },
            { id: "pending", label: "Belum Selesai" },
            { id: "done", label: "Selesai" },
          ].map((tab) => (
            <button
              key={tab.id}
              className={`${styles.docTab} ${activeTab === tab.id ? styles.active : ""}`}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Sections */}
        {filteredSections.map((section, si) => {
          const originalSectionIndex = docs.findIndex(
            (s) => s.id === section.id
          );
          return (
            <div key={section.id} className={styles.docSection}>
              <h3 className={styles.docSectionTitle}>
                {section.title}
                <span className={styles.docSectionBadge}>
                  {section.items.length}
                </span>
              </h3>

              <div className={styles.docList}>
                {section.items.map((item, ii) => {
                  const originalItemIndex = docs[
                    originalSectionIndex
                  ].items.findIndex((d) => d.title === item.title);
                  return (
                    <div
                      key={item.title}
                      className={`${styles.docItem} ${item.completed ? styles.completed : ""}`}
                      onClick={() =>
                        toggleComplete(originalSectionIndex, originalItemIndex)
                      }
                    >
                      <div className={styles.docCheckbox}>
                        {item.completed && <Check size={14} />}
                      </div>
                      <div className={styles.docItemInfo}>
                        <div className={styles.docItemTitle}>{item.title}</div>
                        <div className={styles.docItemMeta}>{item.meta}</div>
                      </div>
                      <div
                        className={`${styles.docItemStatus} ${
                          item.status === "required"
                            ? styles.statusRequired
                            : item.status === "optional"
                              ? styles.statusOptional
                              : styles.statusDone
                        }`}
                      >
                        {item.status === "required"
                          ? "Wajib"
                          : item.status === "optional"
                            ? "Opsional"
                            : "Selesai"}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      <BottomNav />
      </div>
    </div>
  );
}
