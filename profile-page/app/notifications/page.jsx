"use client"
import { useState, useEffect } from "react"
import Back from "../Back"

export default function Notifications() {
  const [items, setItems] = useState([])

  const defaults = [
    {
      id: 1,
      type: "points",
      title: "Thank you for purchasing!",
      msg: "You earned 25 loyalty points.",
      icon: "🔥"
    },
    {
      id: 2,
      type: "gift",
      title: "Convert Loyalty Points",
      msg: "Convert 250 LP into a $25 gift card.",
      icon: "🎁"
    },
    {
      id: 3,
      type: "message",
      title: "New Message",
      msg: "Support replied to your request.",
      icon: "✉️"
    },
    {
      id: 4,
      type: "ad",
      title: "New Vape Juice Sale",
      msg: "20% OFF all fruit flavors today only.",
      icon: "💨"
    }
  ]

  useEffect(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("notifications")
      setTimeout(() => {
        if (saved) setItems(JSON.parse(saved))
        else {
          setItems(defaults)
          localStorage.setItem("notifications", JSON.stringify(defaults))
        }
      }, 0)
    }
  })

  function remove(id) {
    const next = items.filter((n) => n.id !== id)
    setItems(next)
    localStorage.setItem("notifications", JSON.stringify(next))
  }

  function clearAll() {
    setItems([])
    localStorage.setItem("notifications", "[]")
  }

  function restore() {
    setItems(defaults)
    localStorage.setItem("notifications", JSON.stringify(defaults))
  }

  const container = {
    height: "100vh",
    width: "100%",
    backgroundImage: "url('/waves.svg')",
    backgroundColor: "#ffffff",
    backgroundRepeat: "no-repeat",
    backgroundSize: "100% auto",
    backgroundPosition: "top",
    overflow: "hidden",
    fontFamily: "sans-serif"
  }

  const wrap = {
    padding: "170px 50px 40px",
    maxWidth: "900px",
    margin: "0 auto"
  }

  const card = {
    backdropFilter: "blur(14px)",
    background: "rgba(255,255,255,0.55)",
    padding: "26px",
    borderRadius: "18px",
    border: "1px solid rgba(0,0,0,0.07)",
    boxShadow: "0 12px 28px rgba(0,0,0,0.16)",
    marginTop: "22px",
    color: "#1b1b1b",
    position: "relative",
    display: "flex",
    flexDirection: "column",
    gap: "6px"
  }

  const closeX = {
    position: "absolute",
    right: "16px",
    top: "14px",
    fontSize: "20px",
    cursor: "pointer",
    color: "#222"
  }

  const convertBtn = {
    background: "#1a5720",
    color: "white",
    padding: "12px 18px",
    borderRadius: "12px",
    fontSize: "16px",
    fontWeight: 600,
    border: "none",
    marginTop: "10px",
    cursor: "pointer",
    width: "180px"
  }

  const clearBtn = {
    background: "rgba(200,40,40,0.85)",
    color: "white",
    padding: "14px 20px",
    borderRadius: "14px",
    fontSize: "18px",
    fontWeight: 600,
    border: "none",
    cursor: "pointer",
    marginTop: "35px",
    marginRight: "20px"
  }

  const restoreBtn = {
    background: "#124a18",
    color: "white",
    padding: "14px 20px",
    borderRadius: "14px",
    fontSize: "18px",
    fontWeight: 600,
    border: "none",
    cursor: "pointer",
    marginTop: "35px"
  }

  const row = {
    display: "flex",
    gap: "20px"
  }

  return (
    <div style={container}>
      <Back />
      <div style={wrap}>
        <h1 style={{ fontSize: 40, fontWeight: 700, color: "#124a18", marginBottom: 10 }}>
          Notifications
        </h1>

        {items.map((n) => (
          <div key={n.id} style={card}>
            <div style={closeX} onClick={() => remove(n.id)}>×</div>

            <div style={{ fontSize: 24, fontWeight: 700, color: "#124a18" }}>
              {n.icon} {n.title}
            </div>

            <div style={{ fontSize: 17, color: "#333" }}>
              {n.msg}
            </div>

            {n.type === "gift" && (
              <button style={convertBtn}>Convert Points</button>
            )}
          </div>
        ))}

        <div style={row}>
          {items.length > 0 && (
            <button style={clearBtn} onClick={clearAll}>Clear All</button>
          )}

          <button style={restoreBtn} onClick={restore}>Restore Notifications</button>
        </div>
      </div>
    </div>
  )
}
