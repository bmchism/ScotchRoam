import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import AppBar from "../components/AppBar";
import { distilleries } from "../data/distilleries";
import { BarrelIcon } from "../icons";

const all = Object.values(distilleries);
const areaOf = (region: string) => region.split(/[,(]/)[0].trim();
const areas = [...new Set(all.map((w) => areaOf(w.region)))].sort();

export default function Distilleries() {
  const [filter, setFilter] = useState("All");
  const shown = filter === "All" ? all : all.filter((w) => areaOf(w.region) === filter);

  return (
    <>
      <AppBar title="Distilleries" back />
      <main className="screen">
        <div className="page-title">
          <span className="kicker">Meet the producers</span>
          <h1>Scotch Distilleries</h1>
          <p>From Speyside to Islay — the places and blenders behind the bottles.</p>
        </div>

        <div className="chips">
          <button className={`chip ${filter === "All" ? "active" : ""}`} onClick={() => setFilter("All")}>All</button>
          {areas.map((c) => (
            <button key={c} className={`chip ${filter === c ? "active" : ""}`} onClick={() => setFilter(c)}>{c}</button>
          ))}
        </div>

        <div className="list">
          {shown.map((w, i) => (
            <motion.div
              key={w.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.03 }}
            >
              <Link to={`/distillery/${w.id}`} className="card tap" style={{ display: "block" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <span style={{ width: 40, height: 40, borderRadius: 10, background: "linear-gradient(150deg, var(--primary), var(--ink))", display: "grid", placeItems: "center", color: "var(--white)", flexShrink: 0 }}>
                    <BarrelIcon size={20} />
                  </span>
                  <div style={{ minWidth: 0 }}>
                    <div style={{ fontFamily: "var(--serif)", fontWeight: 600, fontSize: 16 }}>{w.name}</div>
                    <div style={{ fontSize: 13, color: "var(--muted)", marginTop: 2 }}>
                      {w.region}
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </main>
    </>
  );
}
