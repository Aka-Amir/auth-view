import React from "react";
import styles from "./form-group.module.scss";
import type { FormGroupPropsType } from "./form-group.molecule.types";

export function FormGroup({ children, className }: FormGroupPropsType) {
  return (
    <div className={`${styles.formGroup} ${className || ""}`}>{children}</div>
  );
}
