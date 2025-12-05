"use client"

import Back from "../Back"
import { useSearchParams } from "next/navigation"
import { useState, useEffect } from "react"
import Image from "next/image"

export default function OrderDetails() {
  const params = useSearchParams()
  const id = params.get("id")
  const [order, setOrder] = useState(null)

  useEffect(() => {
    if (typeof window !== "undefined" && id) {
      const saved = localStorage.getItem("pastOrders")
      setTimeout(() => {
        if (saved) {
          const arr = JSON.parse(saved)
          const found = arr.find(o => o.id.toString() === id)
          setOrder(found || null)
        }
      }, 0)
    }
  }, [id])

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
    color: "#1b1b1b"
  }

  const row = {
    display: "flex",
    alignItems: "center",
    gap: "14px",
    marginTop: "14px"
  }

  const imgWrap = {
    width: 70,
    height: 70,
    borderRadius: "12px",
    overflow: "hidden",
    background: "white",
    border: "1px solid rgba(0,0,0,0.15)",
    position: "relative"
  }

  return (
    <div style={container}>
      <Back />
      <div style={wrap}>
        <h1 style={{ fontSize: 40, fontWeight: 700, color: "#124a18", marginBottom: 20 }}>
          Order Details #{id}
        </h1>

        {order && (
          <div style={card}>
            <div style={{ fontSize: 15 }}>Status: {order.status}</div>

            <div style={{ fontSize: 15, fontWeight: 600, color: "#124a18", marginTop: 6 }}>
              +{order.points} Loyalty Points Earned
            </div>

            {order.items.map((i, idx) => (
              <div key={idx} style={row}>
                <div style={imgWrap}>
                  <Image src={i.img} alt="" fill style={{ objectFit: "cover" }} />
                </div>
                <div style={{ fontSize: 17 }}>{i.name}</div>
              </div>
            ))}

            <div style={{ marginTop: 12, fontSize: 16, fontWeight: 600, color: "#124a18" }}>
              Total: ${order.total} CAD
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
