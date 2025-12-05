"use client"
import Back from "../Back"
import { useState, useEffect } from "react"
import Image from "next/image"
import { useRouter } from "next/navigation"

export default function PastOrders() {
  const router = useRouter()
  const [orders, setOrders] = useState([])

  useEffect(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("pastOrders")
      setTimeout(() => {
        if (saved) {
          setOrders(JSON.parse(saved))
        } else {
          const initial = [
            {
              id: 1123,
              total: "34.98",
              status: "Delivered",
              points: 30,
              items: [
                {
                  name: "GCore Vape GT 40K Disposable (Grape)",
                  img: "/grape.webp"
                }
              ]
            },
            {
              id: 7644,
              total: "27.98",
              status: "Delivered",
              points: 20,
              items: [
                {
                  name: "Flavour Burst X 40K Disposable Pod (Peach Grape)",
                  img: "/peach.webp"
                }
              ]
            },
            {
              id: 5531,
              total: "25.98",
              status: "Delivered",
              points: 18,
              items: [
                {
                  name: "Envi Drip'n X Fasta Blast Dispo",
                  img: "/turbo.webp"
                }
              ]
            }
          ]
          setOrders(initial)
          localStorage.setItem("pastOrders", JSON.stringify(initial))
        }
      }, 0)
    }
  }, [])

  const buyAgain = (itemName) => {
    router.push(`/shop?item=${encodeURIComponent(itemName)}`)
  }

  const viewOrder = (orderId) => {
    router.push(`/order-details?id=${orderId}`)
  }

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

  const orderCard = {
    backdropFilter: "blur(14px)",
    background: "rgba(255,255,255,0.55)",
    padding: "26px",
    borderRadius: "18px",
    border: "1px solid rgba(0,0,0,0.07)",
    boxShadow: "0 12px 28px rgba(0,0,0,0.16)",
    marginBottom: "30px",
    color: "#1b1b1b"
  }

  const itemRow = {
    display: "flex",
    alignItems: "center",
    gap: "14px",
    marginTop: "14px"
  }

  const itemImgWrap = {
    width: 70,
    height: 70,
    borderRadius: "12px",
    overflow: "hidden",
    background: "white",
    border: "1px solid rgba(0,0,0,0.15)",
    position: "relative"
  }

  const buyBtn = {
    background: "#1a5720",
    color: "white",
    padding: "12px 18px",
    borderRadius: "12px",
    fontSize: 16,
    fontWeight: 600,
    border: "none",
    cursor: "pointer",
    marginTop: "16px",
    width: "160px"
  }

  const viewBtn = {
    background: "rgba(0,0,0,0.2)",
    color: "#124a18",
    padding: "12px 18px",
    borderRadius: "12px",
    fontSize: 16,
    fontWeight: 600,
    border: "none",
    cursor: "pointer",
    marginTop: "16px",
    width: "160px"
  }

  return (
    <div style={container}>
      <Back />
      <div style={wrap}>
        <h1 style={{ fontSize: 40, fontWeight: 700, color: "#124a18", marginBottom: 20 }}>
          Past Orders
        </h1>

        {orders.map((o) => (
          <div key={o.id} style={orderCard}>
            <div style={{ display: "flex", justifyContent: "space-between", fontWeight: 600 }}>
              <span>Order #{o.id}</span>
              <span>${o.total} CAD</span>
            </div>

            <div style={{ marginTop: 6, fontSize: 15 }}>
              Status: {o.status}
            </div>

            <div style={{ marginTop: 6, fontSize: 15, fontWeight: 600, color: "#124a18" }}>
              +{o.points} Loyalty Points Earned
            </div>

            {o.items.map((i, idx) => (
              <div key={idx} style={itemRow}>
                <div style={itemImgWrap}>
                  <Image src={i.img} alt="" fill style={{ objectFit: "cover" }} />
                </div>
                <div style={{ fontSize: 17 }}>{i.name}</div>
              </div>
            ))}

            <div style={{ display: "flex", gap: "16px", marginTop: "16px" }}>
              <button style={buyBtn} onClick={() => buyAgain(o.items[0].name)}>Buy Again</button>
              <button style={viewBtn} onClick={() => viewOrder(o.id)}>View Order</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
