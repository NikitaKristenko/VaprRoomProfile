"use client"

import { useState, useEffect } from "react"

export default function ProfilePage() {
  const [profilePicture, setProfilePicture] = useState("💨")
  const [name, setName] = useState("Callum Murray")
  const [email, setEmail] = useState("callum@gmail.com")

  useEffect(() => {
    if (typeof window !== "undefined") {
      const p = localStorage.getItem("profilePicture")
      const n = localStorage.getItem("name")
      const e = localStorage.getItem("email")

      setTimeout(() => {
        if (p) setProfilePicture(p)
        if (n) setName(n)
        if (e) setEmail(e)
      }, 0)
    }
  }, [])

  const container = {
    height: "100vh",
    width: "100%",
    backgroundImage: "url('/waves.svg')",
    backgroundColor: "#ffffff",
    backgroundRepeat: "no-repeat",
    backgroundSize: "100% auto",
    backgroundPosition: "top",
    position: "relative",
    overflow: "hidden",
    fontFamily: "sans-serif"
  }

  const wrap = {
    position: "relative",
    zIndex: 10,
    padding: "170px 50px 40px",
    maxWidth: "1200px",
    margin: "0 auto",
    height: "calc(100vh - 170px)",
    display: "flex",
    flexDirection: "column",
    justifyContent: "flex-start"
  }

  const headerCard = {
    backdropFilter: "blur(14px)",
    background: "rgba(255,255,255,0.55)",
    padding: "32px",
    borderRadius: "18px",
    boxShadow: "0 12px 28px rgba(0,0,0,0.16)",
    display: "flex",
    alignItems: "center",
    gap: "26px",
    marginBottom: "40px"
  }

  const avatarStyle = {
    width: 120,
    height: 120,
    borderRadius: "60px",
    background: "rgba(255,255,255,0.65)",
    backdropFilter: "blur(10px)",
    border: "3px solid #1a5720",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    fontSize: "50px",
    color: "#1a5720"
  }

  const grid = {
    display: "grid",
    gridTemplateColumns: "repeat(2, minmax(0,1fr))",
    gap: "26px",
    marginBottom: "40px"
  }

  const tile = {
    backdropFilter: "blur(12px)",
    background: "rgba(255,255,255,0.6)",
    padding: "26px",
    borderRadius: "16px",
    border: "1px solid rgba(0,0,0,0.10)",
    boxShadow: "0 10px 22px rgba(0,0,0,0.12)",
    fontSize: "18px",
    fontWeight: 500,
    color: "#1b1b1b",
    cursor: "pointer",
    transition: "0.25s ease"
  }

  const supportTile = {
    ...tile,
    gridColumn: "1 / span 2"
  }

  const logoutBtn = {
    width: 220,
    padding: "16px",
    background: "rgba(200,40,40,0.8)",
    backdropFilter: "blur(10px)",
    color: "white",
    fontSize: 18,
    fontWeight: 600,
    borderRadius: "14px",
    border: "1px solid rgba(255,255,255,0.4)",
    cursor: "pointer",
    transition: "0.25s ease"
  }

  return (
    <div style={container}>
      <div style={wrap}>
        <h1 style={{ fontSize: 40, fontWeight: 700, color: "#124a18", marginBottom: 30 }}>
          Account
        </h1>

        <div style={headerCard}>
          <div style={avatarStyle}>{profilePicture}</div>

          <div>
            <div style={{ fontSize: 28, fontWeight: 600, marginBottom: 6, color: "#1b5e20" }}>
              {name}
            </div>

            <div style={{ fontSize: 17, color: "#444" }}>
              Loyalty Points: <span style={{ fontWeight: 600 }}>251</span>
            </div>

            <div style={{ fontSize: 15, color: "#333", marginTop: 4 }}>
              {email}
            </div>
          </div>
        </div>

        <div style={grid}>
          <div style={tile} onClick={() => (window.location.href = "/profile-settings")}>
            Profile Settings
          </div>
          <div style={tile} onClick={() => (window.location.href = "/notifications")}>
            Notifications
          </div>
          <div style={tile} onClick={() => (window.location.href = "/app-settings")}>
            App Settings
          </div>
          <div style={tile} onClick={() => (window.location.href = "/past-orders")}>
            Past Orders
          </div>
          <div style={supportTile} onClick={() => (window.location.href = "/support")}>
            Support
          </div>
        </div>

        <button style={logoutBtn}>Logout</button>
      </div>
    </div>
  )
}
