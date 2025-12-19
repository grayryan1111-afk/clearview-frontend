import React from "react";

export default function Clouds() {
  return (
    <div style={styles.wrap}>
      <div style={{ ...styles.cloud, ...styles.c1 }} />
      <div style={{ ...styles.cloud, ...styles.c2 }} />
      <div style={{ ...styles.cloud, ...styles.c3 }} />
    </div>
  );
}

const styles = {
  wrap: {
    position: "fixed",
    inset: 0,
    overflow: "hidden",
    zIndex: 0,
    pointerEvents: "none"
  },

  cloud: {
    position: "absolute",
    top: "20%",
    width: 420,
    height: 140,
    background: "rgba(255,255,255,0.35)",
    borderRadius: 999,
    filter: "blur(18px)",
    animation: "float 60s linear infinite"
  },

  c1: {
    top: "15%",
    left: "-30%",
    animationDuration: "90s"
  },

  c2: {
    top: "45%",
    left: "-40%",
    animationDuration: "120s",
    opacity: 0.25
  },

  c3: {
    top: "70%",
    left: "-35%",
    animationDuration: "150s",
    opacity: 0.2
  }
};
