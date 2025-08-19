import React, { forwardRef } from "react";
import type { InputPropsType } from "./input.atom.types";
import styles from "./input.module.scss";

export const Input = forwardRef<HTMLInputElement, InputPropsType>(
  function Input(
    {
      label,
      error,
      variant = "default",
      hint,
      labelAction,
      className,
      id,
      ...props
    },
    ref
  ) {
    const inputId = id || `input-${Math.random().toString(36).substring(2, 9)}`;

    return (
      <div className={`${styles.container} ${className || ""}`}>
        {label && (
          <div className={styles.labelWrapper}>
            <label className={styles.label} htmlFor={inputId}>
              {label}
              {props.required && <span className={styles.required}>*</span>}
            </label>
            {labelAction && (
              <div className={styles.labelAction}>{labelAction}</div>
            )}
          </div>
        )}
        {hint && !error && <span className={styles.hint}>{hint}</span>}
        <input
          ref={ref}
          id={inputId}
          className={`${styles.input} ${variant === "otp" ? styles.otp : ""} ${
            error ? styles.error : ""
          }`}
          {...props}
        />
        {error && <span className={styles.errorText}>{error}</span>}
      </div>
    );
  }
);
