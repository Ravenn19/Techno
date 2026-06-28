"use client";

import React, { useState, useCallback, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  ChevronLeft,
  CheckCircle2,
  XCircle,
  RotateCcw,
  Home,
} from "lucide-react";
import { quizCategories, type QuizQuestion } from "@/data/quizData";
import styles from "@/styles/quiz.module.css";
import Sidebar from "@/components/Sidebar";
import BottomNav from "@/components/BottomNav";

function QuizContent() {
  const searchParams = useSearchParams();
  const initialCat = searchParams.get("cat") || "finance";

  const [activeCategory, setActiveCategory] = useState(initialCat);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [phase, setPhase] = useState<"quiz" | "loading" | "results">("quiz");

  const category = quizCategories.find((c) => c.id === activeCategory);
  const questions: QuizQuestion[] = category?.questions || [];
  const currentQuestion = questions[currentIndex];
  const totalQuestions = questions.length;

  const handleSelectOption = useCallback(
    (letter: string) => {
      if (!currentQuestion) return;
      setAnswers((prev) => ({ ...prev, [currentQuestion.id]: letter }));
    },
    [currentQuestion]
  );

  const handleNext = () => {
    if (currentIndex < totalQuestions - 1) {
      setCurrentIndex((i) => i + 1);
    } else {
      // Finished — show loading then results
      setPhase("loading");
      setTimeout(() => setPhase("results"), 2500);
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) setCurrentIndex((i) => i - 1);
  };

  const handleCategoryChange = (catId: string) => {
    setActiveCategory(catId);
    setCurrentIndex(0);
    setAnswers({});
    setPhase("quiz");
  };

  const handleRestart = () => {
    setCurrentIndex(0);
    setAnswers({});
    setPhase("quiz");
  };

  // Calculate results
  const correctCount = questions.filter(
    (q) => answers[q.id] === q.correctAnswer
  ).length;
  const wrongCount = questions.filter(
    (q) => answers[q.id] && answers[q.id] !== q.correctAnswer
  ).length;
  const skippedCount = totalQuestions - correctCount - wrongCount;
  const scorePercent = Math.round((correctCount / totalQuestions) * 100);

  // Loading phase
  if (phase === "loading") {
    return (
      <div className={styles.quizPage}>
        <div className={styles.quizLoading}>
          <div className={styles.loadingSpinner}>
            <div className={styles.spinnerCircle} />
          </div>
          <div className={styles.loadingText}>
            Melakukan Analisis Jawaban...
          </div>
          <div className={styles.loadingSubtext}>
            Mohon tunggu sebentar
          </div>
        </div>
      </div>
    );
  }

  // Results phase
  if (phase === "results") {
    return (
      <div className={styles.quizPage}>
        <div className={styles.quizHeader}>
          <Link href="/dashboard" className={styles.quizBackBtn}>
            <ArrowLeft size={20} />
          </Link>
          <div className={styles.quizHeaderInfo}>
            <div className={styles.quizHeaderTitle}>Hasil Assessment</div>
            <div className={styles.quizHeaderSub}>
              {category?.name} — {category?.icon}
            </div>
          </div>
        </div>

        <div className={styles.quizResults}>
          <div className={styles.resultsCard}>
            <div className={styles.resultsIcon}>
              {scorePercent >= 60 ? (
                <svg width="80" height="80" viewBox="0 0 80 80">
                  <circle
                    cx="40"
                    cy="40"
                    r="36"
                    fill="none"
                    stroke="#E8F5E9"
                    strokeWidth="6"
                  />
                  <circle
                    cx="40"
                    cy="40"
                    r="36"
                    fill="none"
                    stroke="#10B981"
                    strokeWidth="6"
                    strokeDasharray={`${2 * Math.PI * 36}`}
                    strokeDashoffset={`${2 * Math.PI * 36 * (1 - scorePercent / 100)}`}
                    strokeLinecap="round"
                    transform="rotate(-90 40 40)"
                  />
                  <text
                    x="40"
                    y="40"
                    textAnchor="middle"
                    dy="0.35em"
                    fontSize="18"
                    fontWeight="800"
                    fill="#10B981"
                  >
                    {scorePercent}%
                  </text>
                </svg>
              ) : (
                <svg width="80" height="80" viewBox="0 0 80 80">
                  <circle
                    cx="40"
                    cy="40"
                    r="36"
                    fill="none"
                    stroke="#FFEBEE"
                    strokeWidth="6"
                  />
                  <circle
                    cx="40"
                    cy="40"
                    r="36"
                    fill="none"
                    stroke="#F59E0B"
                    strokeWidth="6"
                    strokeDasharray={`${2 * Math.PI * 36}`}
                    strokeDashoffset={`${2 * Math.PI * 36 * (1 - scorePercent / 100)}`}
                    strokeLinecap="round"
                    transform="rotate(-90 40 40)"
                  />
                  <text
                    x="40"
                    y="40"
                    textAnchor="middle"
                    dy="0.35em"
                    fontSize="18"
                    fontWeight="800"
                    fill="#F59E0B"
                  >
                    {scorePercent}%
                  </text>
                </svg>
              )}
            </div>

            <h2 className={styles.resultsTitle}>
              {scorePercent >= 80
                ? "Luar Biasa! 🎉"
                : scorePercent >= 60
                  ? "Bagus! 👍"
                  : "Perlu Peningkatan 💪"}
            </h2>
            <p className={styles.resultsSubtitle}>
              {scorePercent >= 80
                ? "Anda menunjukkan kesiapan ekspor yang sangat baik di bidang ini!"
                : scorePercent >= 60
                  ? "Anda sudah cukup siap, tapi masih ada area yang perlu ditingkatkan."
                  : "Masih banyak aspek yang perlu dipersiapkan untuk kesiapan ekspor."}
            </p>

            <div className={styles.resultsScore}>
              <div className={styles.resultsStat}>
                <div className={styles.resultsStatValue}>
                  {correctCount}/{totalQuestions}
                </div>
                <div className={styles.resultsStatLabel}>Jawaban Benar</div>
              </div>
              <div className={styles.resultsStat}>
                <div className={styles.resultsStatValue}>{scorePercent}%</div>
                <div className={styles.resultsStatLabel}>Skor</div>
              </div>
            </div>

            <div className={styles.resultsBreakdown}>
              <div className={styles.breakdownItem}>
                <div
                  className={`${styles.breakdownIcon} ${styles.breakdownCorrect}`}
                >
                  <CheckCircle2 size={18} />
                </div>
                <span className={styles.breakdownText}>Jawaban Benar</span>
                <span className={styles.breakdownCount}>{correctCount}</span>
              </div>
              <div className={styles.breakdownItem}>
                <div
                  className={`${styles.breakdownIcon} ${styles.breakdownWrong}`}
                >
                  <XCircle size={18} />
                </div>
                <span className={styles.breakdownText}>Jawaban Salah</span>
                <span className={styles.breakdownCount}>{wrongCount}</span>
              </div>
              {skippedCount > 0 && (
                <div className={styles.breakdownItem}>
                  <div
                    className={`${styles.breakdownIcon} ${styles.breakdownSkipped}`}
                  >
                    <span style={{ fontSize: 14, fontWeight: 700 }}>—</span>
                  </div>
                  <span className={styles.breakdownText}>Dilewati</span>
                  <span className={styles.breakdownCount}>
                    {skippedCount}
                  </span>
                </div>
              )}
            </div>

            <div className={styles.resultsActions}>
              <button
                className="btn-secondary"
                onClick={handleRestart}
                style={{ display: "inline-flex", alignItems: "center", gap: 8 }}
              >
                <RotateCcw size={18} />
                Ulangi Quiz
              </button>
              <Link
                href="/dashboard"
                className="btn-primary"
                style={{ display: "inline-flex", alignItems: "center", gap: 8 }}
              >
                <Home size={18} />
                Dashboard
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Quiz phase
  return (
    <div className={styles.quizPage}>
      {/* Header */}
      <div className={styles.quizHeader}>
        <Link href="/dashboard" className={styles.quizBackBtn}>
          <ArrowLeft size={20} />
        </Link>
        <div className={styles.quizHeaderInfo}>
          <div className={styles.quizHeaderTitle}>
            {category?.icon} {category?.name}
          </div>
          <div className={styles.quizHeaderSub}>Assessment Kesiapan Ekspor</div>
        </div>
        <div className={styles.quizHeaderProgress}>
          {currentIndex + 1}/{totalQuestions}
        </div>
      </div>

      {/* Progress bar */}
      <div className={styles.quizProgressBar}>
        <div
          className={styles.quizProgressFill}
          style={{
            width: `${((currentIndex + 1) / totalQuestions) * 100}%`,
          }}
        />
      </div>

      {/* Body */}
      <div className={styles.quizBody}>
        {/* Category tabs */}
        <div className={styles.quizCategories}>
          {quizCategories.map((cat) => (
            <button
              key={cat.id}
              className={`${styles.quizCategoryChip} ${activeCategory === cat.id ? styles.active : ""}`}
              onClick={() => handleCategoryChange(cat.id)}
            >
              {cat.icon} {cat.name}
            </button>
          ))}
        </div>

        {/* Question */}
        {currentQuestion && (
          <div className={styles.questionCard} key={currentQuestion.id}>
            <div className={styles.questionNumber}>
              Pertanyaan {currentIndex + 1}
            </div>
            <h2 className={styles.questionText}>{currentQuestion.question}</h2>

            <div className={styles.optionsList}>
              {currentQuestion.options.map((opt) => {
                const isSelected = answers[currentQuestion.id] === opt.letter;
                return (
                  <div
                    key={opt.letter}
                    className={`${styles.optionItem} ${isSelected ? styles.selected : ""}`}
                    onClick={() => handleSelectOption(opt.letter)}
                  >
                    <div className={styles.optionLetter}>{opt.letter}</div>
                    <div className={styles.optionText}>{opt.text}</div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Navigation */}
        <div className={styles.quizNav}>
          <button
            className={`${styles.quizNavBtn} ${styles.quizNavBtnPrev}`}
            onClick={handlePrev}
            disabled={currentIndex === 0}
            style={{ opacity: currentIndex === 0 ? 0.4 : 1 }}
          >
            <ChevronLeft size={18} />
            Sebelumnya
          </button>
          <button
            className={`${styles.quizNavBtn} ${styles.quizNavBtnNext}`}
            onClick={handleNext}
            disabled={!answers[currentQuestion?.id]}
          >
            {currentIndex === totalQuestions - 1 ? "Lihat Hasil" : "Selanjutnya"}
            <ArrowRight size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}

export default function QuizPage() {
  return (
    <div className="app-layout">
      <Sidebar />
      <div style={{ flex: 1, width: "100%" }}>
        <Suspense
          fallback={
            <div className={styles.quizPage}>
              <div className={styles.quizLoading}>
                <div className={styles.loadingSpinner}>
                  <div className={styles.spinnerCircle} />
                </div>
                <div className={styles.loadingText}>Memuat Quiz...</div>
              </div>
            </div>
          }
        >
          <QuizContent />
        </Suspense>
        <BottomNav />
      </div>
    </div>
  );
}
