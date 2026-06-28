"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ChevronLeft,
  ChevronRight,
  Plus,
  CalendarDays,
} from "lucide-react";
import BottomNav from "@/components/BottomNav";
import Sidebar from "@/components/Sidebar";
import styles from "@/styles/calendar.module.css";

const MONTHS = [
  "Januari",
  "Februari",
  "Maret",
  "April",
  "Mei",
  "Juni",
  "Juli",
  "Agustus",
  "September",
  "Oktober",
  "November",
  "Desember",
];

const WEEKDAYS = ["Min", "Sen", "Sel", "Rab", "Kam", "Jum", "Sab"];

interface CalendarEvent {
  date: number;
  month: number;
  year: number;
  name: string;
  time: string;
  color: string;
  status: "pending" | "done" | "upcoming";
}

const events: CalendarEvent[] = [
  { date: 3, month: 6, year: 2026, name: "Review Dokumen NIB", time: "09:00", color: "Blue", status: "done" },
  { date: 5, month: 6, year: 2026, name: "Audit Keuangan Q2", time: "10:00", color: "Green", status: "done" },
  { date: 10, month: 6, year: 2026, name: "Training Packaging Ekspor", time: "14:00", color: "Orange", status: "upcoming" },
  { date: 15, month: 6, year: 2026, name: "Meeting Freight Forwarder", time: "11:00", color: "Purple", status: "pending" },
  { date: 18, month: 6, year: 2026, name: "Submit Sertifikasi Halal", time: "09:00", color: "Blue", status: "pending" },
  { date: 22, month: 6, year: 2026, name: "Review Quality Control", time: "13:00", color: "Green", status: "upcoming" },
  { date: 25, month: 6, year: 2026, name: "Assessment Produksi", time: "10:00", color: "Orange", status: "upcoming" },
  { date: 28, month: 6, year: 2026, name: "Deadline Laporan Keuangan", time: "17:00", color: "Blue", status: "pending" },
];

function getDaysInMonth(month: number, year: number) {
  return new Date(year, month + 1, 0).getDate();
}

function getFirstDayOfMonth(month: number, year: number) {
  return new Date(year, month, 1).getDay();
}

export default function CalendarPage() {
  const now = new Date();
  const [currentMonth, setCurrentMonth] = useState(now.getMonth());
  const [currentYear, setCurrentYear] = useState(now.getFullYear());
  const [selectedDate, setSelectedDate] = useState(now.getDate());

  const daysInMonth = getDaysInMonth(currentMonth, currentYear);
  const firstDay = getFirstDayOfMonth(currentMonth, currentYear);
  const prevMonthDays = getDaysInMonth(
    currentMonth === 0 ? 11 : currentMonth - 1,
    currentMonth === 0 ? currentYear - 1 : currentYear
  );

  const handlePrevMonth = () => {
    if (currentMonth === 0) {
      setCurrentMonth(11);
      setCurrentYear((y) => y - 1);
    } else {
      setCurrentMonth((m) => m - 1);
    }
    setSelectedDate(1);
  };

  const handleNextMonth = () => {
    if (currentMonth === 11) {
      setCurrentMonth(0);
      setCurrentYear((y) => y + 1);
    } else {
      setCurrentMonth((m) => m + 1);
    }
    setSelectedDate(1);
  };

  const eventsForMonth = events.filter(
    (e) => e.month === currentMonth + 1 && e.year === currentYear
  );

  const eventDates = new Set(eventsForMonth.map((e) => e.date));

  const selectedEvents = eventsForMonth.filter(
    (e) => e.date === selectedDate
  );

  // Build calendar grid
  const calendarDays: {
    day: number;
    isCurrentMonth: boolean;
    isToday: boolean;
  }[] = [];

  // Previous month days
  for (let i = firstDay - 1; i >= 0; i--) {
    calendarDays.push({
      day: prevMonthDays - i,
      isCurrentMonth: false,
      isToday: false,
    });
  }

  // Current month days
  for (let d = 1; d <= daysInMonth; d++) {
    calendarDays.push({
      day: d,
      isCurrentMonth: true,
      isToday:
        d === now.getDate() &&
        currentMonth === now.getMonth() &&
        currentYear === now.getFullYear(),
    });
  }

  // Next month days
  const remaining = 42 - calendarDays.length;
  for (let d = 1; d <= remaining; d++) {
    calendarDays.push({
      day: d,
      isCurrentMonth: false,
      isToday: false,
    });
  }

  return (
    <div className="app-layout">
      <Sidebar />
      <div className={styles.calendarPage}>
      {/* Header */}
      <div className={styles.calHeader}>
        <div className={styles.calHeaderTop}>
          <Link href="/dashboard" className={styles.calHeaderBtn}>
            <ChevronLeft size={20} />
          </Link>
          <h1 className={styles.calHeaderTitle}>Kalender</h1>
          <button className={styles.calHeaderBtn} aria-label="Add event">
            <Plus size={20} />
          </button>
        </div>

        <div className={styles.calMonthNav}>
          <button
            className={styles.calMonthBtn}
            onClick={handlePrevMonth}
            aria-label="Previous month"
          >
            <ChevronLeft size={18} />
          </button>
          <div className={styles.calMonthLabel}>
            {MONTHS[currentMonth]} {currentYear}
          </div>
          <button
            className={styles.calMonthBtn}
            onClick={handleNextMonth}
            aria-label="Next month"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>

      {/* Calendar */}
      <div className={styles.calBody}>
        <div className={styles.calCard}>
          <div className={styles.calWeekdays}>
            {WEEKDAYS.map((day) => (
              <div key={day} className={styles.calWeekday}>
                {day}
              </div>
            ))}
          </div>

          <div className={styles.calDays}>
            {calendarDays.map((d, i) => {
              const isSelected =
                d.isCurrentMonth && d.day === selectedDate;
              const hasEvent = d.isCurrentMonth && eventDates.has(d.day);

              return (
                <button
                  key={i}
                  className={`${styles.calDay} ${d.isToday ? styles.today : ""} ${isSelected && !d.isToday ? styles.selected : ""} ${hasEvent ? styles.hasEvent : ""} ${!d.isCurrentMonth ? styles.otherMonth : ""}`}
                  onClick={() => {
                    if (d.isCurrentMonth) setSelectedDate(d.day);
                  }}
                >
                  {d.day}
                </button>
              );
            })}
          </div>
        </div>

        {/* Tasks */}
        <div className={styles.calTasks}>
          <h3 className={styles.calTasksTitle}>
            Jadwal — {selectedDate} {MONTHS[currentMonth]}
          </h3>

          {selectedEvents.length > 0 ? (
            <div className={styles.calTaskList}>
              {selectedEvents.map((event, i) => (
                <div key={i} className={styles.calTaskItem}>
                  <div
                    className={`${styles.calTaskDot} ${
                      styles[
                        `calTaskDot${event.color}` as keyof typeof styles
                      ]
                    }`}
                  />
                  <div className={styles.calTaskContent}>
                    <div className={styles.calTaskName}>{event.name}</div>
                    <div className={styles.calTaskTime}>{event.time} WIB</div>
                  </div>
                  <div
                    className={`${styles.calTaskBadge} ${
                      event.status === "done"
                        ? styles.calTaskBadgeDone
                        : event.status === "pending"
                          ? styles.calTaskBadgePending
                          : styles.calTaskBadgeUpcoming
                    }`}
                  >
                    {event.status === "done"
                      ? "Selesai"
                      : event.status === "pending"
                        ? "Pending"
                        : "Mendatang"}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className={styles.emptyTasks}>
              <div className={styles.emptyTasksIcon}>
                <CalendarDays size={40} />
              </div>
              <p className={styles.emptyTasksText}>
                Tidak ada jadwal untuk tanggal ini
              </p>
            </div>
          )}
        </div>
      </div>

      <BottomNav />
      </div>
    </div>
  );
}
