"use client"
import { useState, useEffect } from "react"
import Back from "../Back"

export default function AppSettings() {
  const [dark, setDark] = useState(false)
  const [emailNotify, setEmailNotify] = useState(true)
  const [smsNotify, setSmsNotify] = useState(false)
  const [appNotify, setAppNotify] = useState(true)
  const [popup, setPopup] = useState("")

  useEffect(() => {
    if (typeof window !== "undefined") {
      const d = localStorage.getItem("dark")
      const e = localStorage.getItem("emailNotify")
      const s = localStorage.getItem("smsNotify")
      const a = localStorage.getItem("appNotify")

      setTimeout(() => {
        if (d) setDark(d === "true")
        if (e) setEmailNotify(e === "true")
        if (s) setSmsNotify(s === "true")
        if (a) setAppNotify(a === "true")
      }, 0)
    }
  }, [])

  const email = typeof window !== "undefined" ? localStorage.getItem("email") || "your email" : "your email"
  const phone = typeof window !== "undefined" ? localStorage.getItem("phone") || "your phone number" : "your phone number"

  function toggleDark() {
    const v = !dark
    setDark(v)
    localStorage.setItem("dark", v.toString())
  }

  function toggleEmailNotify() {
    const v = !emailNotify
    setEmailNotify(v)
    localStorage.setItem("emailNotify", v.toString())
    if (v) setPopup(`You will now receive email notifications on ${email}`)
  }

  function toggleSmsNotify() {
    const v = !smsNotify
    setSmsNotify(v)
    localStorage.setItem("smsNotify", v.toString())
    if (v) setPopup(`You will now receive SMS notifications at ${phone}`)
  }

  function toggleAppNotify() {
    const v = !appNotify
    setAppNotify(v)
    localStorage.setItem("appNotify", v.toString())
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
    marginTop: "30px",
    color: "#1b1b1b",
    display: "flex",
    flexDirection: "column",
    gap: "20px",
    fontSize: 20,
    fontWeight: 600
  }

  const toggleRow = {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    fontSize: 18
  }

  const toggleBtn = {
    width: 70,
    height: 36,
    borderRadius: 18,
    background: "rgba(0,0,0,0.2)",
    position: "relative",
    cursor: "pointer"
  }

  const knob = (active) => ({
    width: 32,
    height: 32,
    borderRadius: 16,
    background: active ? "#1a5720" : "#ffffff",
    position: "absolute",
    top: 2,
    left: active ? 36 : 2,
    transition: "0.25s"
  })

  const overlay = {
    position: "fixed",
    top: 0,
    left: 0,
    width: "100vw",
    height: "100vh",
    background: "rgba(0,0,0,0.45)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 999
  }

  const popupBox = {
    background: "white",
    padding: "28px",
    borderRadius: "16px",
    width: "340px",
    textAlign: "center",
    fontSize: 18,
    color: "#1a1a1a"
  }

  const popupBtn = {
    marginTop: "18px",
    padding: "12px 18px",
    background: "#1a5720",
    color: "white",
    borderRadius: "10px",
    border: "none",
    fontSize: 16,
    cursor: "pointer"
  }

  return (
    <div style={container}>
      <Back />
      <div style={wrap}>
        <h1 style={{ fontSize: 40, fontWeight: 700, color: "#124a18", marginBottom: 20 }}>
          App Settings
        </h1>

        <div style={card}>
          <div style={toggleRow}>
            <span>Dark Mode</span>
            <div style={toggleBtn} onClick={toggleDark}>
              <div style={knob(dark)}></div>
            </div>
          </div>

          <div style={toggleRow}>
            <span>Email Notifications</span>
            <div style={toggleBtn} onClick={toggleEmailNotify}>
              <div style={knob(emailNotify)}></div>
            </div>
          </div>

          <div style={toggleRow}>
            <span>SMS Notifications</span>
            <div style={toggleBtn} onClick={toggleSmsNotify}>
              <div style={knob(smsNotify)}></div>
            </div>
          </div>

          <div style={toggleRow}>
            <span>App Push Notifications</span>
            <div style={toggleBtn} onClick={toggleAppNotify}>
              <div style={knob(appNotify)}></div>
            </div>
          </div>
        </div>
      </div>

      {popup && (
        <div style={overlay}>
          <div style={popupBox}>
            {popup}
            <button style={popupBtn} onClick={() => setPopup("")}>OK</button>
          </div>
        </div>
      )}
    </div>
  )
}
