import styles from "./button.module.scss";
import type { ButtonPropsType } from "./button.atom.types";

export function Button({
  variant = "primary",
  size = "medium",
  loading = false,
  children,
  className,
  disabled,
  ...props
}: ButtonPropsType) {
  return (
    <button
      className={`${styles.button} ${styles[variant]} ${styles[size]} ${
        className || ""
      }`}
      disabled={disabled || loading}
      {...props}
    >
      {loading ? <div className={styles.spinner}></div> : children}
    </button>
  );
}
