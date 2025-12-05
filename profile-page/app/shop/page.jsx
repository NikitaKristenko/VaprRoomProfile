"use client"
import { useSearchParams } from "next/navigation"
import Back from "../Back"
import Image from "next/image"

export default function ShopPage() {
  const params = useSearchParams()
  const item = params.get("item") || ""

  const products = {
    "GCore Vape GT 40K Disposable (Grape)": {
      img: "/grape.webp",
      desc: "The Flavour Burst X Pod offers up to 40k puffs, 20mL juice capacity and unique flavors for everyone! Available at The Vapr Room!"
    },
    "Flavour Burst X 40K Disposable Pod (Peach Grape)": {
      img: "/peach.webp",
      desc: "The Flavour Burst X Pod offers up to 40k puffs, 20mL juice capacity and unique flavors for everyone! Available at The Vapr Room!"
    },
    "Envi Drip'n X Fasta Blast Dispo": {
      img: "/turbo.webp",
      desc: "The Drip'n X by Envi Fasta Blast Dispo has a dual tank, one containing flavor and nicotine and the other containing an ice blast! Available at The Vapr Room!"
    }
  }

  const selected = products[item] || null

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
    marginTop: "26px",
    display: "flex",
    gap: "20px",
    alignItems: "center"
  }

  const itemImgWrap = {
    width: 90,
    height: 90,
    borderRadius: "12px",
    overflow: "hidden",
    background: "white",
    border: "1px solid rgba(0,0,0,0.15)",
    position: "relative"
  }

  const btn = {
    background: "#1a5720",
    color: "white",
    padding: "12px 20px",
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
        <h1 style={{ fontSize: 40, fontWeight: 700, color: "#124a18" }}>
          Shop
        </h1>

        {selected && (
          <div style={card}>
            <div style={itemImgWrap}>
              <Image src={selected.img} alt="" fill style={{ objectFit: "cover" }} />
            </div>

            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 20, fontWeight: 600, color: "#124a18" }}>
                {item}
              </div>

              <div style={{ fontSize: 15, marginTop: 6, color: "#333" }}>
                {selected.desc}
              </div>

              <button style={btn}>Add to Cart</button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
