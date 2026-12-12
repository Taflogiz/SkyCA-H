
"use client";

import { useState } from "react";

export default function Home() {
  const [activeTab, setActiveTab] = useState("Home");

  const tabs = ["Home", "History", "Profile"];

  return (
    <main className="container" style={{ paddingTop: 30, paddingBottom: 40 }}>
      <header style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: 35
      }}>
        <div>
          <h1 style={{ fontSize: 27, fontWeight: 800 }}>
            SkyCA<span style={{ color: "#18d69a" }}>$H</span>
          </h1>
          <p className="muted" style={{ fontSize: 12 }}>
            YOUR MONEY. YOUR CONTROL.
          </p>
        </div>

        <div style={{
          background: "#19243a",
          padding: 12,
          borderRadius: 14
        }}>
          <span style={{ fontSize: 20 }}>👤</span>
        </div>
      </header>

      <section style={{
        background: "linear-gradient(135deg, #142d38, #111a2b)",
        border: "1px solid rgba(24,214,154,0.2)",
        borderRadius: 24,
        padding: 25,
        marginBottom: 25
      }}>
        <p className="muted" style={{ fontSize: 14 }}>
          Available balance
        </p>

        <h2 style={{ fontSize: 38, marginTop: 12 }}>
          $0.00 <span style={{ fontSize: 15, color: "#8d9bb1" }}>USD</span>
        </h2>

        <p className="muted" style={{ fontSize: 12, marginTop: 12 }}>
          Your available funds
        </p>

        <div style={{
          display: "flex",
          gap: 12,
          marginTop: 25
        }}>
          <button
            onClick={() => alert("Deposits are currently being configured.")}
            style={{
              flex: 1,
              padding: 15,
              border: "none",
              borderRadius: 12,
              background: "#18d69a",
              color: "#06150f",
              fontWeight: 800
            }}
          >
            + Deposit
          </button>

          <button
            onClick={() => alert("Withdrawals are currently being configured.")}
            style={{
              flex: 1,
              padding: 15,
              border: "1px solid #344158",
              borderRadius: 12,
              background: "#19243a",
              color: "white",
              fontWeight: 700
            }}
          >
            Withdraw
          </button>
        </div>
      </section>

      <section style={{
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gap: 12,
        marginBottom: 30
      }}>
        <div style={{
          background: "#111a2b",
          padding: 18,
          borderRadius: 18,
          border: "1px solid var(--border)"
        }}>
          <p className="muted" style={{ fontSize: 12 }}>
            Pending deposits
          </p>
          <h3 style={{ marginTop: 10 }}>$0.00</h3>
        </div>

        <div style={{
          background: "#111a2b",
          padding: 18,
          borderRadius: 18,
          border: "1px solid var(--border)"
        }}>
          <p className="muted" style={{ fontSize: 12 }}>
            Pending withdrawals
          </p>
          <h3 style={{ marginTop: 10 }}>$0.00</h3>
        </div>
      </section>

      <section>
        <div style={{
          display: "flex",
          justifyContent: "space-between",
          marginBottom: 18
        }}>
          <h3>Recent activity</h3>
          <span className="primary" style={{ fontSize: 13 }}>
            View all
          </span>
        </div>

        <div style={{
          background: "#111a2b",
          border: "1px solid var(--border)",
          borderRadius: 18,
          padding: 25,
          textAlign: "center"
        }}>
          <div style={{ fontSize: 30, marginBottom: 12 }}>📄</div>
          <p>No transactions yet</p>
          <p className="muted" style={{ fontSize: 12, marginTop: 7 }}>
            Your transactions will appear here.
          </p>
        </div>
      </section>

      <nav style={{
        display: "flex",
        justifyContent: "space-around",
        background: "#111a2b",
        border: "1px solid var(--border)",
        borderRadius: 18,
        padding: 16,
        marginTop: 35
      }}>
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            style={{
              background: "transparent",
              border: "none",
              color: activeTab === tab ? "#18d69a" : "#8d9bb1",
              fontWeight: 700
            }}
          >
            {tab}
          </button>
        ))}
      </nav>
    </main>
  );
}
