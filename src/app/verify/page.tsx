"use client";

import React, { useState, useRef } from "react";
import { ShieldCheck } from "lucide-react";
import styles from "@/styles/auth.module.css";

export default function VerifyPage() {
  const [pin, setPin] = useState(["", "", "", ""]);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  const handleChange = (index: number, value: string) => {
    if (!/^\d*$/.test(value)) return;

    const newPin = [...pin];
    newPin[index] = value.slice(-1);
    setPin(newPin);

    // Auto-focus next
    if (value && index < 3) {
      inputRefs.current[index + 1]?.focus();
    }

    // Auto submit when all filled
    if (newPin.every((d) => d !== "")) {
      setTimeout(() => {
        window.location.href = "/dashboard";
      }, 800);
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === "Backspace" && !pin[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  return (
    <div className={styles.verifyContainer}>
      <div className={styles.verifyCard}>
        <div className={styles.verifyIcon}>
          <ShieldCheck size={32} />
        </div>

        <h1 className={styles.verifyTitle}>Verifikasi Kode</h1>
        <p className={styles.verifySubtitle}>
          Kami telah mengirimkan kode 4 digit ke email Anda.
          <br />
          Masukkan kode tersebut di bawah ini.
        </p>

        <div className={styles.pinInputs}>
          {pin.map((digit, index) => (
            <input
              key={index}
              ref={(el) => {
                inputRefs.current[index] = el;
              }}
              type="text"
              inputMode="numeric"
              maxLength={1}
              className={styles.pinInput}
              value={digit}
              onChange={(e) => handleChange(index, e.target.value)}
              onKeyDown={(e) => handleKeyDown(index, e)}
              autoFocus={index === 0}
            />
          ))}
        </div>

        <button
          className={styles.authSubmitBtn}
          onClick={() => (window.location.href = "/dashboard")}
          style={{ maxWidth: "100%" }}
        >
          Verifikasi
        </button>

        <p className={styles.verifyResend}>
          Tidak menerima kode?{" "}
          <span className={styles.verifyResendLink}>Kirim ulang</span>
        </p>
      </div>
    </div>
  );
}
