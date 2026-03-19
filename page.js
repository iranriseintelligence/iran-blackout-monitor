"use client";
import { useState, useEffect } from "react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell, CartesianGrid, ComposedChart, Line } from "recharts";

function useCounter(dateStr) {
  const [t, setT] = useState({ d: 0, h: 0, m: 0, s: 0 });
  useEffect(() => {
    const calc = () => {
      const diff = Math.max(0, Date.now() - new Date(dateStr).getTime());
      const sec = Math.floor(diff / 1000);
      setT({ d: Math.floor(sec / 86400), h: Math.floor((sec % 86400) / 3600), m: Math.floor((sec % 3600) / 60), s: sec % 60 });
    };
    calc();
    const id = setInterval(calc, 1000);
    return () => clearInterval(id);
  }, [dateStr]);
  return t;
}

function useKillRate() {
  const [count, setCount] = useState(0);
  useEffect(() => {
    const interval = setInterval(() => setCount(c => c + 1), 5760);
    return () => clearInterval(interval);
  }, []);
  return count;
}

const pad = (n) => String(n).padStart(2, "0");

const events = [
  {
    id: 0, period: "Jun 2009", name: "Green Movement", severity: 50, color: "#fb923c",
    tag: "THE BEGINNING", connectivity: "~50%", duration: "~1 day",
    trigger: "Disputed re-election of Ahmadinejad",
    desc: "First nationwide internet shutdown — lasted ~24h. Activists still got through via smaller telcos. The regime learned it needed total infrastructure control.",
    stats: [
      { label: "Duration of first-ever shutdown", value: "~24h", icon: "⏱" },
      { label: "Protesters on streets (est.)", value: "3,000,000", icon: "👥" },
      { label: "Detained in aftermath", value: "4,000+", icon: "⛓" },
      { label: "Years to build NIN after this", value: "4", icon: "🏗" },
    ],
  },
  {
    id: 1, period: "Dec 2017", name: "Dey Protests", severity: 55, color: "#fb923c",
    tag: "ESCALATION", connectivity: "~45%", duration: "~7 days",
    trigger: "Economic crisis & anti-regime protests in 140+ cities",
    desc: "Severe throttling, Telegram & Instagram blocked. Complete 30-minute total cutoff on Jan 1, 2018. Order from Supreme National Security Council.",
    stats: [
      { label: "Cities with protests", value: "140+", icon: "🏙" },
      { label: "Killed by security forces", value: "25+", icon: "💀" },
      { label: "Arrested", value: "4,900+", icon: "⛓" },
      { label: "Tehran taxi drivers affected", value: "150,000", icon: "🚕" },
    ],
  },
  {
    id: 2, period: "Nov 2019", name: "Bloody November", severity: 96, color: "#dc2626",
    tag: "FIRST TOTAL BLACKOUT", connectivity: "4–7%", duration: "12 days",
    trigger: "Fuel price hike — largest protests since 1979",
    desc: "First shutdown to fully isolate a nation. BGP route withdrawal. All VPNs non-functional. 237 of 323 verified deaths occurred within 48 hours of the shutdown beginning.",
    stats: [
      { label: "Verified killed (Amnesty Intl.)", value: "323", icon: "💀" },
      { label: "Killed within 48h of blackout", value: "237", icon: "⚠" },
      { label: "Killed per hour (first 48h)", value: "~5", icon: "⏱" },
      { label: "Connectivity at lowest", value: "4%", icon: "📵" },
    ],
  },
  {
    id: 3, period: "Jan 2020", name: "Flight 752 Cover-up", severity: 65, color: "#f97316",
    tag: "COVER-UP", connectivity: "~35%", duration: "~3 days",
    trigger: "Regime shot down Ukrainian Airlines Flight 752 — denied it",
    desc: "Internet suppressed to prevent spread of evidence showing IRGC missile strike on civilian aircraft. All 176 passengers and crew killed — including 82 Iranians.",
    stats: [
      { label: "Passengers & crew killed", value: "176", icon: "✈" },
      { label: "Of which were Iranian citizens", value: "82", icon: "🇮🇷" },
      { label: "Days regime denied responsibility", value: "3", icon: "🤥" },
      { label: "Countries that lost citizens", value: "7", icon: "🌍" },
    ],
  },
  {
    id: 4, period: "Jul 2021", name: "Uprising of the Thirsty", severity: 60, color: "#f97316",
    tag: "REGIONAL SHUTDOWN", connectivity: "~40%", duration: "~5 days",
    trigger: "Water crisis protests in Khuzestan",
    desc: "Regional internet shutdowns in Khuzestan province. Mobile data cut. Live ammunition fired at protesters demanding water in extreme heat.",
    stats: [
      { label: "Killed by security forces", value: "12+", icon: "💀" },
      { label: "Temperature during protests", value: "50°C", icon: "🌡" },
      { label: "Province population affected", value: "4,900,000", icon: "👥" },
      { label: "Years of water mismanagement", value: "20+", icon: "💧" },
    ],
  },
  {
    id: 5, period: "Sep–Oct 2022", name: "Woman, Life, Freedom", severity: 75, color: "#e11d48",
    tag: "DIGITAL CURFEW", connectivity: "~25%", duration: "~14 days",
    trigger: "Killing of Zhina (Mahsa) Amini in morality police custody",
    desc: "Nightly 'digital curfews' — mobile networks off during protest hours. ~100 hours total mobile shutdown. Kurdistan total blackout. WhatsApp, Instagram, encrypted DNS blocked.",
    stats: [
      { label: "Killed (Iran Human Rights)", value: "551+", icon: "💀" },
      { label: "Executed for protesting", value: "7", icon: "⚖" },
      { label: "Hours of mobile shutdown", value: "100+", icon: "📵" },
      { label: "Zhina Amini's age", value: "22", icon: "🕯" },
    ],
  },
  {
    id: 6, period: "2022–2024", name: "Permanent Filternet", severity: 40, color: "#eab308",
    tag: "SUSTAINED CENSORSHIP", connectivity: "~60%", duration: "~2 years",
    trigger: "Post-Amini permanent restrictions",
    desc: "WhatsApp & Google Play permanently banned. VPN protocols systematically blocked. Facial recognition app 'Nazer' deployed. 5M+ websites blocked.",
    stats: [
      { label: "Websites blocked", value: "5,000,000+", icon: "🚫" },
      { label: "Duration of WhatsApp ban", value: "2+ years", icon: "📵" },
      { label: "Eye injuries from pellets (Dec alone)", value: "1,000+", icon: "👁" },
      { label: "Imprisoned for a '.' reply on X", value: "12 years", icon: "⛓" },
    ],
  },
  {
    id: 7, period: "Jun 2025", name: "Twelve-Day War", severity: 97, color: "#dc2626",
    tag: "STEALTH BLACKOUT", connectivity: "~3%", duration: "~12 days",
    trigger: "Israel–Iran armed conflict",
    desc: "'Stealth blackout' — no BGP changes, invisible to external monitoring. DNS poisoning + protocol whitelisting. Government deployed fake Starlink app as spyware.",
    stats: [
      { label: "Connectivity drop", value: "97%", icon: "📵" },
      { label: "Psiphon users maintained access", value: "1,500,000", icon: "🛡" },
      { label: "Days completely offline", value: "4+", icon: "⏱" },
      { label: "Iranians following Israeli accounts", value: "millions", icon: "📱" },
    ],
  },
  {
    id: 8, period: "Jan 2026", name: "Mass Protests Blackout", severity: 98, color: "#991b1b",
    tag: "TOTAL SEVERANCE", connectivity: "~2%", duration: "21+ days",
    trigger: "Economic collapse — largest protests since 1979",
    desc: "Even domestic NIN severed. Phone lines cut. Starlink criminalized. Economy lost $35.7M/day. The January 8–9 massacre killed an estimated 30,000+ people in 48 hours — hidden from the world by the blackout.",
    stats: [
      { label: "Estimated killed Jan 8–9", value: "~30,000", icon: "💀" },
      { label: "= One person killed every", value: "5.8 sec", icon: "⏱" },
      { label: "Economic loss per day", value: "$35.7M", icon: "💰" },
      { label: "Prison for owning Starlink", value: "10 years", icon: "⛓" },
    ],
    isKillRate: true,
  },
  {
    id: 9, period: "Feb–Mar 2026", name: "War Blackout", severity: 99, color: "#7f1d1d",
    tag: "ONGOING RIGHT NOW", connectivity: "~1%", duration: "Ongoing",
    trigger: "US–Israel military strikes on Iran",
    desc: "Near-total blackout since Feb 28. Connectivity at 1%. Journalists criminalized for filming. 350 Starlink terminals confiscated. IRGC confirmed plans to permanently block all foreign platforms.",
    stats: [
      { label: "Connectivity remaining", value: "~1%", icon: "📵" },
      { label: "Confirmed killed since Feb 28", value: "1,255+", icon: "💀" },
      { label: "Smuggled Starlinks confiscated", value: "350", icon: "📡" },
      { label: "Schools damaged or destroyed", value: "66+", icon: "🏫" },
    ],
    isLive: true,
  },
];

const yearData = [
  { year: "'09", days: 1, sev: 50 }, { year: "'10–16", days: 0, sev: 0 },
  { year: "'17", days: 7, sev: 55 }, { year: "'18", days: 0, sev: 0 },
  { year: "'19", days: 12, sev: 96 }, { year: "'20", days: 3, sev: 65 },
  { year: "'21", days: 5, sev: 60 }, { year: "'22", days: 14, sev: 75 },
  { year: "'23", days: 0, sev: 40 }, { year: "'24", days: 2, sev: 35 },
  { year: "'25", days: 12, sev: 97 }, { year: "'26", days: 41, sev: 99 },
];

const ChartTip = ({ active, payload }) => {
  if (!active || !payload?.length) return null;
  const d = payload[0].payload;
  return (
    <div style={{ background: "#0c0c0c", border: "1px solid rgba(239,68,68,0.4)", borderRadius: 6, padding: "8px 12px" }}>
      <div style={{ color: "#fca5a5", fontSize: 12, fontWeight: 700 }}>{d.year}</div>
      <div style={{ color: "#e5e5e5", fontSize: 11 }}>{d.days} days offline</div>
      {d.sev > 0 && <div style={{ color: "#a3a3a3", fontSize: 11 }}>Severity: {d.sev}%</div>}
    </div>
  );
};

function KillRateVis() {
  const count = useKillRate();
  return (
    <div style={{
      background: "rgba(127,29,29,0.15)", border: "1px solid rgba(239,68,68,0.2)",
      borderRadius: 8, padding: "16px 14px", marginTop: 12, textAlign: "center",
    }}>
      <div style={{ fontFamily: "var(--mono)", fontSize: 9, color: "#fca5a5", letterSpacing: 3, marginBottom: 8 }}>
        LIVE SIMULATION — JANUARY 8–9 KILL RATE
      </div>
      <div style={{ fontFamily: "var(--mono)", fontSize: 11, color: "#a3a3a3", marginBottom: 10, lineHeight: 1.6 }}>
        30,000 people killed in 48 hours = <span style={{ color: "#fca5a5", fontWeight: 700 }}>1 person every 5.8 seconds</span>
      </div>
      <div style={{ fontFamily: "var(--mono)", fontSize: 42, fontWeight: 700, color: "#ef4444", lineHeight: 1 }}>
        {count}
      </div>
      <div style={{ fontFamily: "var(--mono)", fontSize: 10, color: "#737373", marginTop: 4 }}>
        people would have been killed since you opened this page
      </div>
      <div style={{ marginTop: 10, display: "flex", justifyContent: "center", flexWrap: "wrap", gap: 4 }}>
        {Array.from({ length: Math.min(count, 120) }).map((_, i) => (
          <div key={i} style={{
            width: 4, height: 4, borderRadius: "50%", background: "#ef4444",
            opacity: 0.3 + Math.min(0.7, i * 0.01),
          }} />
        ))}
      </div>
      {count > 120 && (
        <div style={{ fontFamily: "var(--mono)", fontSize: 9, color: "#525252", marginTop: 6 }}>
          + {count - 120} more not shown
        </div>
      )}
    </div>
  );
}

export default function Home() {
  const [open, setOpen] = useState(null);
  const [vis, setVis] = useState(false);
  useEffect(() => { setTimeout(() => setVis(true), 100); }, []);

  const total = useCounter("2026-01-08T20:00:00+03:30");
  const war = useCounter("2026-02-28T09:45:00+03:30");

  return (
    <>
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Libre+Baskerville:ital,wght@0,400;0,700;1,400&family=IBM+Plex+Mono:wght@400;600;700&display=swap');
        :root { --serif: 'Libre Baskerville', Georgia, serif; --mono: 'IBM Plex Mono', monospace; }
        * { box-sizing: border-box; }
        body { margin: 0; padding: 0; background: #080808; }
        @keyframes pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.35; } }
      `}</style>

      <div style={{ minHeight: "100vh", background: "#080808", color: "#d4d4d4" }}>

        {/* ═══ HERO ═══ */}
        <div style={{
          background: "radial-gradient(ellipse at 50% 20%, #1f0000 0%, #080808 65%)",
          padding: "44px 16px 40px", textAlign: "center",
          borderBottom: "1px solid rgba(239,68,68,0.1)",
          opacity: vis ? 1 : 0, transition: "opacity 1.2s",
        }}>
          <div style={{ fontFamily: "var(--mono)", fontSize: 8, color: "#333", letterSpacing: 3, marginBottom: 16 }}>
            RISE IRAN INTELLIGENCE MONITOR
          </div>

          <div style={{ display: "inline-flex", alignItems: "center", gap: 8, marginBottom: 20 }}>
            <span style={{ width: 8, height: 8, borderRadius: "50%", background: "#ef4444", display: "inline-block", boxShadow: "0 0 8px #ef4444, 0 0 24px rgba(239,68,68,0.25)", animation: "pulse 2s ease-in-out infinite" }} />
            <span style={{ fontFamily: "var(--mono)", fontSize: 9, color: "#ef4444", letterSpacing: 4 }}>IRAN IS OFFLINE</span>
          </div>

          <div style={{ display: "flex", justifyContent: "center", alignItems: "flex-end", gap: 3, flexWrap: "wrap" }}>
            {[{ v: total.d, l: "DAYS" }, { v: total.h, l: "HRS" }, { v: total.m, l: "MIN" }, { v: total.s, l: "SEC" }].map((u, i) => (
              <div key={i} style={{ display: "flex", alignItems: "flex-end" }}>
                <div style={{ textAlign: "center", minWidth: 40 }}>
                  <div style={{ fontFamily: "var(--mono)", fontSize: "clamp(32px, 7vw, 56px)", fontWeight: 700, color: "#fafafa", lineHeight: 1 }}>{pad(u.v)}</div>
                  <div style={{ fontFamily: "var(--mono)", fontSize: 7, color: "#525252", letterSpacing: 2, marginTop: 3 }}>{u.l}</div>
                </div>
                {i < 3 && <div style={{ fontFamily: "var(--mono)", fontSize: "clamp(24px, 5vw, 44px)", color: "#ef4444", opacity: 0.3, padding: "0 1px", lineHeight: 1 }}>:</div>}
              </div>
            ))}
          </div>
          <p style={{ fontFamily: "var(--serif)", fontSize: 12, color: "#525252", marginTop: 8, fontStyle: "italic" }}>without free internet — since January 8, 2026</p>

          <div style={{ width: 40, height: 1, background: "rgba(239,68,68,0.15)", margin: "16px auto" }} />

          <div style={{ display: "inline-flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
            <span style={{ width: 5, height: 5, borderRadius: "50%", background: "#fca5a5", display: "inline-block", animation: "pulse 1.5s ease-in-out infinite" }} />
            <span style={{ fontFamily: "var(--mono)", fontSize: 7, color: "#fca5a5", letterSpacing: 3 }}>ACUTE WAR BLACKOUT — ~1% CONNECTIVITY</span>
          </div>
          <div style={{ display: "flex", justifyContent: "center", alignItems: "flex-end", gap: 3 }}>
            {[{ v: war.d, l: "DAYS" }, { v: war.h, l: "HRS" }, { v: war.m, l: "MIN" }, { v: war.s, l: "SEC" }].map((u, i) => (
              <div key={i} style={{ display: "flex", alignItems: "flex-end" }}>
                <div style={{ textAlign: "center", minWidth: 30 }}>
                  <div style={{ fontFamily: "var(--mono)", fontSize: "clamp(20px, 4vw, 32px)", fontWeight: 700, color: "#fca5a5", lineHeight: 1 }}>{pad(u.v)}</div>
                  <div style={{ fontFamily: "var(--mono)", fontSize: 6, color: "#404040", letterSpacing: 2, marginTop: 2 }}>{u.l}</div>
                </div>
                {i < 3 && <div style={{ fontFamily: "var(--mono)", fontSize: "clamp(16px, 3vw, 26px)", color: "#ef4444", opacity: 0.2, padding: "0 1px", lineHeight: 1 }}>:</div>}
              </div>
            ))}
          </div>
          <p style={{ fontFamily: "var(--serif)", fontSize: 10, color: "#404040", marginTop: 6, fontStyle: "italic" }}>since US–Israel strikes — February 28, 2026 · 92 million affected</p>
        </div>

        {/* ═══ IMAGINE ═══ */}
        <div style={{ maxWidth: 620, margin: "0 auto", padding: "40px 24px 28px", textAlign: "center" }}>
          <p style={{ fontFamily: "var(--serif)", fontSize: "clamp(20px, 3.5vw, 30px)", fontWeight: 700, color: "#fafafa", lineHeight: 1.45, margin: "0 0 12px" }}>
            Imagine one day without internet.
          </p>
          <p style={{ fontFamily: "var(--serif)", fontSize: 15, color: "#737373", lineHeight: 1.9, margin: 0 }}>
            No messages. No calls. No way to know if your family is safe. No news. No maps. No payments. No witness.
          </p>
          <p style={{ fontFamily: "var(--serif)", fontSize: 16, color: "#e5e5e5", lineHeight: 1.8, marginTop: 12 }}>
            For millions of Iranians, this has been reality for <span style={{ color: "#fca5a5", fontWeight: 700 }}>{total.d} days</span>.
          </p>
        </div>

        <div style={{ width: 50, height: 1, background: "rgba(239,68,68,0.15)", margin: "0 auto 32px" }} />

        {/* ═══ KEY STATS ═══ */}
        <div style={{ maxWidth: 700, margin: "0 auto 36px", padding: "0 16px", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))", gap: 8 }}>
          {[
            { v: "~30,000", l: "Killed in 48h", s: "Jan 8–9, 2026", c: "#ef4444" },
            { v: "97+", l: "Days offline", s: "total since 2009", c: "#fca5a5" },
            { v: "$37M", l: "Lost per day", s: "economic cost", c: "#fdba74" },
            { v: "~1%", l: "Connectivity now", s: "March 2026", c: "#f87171" },
          ].map((x, i) => (
            <div key={i} style={{ background: "#0c0c0c", border: "1px solid #1a1a1a", borderTop: `2px solid ${x.c}`, borderRadius: 6, padding: "14px 10px", textAlign: "center" }}>
              <div style={{ fontFamily: "var(--mono)", fontSize: i === 0 ? 24 : 28, fontWeight: 700, color: "#fafafa" }}>{x.v}</div>
              <div style={{ fontFamily: "var(--mono)", fontSize: 9, color: x.c, marginTop: 2, letterSpacing: 1 }}>{x.l}</div>
              <div style={{ fontSize: 9, color: "#404040", marginTop: 2 }}>{x.s}</div>
            </div>
          ))}
        </div>

        {/* ═══ CHART ═══ */}
        <div style={{ maxWidth: 700, margin: "0 auto 36px", padding: "0 16px" }}>
          <div style={{ background: "#0c0c0c", border: "1px solid #1a1a1a", borderRadius: 8, padding: "16px 12px" }}>
            <h2 style={{ fontFamily: "var(--mono)", fontSize: 9, color: "#fca5a5", letterSpacing: 3, margin: "0 0 2px" }}>ESCALATION PATTERN</h2>
            <p style={{ fontFamily: "var(--serif)", fontSize: 11, color: "#404040", margin: "0 0 12px", fontStyle: "italic" }}>Days offline per year — 2009 to present</p>
            <ResponsiveContainer width="100%" height={180}>
              <ComposedChart data={yearData} margin={{ top: 5, right: 8, left: -14, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.03)" />
                <XAxis dataKey="year" tick={{ fill: "#525252", fontSize: 9, fontFamily: "var(--mono)" }} axisLine={{ stroke: "#1a1a1a" }} tickLine={false} />
                <YAxis tick={{ fill: "#525252", fontSize: 9 }} axisLine={{ stroke: "#1a1a1a" }} tickLine={false} />
                <Tooltip content={<ChartTip />} cursor={{ fill: "rgba(239,68,68,0.04)" }} />
                <Bar dataKey="days" radius={[3, 3, 0, 0]} maxBarSize={34}>
                  {yearData.map((e, i) => (
                    <Cell key={i} fill={e.days === 0 ? "#151515" : e.sev >= 90 ? "#dc2626" : e.sev >= 60 ? "#f97316" : e.sev >= 40 ? "#eab308" : "#151515"} fillOpacity={e.days === 0 ? 0.15 : 0.85} />
                  ))}
                </Bar>
                <Line type="monotone" dataKey="sev" stroke="#fca5a5" strokeWidth={1.5} strokeDasharray="5 3" dot={{ fill: "#fca5a5", r: 2.5, strokeWidth: 0 }} />
              </ComposedChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* ═══ TIMELINE ═══ */}
        <div style={{ maxWidth: 700, margin: "0 auto 40px", padding: "0 16px" }}>
          <h2 style={{ fontFamily: "var(--mono)", fontSize: 9, color: "#fca5a5", letterSpacing: 3, margin: "0 0 4px" }}>COMPLETE TIMELINE — EVERY SHUTDOWN</h2>
          <p style={{ fontFamily: "var(--serif)", fontSize: 11, color: "#404040", margin: "0 0 18px", fontStyle: "italic" }}>2009 to today. Tap any event to see the numbers behind it.</p>

          {events.map((e) => {
            const isOpen = open === e.id;
            return (
              <div key={e.id} onClick={() => setOpen(isOpen ? null : e.id)} style={{ marginBottom: 8, cursor: "pointer" }}>
                <div style={{
                  background: isOpen ? "rgba(239,68,68,0.04)" : "#0c0c0c",
                  border: `1px solid ${isOpen ? "rgba(239,68,68,0.2)" : "#151515"}`,
                  borderLeft: `3px solid ${e.color}`, borderRadius: 6, padding: "12px 14px", transition: "all 0.2s",
                }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 8, flexWrap: "wrap" }}>
                    <div style={{ flex: 1, minWidth: 160 }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 6, flexWrap: "wrap" }}>
                        <span style={{ fontFamily: "var(--mono)", fontSize: 9, color: e.color }}>{e.period}</span>
                        <span style={{ fontFamily: "var(--mono)", fontSize: 7, color: "#525252", background: "#111", padding: "2px 6px", borderRadius: 3, letterSpacing: 1 }}>{e.tag}</span>
                        {e.isLive && <span style={{ fontFamily: "var(--mono)", fontSize: 7, color: "#fff", background: "#ef4444", padding: "2px 6px", borderRadius: 3, animation: "pulse 2s ease-in-out infinite" }}>LIVE</span>}
                      </div>
                      <h3 style={{ fontFamily: "var(--serif)", margin: "3px 0 0", fontSize: 15, fontWeight: 700, color: "#fafafa" }}>{e.name}</h3>
                      <p style={{ margin: "1px 0 0", fontSize: 11, color: "#525252" }}>{e.trigger}</p>
                    </div>
                    <div style={{ textAlign: "right" }}>
                      <span style={{ fontFamily: "var(--mono)", fontSize: 22, fontWeight: 700, color: "#e5e5e5" }}>{e.severity}</span>
                      <span style={{ fontFamily: "var(--mono)", fontSize: 10, color: "#525252" }}>%</span>
                      <div style={{ fontFamily: "var(--mono)", fontSize: 7, color: "#404040", letterSpacing: 1 }}>SEVERITY</div>
                    </div>
                  </div>

                  <div style={{ marginTop: 8, height: 3, background: "#151515", borderRadius: 2, overflow: "hidden" }}>
                    <div style={{ width: `${Math.max(e.severity, 8)}%`, height: "100%", borderRadius: 2, background: `linear-gradient(90deg, ${e.color}44, ${e.color})` }} />
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", marginTop: 3 }}>
                    <span style={{ fontFamily: "var(--mono)", fontSize: 8, color: "#525252" }}>Duration: {e.duration}</span>
                    <span style={{ fontFamily: "var(--mono)", fontSize: 8, color: "#525252" }}>Connectivity: {e.connectivity}</span>
                  </div>

                  {isOpen && (
                    <div style={{ marginTop: 12, paddingTop: 12, borderTop: "1px solid #1a1a1a" }}>
                      <p style={{ fontFamily: "var(--serif)", fontSize: 12, color: "#a3a3a3", lineHeight: 1.75, margin: "0 0 12px" }}>{e.desc}</p>
                      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 6 }}>
                        {e.stats.map((s, i) => (
                          <div key={i} style={{ background: "rgba(255,255,255,0.02)", border: "1px solid #1a1a1a", borderRadius: 6, padding: "10px 10px", textAlign: "center" }}>
                            <div style={{ fontSize: 14, marginBottom: 2 }}>{s.icon}</div>
                            <div style={{ fontFamily: "var(--mono)", fontSize: 18, fontWeight: 700, color: "#fafafa", lineHeight: 1.1 }}>{s.value}</div>
                            <div style={{ fontFamily: "var(--mono)", fontSize: 8, color: "#525252", marginTop: 3, lineHeight: 1.3 }}>{s.label}</div>
                          </div>
                        ))}
                      </div>
                      {e.isKillRate && <KillRateVis />}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* ═══ EVOLUTION ═══ */}
        <div style={{ maxWidth: 700, margin: "0 auto 40px", padding: "0 16px" }}>
          <h2 style={{ fontFamily: "var(--mono)", fontSize: 9, color: "#fca5a5", letterSpacing: 3, margin: "0 0 14px" }}>HOW THE REGIME LEARNED TO KILL THE INTERNET</h2>
          {[
            { y: "2009", n: "1", t: "First Blackout", d: "Lasted one day. Activists got through. Regime learned: need total control." },
            { y: "2017", n: "2", t: "Throttle & Block", d: "Severe throttling + app blocks. Partial but effective disruption." },
            { y: "2019", n: "3", t: "Brute Force", d: "Pulled BGP routes. First total isolation of a nation." },
            { y: "2022", n: "4", t: "Digital Curfew", d: "Mobile off at night, on by day. Economy survives. Protests don't." },
            { y: "2025", n: "5", t: "Stealth Blackout", d: "DNS poisoning + whitelisting. Invisible to outside monitoring." },
            { y: "2026", n: "6", t: "Total Severance", d: "Domestic net + phones severed. Starlink criminalized. Permanent shutdown planned." },
          ].map((s, i) => (
            <div key={i} style={{
              display: "flex", gap: 12, alignItems: "flex-start", marginBottom: 6,
              background: "#0c0c0c", border: "1px solid #151515", borderRadius: 6, padding: "10px 14px",
            }}>
              <div style={{ fontFamily: "var(--mono)", fontSize: 22, fontWeight: 700, color: "#ef4444", opacity: 0.25 + i * 0.15, minWidth: 24, textAlign: "center", lineHeight: 1 }}>{s.n}</div>
              <div>
                <div style={{ display: "flex", alignItems: "baseline", gap: 8 }}>
                  <span style={{ fontFamily: "var(--mono)", fontSize: 9, color: "#fca5a5" }}>{s.y}</span>
                  <span style={{ fontFamily: "var(--serif)", fontSize: 13, fontWeight: 700, color: "#e5e5e5" }}>{s.t}</span>
                </div>
                <p style={{ fontFamily: "var(--serif)", fontSize: 11, color: "#525252", margin: "2px 0 0", lineHeight: 1.5 }}>{s.d}</p>
              </div>
            </div>
          ))}
        </div>

        {/* ═══ FOOTER ═══ */}
        <div style={{
          background: "radial-gradient(ellipse at 50% 80%, #1f0000 0%, #080808 65%)",
          borderTop: "1px solid rgba(239,68,68,0.06)", padding: "36px 24px 44px", textAlign: "center",
        }}>
          <p style={{ fontFamily: "var(--serif)", fontSize: "clamp(17px, 2.8vw, 22px)", fontWeight: 700, color: "#fafafa", margin: "0 0 6px", lineHeight: 1.4 }}>
            Access to information is a human right.
          </p>
          <p style={{ fontFamily: "var(--serif)", fontSize: 13, color: "#525252", margin: "0 0 3px", fontStyle: "italic" }}>The silence serves only those in power.</p>
          <p style={{ fontFamily: "var(--serif)", fontSize: 13, color: "#525252", margin: "0 0 24px", fontStyle: "italic" }}>Share this. Amplify. Don't look away.</p>
          <div style={{ fontFamily: "var(--mono)", fontSize: 8, color: "#333", marginBottom: 12 }}>
            RISE IRAN INTELLIGENCE MONITOR
          </div>
          <div style={{ fontFamily: "var(--mono)", fontSize: 7, color: "#1a1a1a", lineHeight: 2.2, maxWidth: 560, margin: "0 auto" }}>
            SOURCES: NetBlocks · OONI · IODA (Georgia Tech) · Cloudflare Radar · Amnesty International · Human Rights Watch · Freedom House · ARTICLE 19 · Miaan Group · ASL19 · CPJ · Iran Human Rights · HRANA · Time · The Guardian · Iran International · Britannica · Foreign Policy
          </div>
        </div>
      </div>
    </>
  );
}
