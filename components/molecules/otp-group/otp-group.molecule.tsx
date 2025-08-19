"use client";
import React, { useState, useRef, useEffect } from "react";
import styles from "./otp-group.module.scss";
import type { OTPGroupPropsType } from "./otp-group.molecule.types";

export function OTPGroup({
  length = 6,
  onComplete,
  onChange,
  error,
}: OTPGroupPropsType) {
  const [values, setValues] = useState<string[]>(Array(length).fill(""));
  const [hasSubmitted, setHasSubmitted] = useState(false);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  // Reset hasSubmitted when error changes (either cleared or new error)
  useEffect(() => {
    if (error) {
      setHasSubmitted(false);
      // Clear the values when there's an error
      setValues(Array(length).fill(""));
      // Focus the first input
      inputRefs.current[0]?.focus();
    }
  }, [error, length]);

  useEffect(() => {
    const code = values.join("");
    if (code.length === length && !hasSubmitted && !error) {
      setHasSubmitted(true);
      onComplete(code);
    }
  }, [values, length, onComplete, hasSubmitted, error]);

  const handleChange = (index: number, value: string) => {
    if (value.length > 1) return;

    // Call onChange callback to clear errors
    onChange?.();

    const newValues = [...values];
    newValues[index] = value;
    setValues(newValues);

    // Auto-focus next input
    if (value && index < length - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === "Backspace" && !values[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e: React.ClipboardEvent) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData("text").slice(0, length);
    const newValues = Array(length).fill("");

    for (let i = 0; i < pastedData.length; i++) {
      newValues[i] = pastedData[i];
    }

    setValues(newValues);
    inputRefs.current[Math.min(pastedData.length, length - 1)]?.focus();
  };

  return (
    <div className={styles.container}>
      <label className={styles.label}>کد ۶ رقمی را وارد کنید</label>
      <div className={styles.otpContainer} dir="ltr">
        {Array.from({ length }).map((_, index) => (
          <input
            key={index}
            ref={(el) => {
              inputRefs.current[index] = el;
            }}
            type="text"
            inputMode="numeric"
            pattern="[0-9]*"
            maxLength={1}
            value={values[index]}
            onChange={(e) => handleChange(index, e.target.value)}
            onKeyDown={(e) => handleKeyDown(index, e)}
            onPaste={handlePaste}
            className={`${styles.otpInput} ${
              values[index] ? styles.filled : ""
            } ${error ? styles.error : ""}`}
          />
        ))}
      </div>
      {error && <span className={styles.errorText}>{error}</span>}
    </div>
  );
}
