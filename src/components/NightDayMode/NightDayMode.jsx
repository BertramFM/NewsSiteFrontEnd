import React from "react";
import styles from "./nightDayMode.module.css";

function Toggle({ toggled, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label="Skift mellem lyst og mørkt tema"
      aria-pressed={toggled}
      className={`${styles.toggle} ${toggled ? styles.night : ""}`}
    >
      <span className={styles.notch} />
    </button>
  );
}

export default Toggle;
