"use client";

export default function Back() {
  const base = {
    width: "56px",
    height: "56px",
    borderRadius: "50%",
    background: "radial-gradient(circle at 30% 30%, #ffffffee, #e7e7e7dd)",
    boxShadow: "0 8px 24px rgba(0,0,0,0.18)",
    backdropFilter: "blur(12px)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    cursor: "pointer",
    transition: "0.25s ease",
    position: "absolute",
    top: "110px",
    left: "200px",
    fontSize: "32px",
    color: "#333",
    userSelect: "none",
    transform: "scale(1)"
  };

  const hover = {
    transform: "scale(1.08) translateX(-4px)",
    boxShadow: "0 12px 30px rgba(0,0,0,0.24)"
  };

  return (
    <div
      style={base}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = hover.transform;
        e.currentTarget.style.boxShadow = hover.boxShadow;
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = base.transform;
        e.currentTarget.style.boxShadow = base.boxShadow;
      }}
      onClick={() => (window.location.href = "/")}
    >
      {"<"}
    </div>
  );
}
