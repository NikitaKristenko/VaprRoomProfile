"use client"
import { useState } from "react"
import Back from "../Back"

export default function Support() {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [phone, setPhone] = useState("")
  const [subject, setSubject] = useState("")
  const [message, setMessage] = useState("")
  const [sent, setSent] = useState(false)

  const container = {
    minHeight: "100vh",
    width: "100%",
    backgroundImage: "url('/waves.svg')",
    backgroundColor: "#ffffff",
    backgroundRepeat: "no-repeat",
    backgroundSize: "100% auto",
    backgroundPosition: "top",
    overflowY: "auto",
    fontFamily: "sans-serif"
  }

  const wrap = {
    padding: "170px 50px 40px",
    maxWidth: "900px",
    margin: "0 auto",
    position: "relative"
  }

  const card = {
    backdropFilter: "blur(14px)",
    background: "rgba(255,255,255,0.65)",
    padding: "26px",
    borderRadius: "18px",
    border: "1px solid rgba(0,0,0,0.07)",
    boxShadow: "0 12px 28px rgba(0,0,0,0.16)",
    fontSize: "18px",
    fontWeight: 500,
    color: "#1b1b1b",
    marginBottom: "50px"
  }

  const sectionTitle = {
    fontSize: 26,
    fontWeight: 700,
    marginBottom: 14,
    color: "#124a18"
  }

  const faqItem = {
    marginBottom: 20
  }

  const input = {
    width: "100%",
    padding: "14px",
    borderRadius: "10px",
    border: "1px solid rgba(0,0,0,0.25)",
    fontSize: 16,
    marginTop: 6,
    marginBottom: 14
  }

  const textarea = {
    width: "100%",
    height: "120px",
    padding: "14px",
    borderRadius: "10px",
    border: "1px solid rgba(0,0,0,0.25)",
    fontSize: 16,
    marginTop: 6,
    marginBottom: 14,
    resize: "none"
  }

  const sendBtn = {
    width: 160,
    padding: "14px",
    background: "#1a5720",
    color: "white",
    borderRadius: "12px",
    fontSize: 18,
    fontWeight: 600,
    cursor: "pointer",
    border: "none",
    marginTop: 10
  }

  const popupOverlay = {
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

  function handleSend() {
    setSent(true)
    setName("")
    setEmail("")
    setPhone("")
    setSubject("")
    setMessage("")
  }

  return (
    <div style={container}>
      <Back />

      <div style={wrap}>
        <h1 style={{ fontSize: 40, fontWeight: 700, color: "#124a18", marginBottom: 30 }}>
          Support
        </h1>

        <div style={card}>
          <div style={sectionTitle}>About Us</div>
          <div style={{ marginBottom: 20 }}>
            The Vapr Room is your trusted local vape shop in Edmonton & area, as well as your
            go-to online shop across Canada. We aim to help as many people as possible eliminate
            the harmful effects of tobacco. We currently operate multiple locations across Edmonton
            and Sherwood Park.
          </div>

          <div style={sectionTitle}>FAQ</div>

          <div style={faqItem}>
            <b>What is the difference between Salt Nicotine and Freebase?</b><br />
            Salt absorbs faster and is ideal for higher nicotine needs. Freebase produces larger clouds
            and suits lower nicotine intake.
          </div>

          <div style={faqItem}>
            <b>What is Vape Juice Made Of?</b><br />
            Propylene Glycol, Vegetable Glycerin, Nicotine, Flavouring.
          </div>

          <div style={faqItem}>
            <b>Is vaping less harmful than smoking?</b><br />
            Yes, vaping removes tar and carbon monoxide found in cigarettes.
          </div>

          <div style={faqItem}>
            <b>Returns & Refunds</b><br />
            30-day warranty for manufacturer defects. Certain items are final sale.
          </div>

          <div style={faqItem}>
            <b>Age Verification</b><br />
            You must be legal age. ID check required on delivery.
          </div>

          <div style={faqItem}>
            <b>Shipping</b><br />
            Free shipping over $75. Same-day delivery available in select areas.
          </div>

          <div style={sectionTitle}>Contact Us</div>

          <input style={input} placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} />
          <input style={input} placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
          <input style={input} placeholder="Telephone" value={phone} onChange={(e) => setPhone(e.target.value)} />
          <input style={input} placeholder="Subject" value={subject} onChange={(e) => setSubject(e.target.value)} />
          <textarea style={textarea} placeholder="Message" value={message} onChange={(e) => setMessage(e.target.value)} />

          <button style={sendBtn} onClick={handleSend}>Send</button>
        </div>
      </div>

      {sent && (
        <div style={popupOverlay}>
          <div style={popupBox}>
            Your message has been sent.
            <button style={popupBtn} onClick={() => setSent(false)}>OK</button>
          </div>
        </div>
      )}
    </div>
  )
}
