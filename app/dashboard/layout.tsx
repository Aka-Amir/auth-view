import React from "react";
import styles from "./layout.module.scss";

interface DashboardTemplateProps {
  children: React.ReactNode;
}

export default function DashboardTemplate({
  children,
}: DashboardTemplateProps) {
  return (
    <div className={styles.container}>
      <div className={styles.background}>
        <div className={styles.gradient1}></div>
        <div className={styles.gradient2}></div>
      </div>

      <div className={styles.content}>{children}</div>
    </div>
  );
}
