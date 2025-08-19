"use client";

import Button from "@/components/atoms/button";
import { LocalStorageKeys } from "@/lib/constants/localstorage-keys.constants";
import { useRouter } from "next/navigation";
import { useCallback, useEffect } from "react";
import styles from "./page.module.scss";

export default function DashboardPage() {
  const router = useRouter();

  const onLogout = useCallback(() => router.push("/auth"), [router]);

  useEffect(() => {
    const userInfo = window.localStorage.getItem(LocalStorageKeys.USER_INFO);
    if (!userInfo) onLogout();
  }, [onLogout]);

  return (
    <div className={styles.container}>
      <div className={styles.welcomeCard}>
        <div className={styles.header}>
          <div className={styles.avatar}>
            <span className={styles.avatarText}>👋</span>
          </div>
          <h1 className={styles.title}>به داشبورد خوش آمدید!</h1>
          <p className={styles.subtitle}>
            شما با موفقیت وارد حساب کاربری خود شدید.
          </p>
        </div>

        <div className={styles.content}>
          <div className={styles.stats}>
            <div className={styles.statCard}>
              <div className={styles.statValue}>۲۴</div>
              <div className={styles.statLabel}>کل پروژه‌ها</div>
            </div>
            <div className={styles.statCard}>
              <div className={styles.statValue}>۱۲</div>
              <div className={styles.statLabel}>تسک‌های فعال</div>
            </div>
            <div className={styles.statCard}>
              <div className={styles.statValue}>۹۸٪</div>
              <div className={styles.statLabel}>نرخ تکمیل</div>
            </div>
          </div>

          <div className={styles.actions}>
            <Button
              variant="primary"
              size="large"
              onClick={() => alert("این قابلیت به زودی اضافه می‌شود!")}
            >
              شروع کنید
            </Button>

            <Button variant="secondary" size="medium" onClick={onLogout}>
              خروج
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
