"use client"

import { useState, useEffect } from "react"
import Back from "../Back"

export default function ProfileSettings() {
  const presetPictures = ["💨", "🌀", "🔥", "☁️", "💥", "🌬️"]

  const [profilePicture, setProfilePicture] = useState("💨")
  const [name, setName] = useState("Callum Murray")
  const [email, setEmail] = useState("callum@gmail.com")
  const [phone, setPhone] = useState("123-456-7890")
  const [address, setAddress] = useState("123 Street Street")
  const [pending, setPending] = useState(null)

  useEffect(() => {
    if (typeof window !== "undefined") {
      const p = localStorage.getItem("profilePicture")
      const n = localStorage.getItem("name")
      const e = localStorage.getItem("email")
      const ph = localStorage.getItem("phone")
      const a = localStorage.getItem("address")

      setTimeout(() => {
        if (p) setProfilePicture(p)
        if (n) setName(n)
        if (e) setEmail(e)
        if (ph) setPhone(ph)
        if (a) setAddress(a)
      }, 0)
    }
  }, [])

  const container = {
    minHeight: "100vh",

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
    background: "rgba(255,255,255,0.65)",
    padding: "22px",
    borderRadius: "16px",
    border: "1px solid rgba(0,0,0,0.1)",
    boxShadow: "0 12px 28px rgba(0,0,0,0.15)",
    marginBottom: "30px",
    color: "#1b1b1b",
    fontSize: 18
  }

  const input = {
    width: "100%",
    padding: "14px",
    borderRadius: "10px",
    border: "1px solid rgba(0,0,0,0.2)",
    fontSize: 16,
    marginTop: "8px"
  }

  const avatarRow = {
    display: "flex",
    gap: "12px",
    marginTop: "12px"
  }

  const avatarOption = (active) => ({
    width: 60,
    height: 60,
    borderRadius: "50%",
    background: active ? "rgba(0,0,0,0.1)" : "rgba(255,255,255,0.4)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    fontSize: 32,
    cursor: "pointer",
    border: active ? "2px solid #1a5720" : "2px solid transparent",
    transition: "0.2s"
  })

  const saveBtn = {
    width: 200,
    padding: "14px",
    background: "#1a5720",
    color: "white",
    fontSize: 18,
    fontWeight: 600,
    borderRadius: "12px",
    cursor: "pointer",
    border: "none",
    marginTop: "20px"
  }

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

  const confirmBox = {
    background: "white",
    padding: "30px",
    borderRadius: "14px",
    width: "340px",
    textAlign: "center",
    fontSize: 18,
    color: "#1a1a1a"
  }

  const confirmBtn = {
    padding: "12px 20px",
    background: "#1a5720",
    color: "white",
    borderRadius: "8px",
    border: "none",
    cursor: "pointer",
    fontSize: 16,
    marginTop: "18px"
  }

  const cancelBtn = {
    padding: "12px 20px",
    background: "gray",
    color: "white",
    borderRadius: "8px",
    border: "none",
    cursor: "pointer",
    fontSize: 16,
    marginTop: "18px",
    marginLeft: "10px"
  }

  function readable(field) {
    if (field === "profilePicture") return "Profile Picture"
    if (field === "name") return "Name"
    if (field === "email") return "Email"
    if (field === "phone") return "Phone Number"
    if (field === "address") return "Address"
    return ""
  }

  function requestSave(field) {
    setPending(field)
  }

  function confirmSave() {
    if (pending === "profilePicture") localStorage.setItem("profilePicture", profilePicture)
    if (pending === "name") localStorage.setItem("name", name)
    if (pending === "email") localStorage.setItem("email", email)
    if (pending === "phone") localStorage.setItem("phone", phone)
    if (pending === "address") localStorage.setItem("address", address)
    setPending(null)
  }

  return (
    <div style={container}>
      <Back />
      <div style={wrap}>
        <h1 style={{ fontSize: 40, fontWeight: 700, color: "#124a18", marginBottom: 30 }}>
          Profile Settings
        </h1>

        <div style={card}>
          <div style={{ fontSize: 20, fontWeight: 600 }}>Profile Picture</div>
          <div style={avatarRow}>
            {presetPictures.map((p) => (
              <div
                key={p}
                style={avatarOption(p === profilePicture)}
                onClick={() => setProfilePicture(p)}
              >
                {p}
              </div>
            ))}
          </div>
          <button style={saveBtn} onClick={() => requestSave("profilePicture")}>
            Save Picture
          </button>
        </div>

        <div style={card}>
          <div>Name</div>
          <input style={input} value={name} onChange={(e) => setName(e.target.value)} />
          <button style={saveBtn} onClick={() => requestSave("name")}>
            Save Name
          </button>
        </div>

        <div style={card}>
          <div>Email</div>
          <input style={input} value={email} onChange={(e) => setEmail(e.target.value)} />
          <button style={saveBtn} onClick={() => requestSave("email")}>
            Save Email
          </button>
        </div>

        <div style={card}>
          <div>Phone Number</div>
          <input style={input} value={phone} onChange={(e) => setPhone(e.target.value)} />
          <button style={saveBtn} onClick={() => requestSave("phone")}>
            Save Phone
          </button>
        </div>

        <div style={card}>
          <div>Address</div>
          <input style={input} value={address} onChange={(e) => setAddress(e.target.value)} />
          <button style={saveBtn} onClick={() => requestSave("address")}>
            Save Address
          </button>
        </div>
      </div>

      {pending && (
        <div style={overlay}>
          <div style={confirmBox}>
            Are you sure you want to save changes to {readable(pending)}?
            <br />
            <button style={confirmBtn} onClick={confirmSave}>Yes</button>
            <button style={cancelBtn} onClick={() => setPending(null)}>No</button>
          </div>
        </div>
      )}
    </div>
  )
}
