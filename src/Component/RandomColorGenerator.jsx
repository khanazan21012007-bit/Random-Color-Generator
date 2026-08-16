import React, { useState, useEffect } from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const RandomColorGenerator = () => {
  const [colorType, setColorType] = useState("HEX");
  const [color, setColor] = useState("#6366f1");
  const [palette, setPalette] = useState([]);
  const [lockedIndices, setLockedIndices] = useState([]);

  const generateRandomColor = () => {
    if (colorType === "HEX") {
      const hex =
        "#" +
        Math.floor(Math.random() * 16777215)
          .toString(16)
          .padStart(6, "0");
      return hex;
    } else if (colorType === "RGB") {
      const r = Math.floor(Math.random() * 256);
      const g = Math.floor(Math.random() * 256);
      const b = Math.floor(Math.random() * 256);
      return `rgb(${r}, ${g}, ${b})`;
    } else {
      const h = Math.floor(Math.random() * 360);
      const s = Math.floor(Math.random() * 100);
      const l = Math.floor(Math.random() * 100);
      return `hsl(${h}, ${s}%, ${l}%)`;
    }
  };

  const handleGenerateSingle = () => {
    const newColor = generateRandomColor();
    setColor(newColor);
    toast.success(`Generated: ${newColor}`, {
      position: "bottom-right",
      theme: "dark",
      autoClose: 1500,
    });
  };

  const handleGeneratePalette = () => {
    setPalette((prevPalette) => {
      if (prevPalette.length === 0) {
        return Array.from({ length: 5 }, () => generateRandomColor());
      }
      return prevPalette.map((col, idx) =>
        lockedIndices.includes(idx) ? col : generateRandomColor()
      );
    });
    toast.info("Palette Updated!", {
      position: "bottom-right",
      theme: "dark",
      autoClose: 1500,
    });
  };

  const toggleLock = (index) => {
    if (lockedIndices.includes(index)) {
      setLockedIndices(lockedIndices.filter((i) => i !== index));
      toast.info("Color Unlocked", {
        position: "bottom-right",
        theme: "dark",
        autoClose: 1200,
      });
    } else {
      setLockedIndices([...lockedIndices, index]);
      toast.success("Color Locked!", {
        position: "bottom-right",
        theme: "dark",
        autoClose: 1200,
      });
    }
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    toast.success(`Copied ${text} to clipboard!`, {
      position: "bottom-right",
      theme: "dark",
      autoClose: 2000,
    });
  };

  useEffect(() => {
    handleGeneratePalette();
  }, [colorType]);

  return (
    <div style={styles.container}>
      <style>{`
        /* Chrome, Safari, Edge, Opera */
        ::-webkit-scrollbar {
          display: none;
          width: 0px;
          background: transparent;
        }

        /* Firefox */
        * {
          scrollbar-width: none;
        }

        /* IE / Edge Legacy */
        body {
          -ms-overflow-style: none;
        }
      `}</style>

      <ToastContainer />
      <div style={styles.glowBgLeft} />
      <div style={styles.glowBgRight} />
      <header style={styles.header}>
        <h1 style={styles.title}>Color Pro</h1>
        <p style={styles.subtitle}>
          Generate, lock, & extract HEX, RGB, and HSL color palettes in
          real-time
        </p>
      </header>
      <div style={styles.toolbar}>
        <div style={styles.formatGroup}>
          {["HEX", "RGB", "HSL"].map((type) => (
            <button
              key={type}
              style={colorType === type ? styles.activeTabBtn : styles.tabBtn}
              onClick={() => setColorType(type)}
            >
              {type}
            </button>
          ))}
        </div>

        <div style={styles.actionGroup}>
          <button style={styles.btnPrimary} onClick={handleGenerateSingle}>
            🎲 Single Color
          </button>
          <button style={styles.btnSecondary} onClick={handleGeneratePalette}>
            🎨 New Palette
          </button>
        </div>
      </div>
      <div
        style={{
          ...styles.heroCard,
          backgroundColor: color,
        }}
        onClick={() => copyToClipboard(color)}
      >
        <div style={styles.heroOverlay}>
          <span style={styles.heroLabel}>MAIN FEATURED COLOR</span>
          <h2 style={styles.heroValue}>{color}</h2>
          <span style={styles.copyHint}>Click to Copy</span>
        </div>
      </div>
      <div style={styles.paletteGrid}>
        {palette.map((item, index) => {
          const isLocked = lockedIndices.includes(index);
          return (
            <div
              key={index}
              style={{
                ...styles.colorCard,
                backgroundColor: item,
              }}
            >
              <div style={styles.cardOverlay}>
                <button
                  style={isLocked ? styles.lockBtnActive : styles.lockBtn}
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleLock(index);
                  }}
                >
                  {isLocked ? "🔒 Locked" : "🔓 Lock"}
                </button>

                <div
                  style={styles.cardBottom}
                  onClick={() => copyToClipboard(item)}
                >
                  <span style={styles.colorCode}>{item}</span>
                  <span style={styles.copyBadge}>Copy</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
const styles = {
  container: {
    minHeight: "100vh",
    background:
      "radial-gradient(circle at top left, #0d1117 0%, #161b22 50%, #090d16 100%)",
    color: "#e6edf3",
    fontFamily:
      '"Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    padding: "24px 16px",
    boxSizing: "border-box",
    position: "relative",
    overflowX: "hidden",
  },
  glowBgLeft: {
    position: "absolute",
    width: "450px",
    height: "450px",
    borderRadius: "50%",
    background:
      "radial-gradient(circle, rgba(99,102,241,0.12) 0%, rgba(0,0,0,0) 70%)",
    top: "-100px",
    left: "-100px",
    pointerEvents: "none",
  },
  glowBgRight: {
    position: "absolute",
    width: "450px",
    height: "450px",
    borderRadius: "50%",
    background:
      "radial-gradient(circle, rgba(168,85,247,0.12) 0%, rgba(0,0,0,0) 70%)",
    bottom: "-100px",
    right: "-100px",
    pointerEvents: "none",
  },
  header: {
    textAlign: "center",
    marginBottom: "20px",
  },
  title: {
    fontSize: "2.2rem",
    fontWeight: "800",
    margin: "0 0 6px 0",
    background: "linear-gradient(90deg, #818cf8 0%, #c084fc 100%)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
  },
  subtitle: {
    color: "#94a3b8",
    fontSize: "0.92rem",
    margin: 0,
  },
  toolbar: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    flexWrap: "wrap",
    gap: "12px",
    maxWidth: "1200px",
    margin: "0 auto 20px auto",
    background: "rgba(22, 27, 34, 0.7)",
    padding: "10px 16px",
    borderRadius: "14px",
    border: "1px solid rgba(255, 255, 255, 0.08)",
    backdropFilter: "blur(10px)",
  },
  formatGroup: {
    display: "flex",
    gap: "6px",
    background: "rgba(0, 0, 0, 0.3)",
    padding: "4px",
    borderRadius: "10px",
  },
  tabBtn: {
    background: "transparent",
    color: "#94a3b8",
    border: "none",
    padding: "6px 14px",
    borderRadius: "7px",
    cursor: "pointer",
    fontSize: "0.82rem",
    fontWeight: "600",
    transition: "all 0.2s",
  },
  activeTabBtn: {
    background: "#6366f1",
    color: "#ffffff",
    border: "none",
    padding: "6px 14px",
    borderRadius: "7px",
    cursor: "pointer",
    fontSize: "0.82rem",
    fontWeight: "600",
    boxShadow: "0 2px 8px rgba(99, 102, 241, 0.4)",
  },
  actionGroup: {
    display: "flex",
    gap: "8px",
    flexWrap: "wrap",
  },
  btnPrimary: {
    background: "linear-gradient(135deg, #6366f1 0%, #4f46e5 100%)",
    color: "#ffffff",
    border: "none",
    padding: "8px 16px",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: "600",
    fontSize: "0.85rem",
    boxShadow: "0 4px 12px rgba(99, 102, 241, 0.25)",
  },
  btnSecondary: {
    background: "rgba(255, 255, 255, 0.06)",
    color: "#e2e8f0",
    border: "1px solid rgba(255, 255, 255, 0.12)",
    padding: "8px 16px",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: "600",
    fontSize: "0.85rem",
  },
  heroCard: {
    maxWidth: "1200px",
    height: "160px",
    margin: "0 auto 24px auto",
    borderRadius: "20px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    cursor: "pointer",
    boxShadow: "0 12px 32px rgba(0, 0, 0, 0.4)",
    border: "1px solid rgba(255, 255, 255, 0.15)",
    transition: "transform 0.2s ease",
  },
  heroOverlay: {
    background: "rgba(0, 0, 0, 0.4)",
    backdropFilter: "blur(8px)",
    padding: "16px 32px",
    borderRadius: "14px",
    textAlign: "center",
    border: "1px solid rgba(255, 255, 255, 0.1)",
  },
  heroLabel: {
    fontSize: "0.72rem",
    letterSpacing: "0.1em",
    color: "#94a3b8",
    fontWeight: "700",
  },
  heroValue: {
    fontSize: "1.8rem",
    margin: "4px 0",
    fontWeight: "800",
    color: "#ffffff",
  },
  copyHint: {
    fontSize: "0.75rem",
    color: "#cbd5e1",
  },
  paletteGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
    gap: "16px",
    maxWidth: "1200px",
    margin: "0 auto",
  },
  colorCard: {
    height: "240px",
    borderRadius: "16px",
    position: "relative",
    overflow: "hidden",
    boxShadow: "0 10px 25px rgba(0,0,0,0.3)",
    border: "1px solid rgba(255, 255, 255, 0.1)",
    transition: "transform 0.2s ease",
  },
  cardOverlay: {
    position: "absolute",
    inset: 0,
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
    padding: "12px",
    background:
      "linear-gradient(to bottom, rgba(0,0,0,0.3) 0%, transparent 40%, rgba(0,0,0,0.6) 100%)",
  },
  lockBtn: {
    alignSelf: "flex-end",
    background: "rgba(0, 0, 0, 0.5)",
    color: "#ffffff",
    border: "1px solid rgba(255, 255, 255, 0.2)",
    padding: "4px 10px",
    borderRadius: "8px",
    cursor: "pointer",
    fontSize: "0.75rem",
    fontWeight: "600",
    backdropFilter: "blur(4px)",
  },
  lockBtnActive: {
    alignSelf: "flex-end",
    background: "#ef4444",
    color: "#ffffff",
    border: "none",
    padding: "4px 10px",
    borderRadius: "8px",
    cursor: "pointer",
    fontSize: "0.75rem",
    fontWeight: "600",
    boxShadow: "0 2px 8px rgba(239, 68, 68, 0.4)",
  },
  cardBottom: {
    background: "rgba(0, 0, 0, 0.65)",
    backdropFilter: "blur(8px)",
    padding: "10px 12px",
    borderRadius: "10px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    cursor: "pointer",
    border: "1px solid rgba(255, 255, 255, 0.1)",
  },
  colorCode: {
    fontSize: "0.88rem",
    fontWeight: "700",
    color: "#ffffff",
  },
  copyBadge: {
    fontSize: "0.7rem",
    color: "#818cf8",
    fontWeight: "600",
  },
};

export default RandomColorGenerator;
