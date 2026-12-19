import React from "react";
import styles from "./nightDayMode.module.css";

function Toggle({ toggled, onClick }) {
  return (
    <div
      onClick={onClick}
      className={`${styles.toggle} ${toggled ? styles.night : ""}`}
    >
      <div className={styles.notch} />
    </div>
  );
}

export default Toggle;
