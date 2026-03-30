import { useState } from "react";

const TOKENS = [
  { rank: 1, name: "Kirrin", ticker: "KIRRIN", category: "AI Assistant", price: 0.08931, capx: 0.5427, change24h: -0.94, vol24h: 59850, mcap: 8930000, liquidity: 365140, holders: 13850, age: "1mo 22d", txns: 2040, trending: true, boosted: true },
  { rank: 2, name: "Bite AI", ticker: "BITE", category: "Health", price: 0.0960, capx: 0.5836, change24h: 2.31, vol24h: 89630, mcap: 9600000, liquidity: 399040, holders: 8620, age: "2mo 16d", txns: 2040, trending: true, boosted: false },
  { rank: 3, name: "Reply", ticker: "REPLY", category: "Productivity", price: 0.0421, capx: 0.2561, change24h: 5.12, vol24h: 34200, mcap: 4210000, liquidity: 182000, holders: 5430, age: "3mo 2d", txns: 1230, trending: false, boosted: false },
  { rank: 4, name: "Fizzy", ticker: "FIZZY", category: "Finance", price: 0.1204, capx: 0.7321, change24h: -1.87, vol24h: 112000, mcap: 12040000, liquidity: 512000, holders: 19200, age: "4mo 1d", txns: 3410, trending: true, boosted: false },
  { rank: 5, name: "DevX", ticker: "DEVX", category: "Developer", price: 0.0001, capx: 0.1, change24h: 412.13, vol24h: 999999, mcap: 200000, liquidity: 100000, holders: 74478, age: "1d", txns: 410, trending: true, boosted: true },
  { rank: 6, name: "Scandy", ticker: "SCANDY", category: "Productivity", price: 0.0034, capx: 0.2070, change24h: -3.22, vol24h: 22100, mcap: 3400000, liquidity: 98000, holders: 4100, age: "5mo 10d", txns: 980, trending: false, boosted: false },
  { rank: 7, name: "Nexus AI", ticker: "NEXUS", category: "Finance", price: 0.2341, capx: 1.4231, change24h: 8.91, vol24h: 204000, mcap: 23410000, liquidity: 1020000, holders: 31200, age: "6mo", txns: 5610, trending: true, boosted: false },
  { rank: 8, name: "Muse", ticker: "MUSE", category: "Creative", price: 0.0571, capx: 0.3470, change24h: -0.12, vol24h: 18900, mcap: 5710000, liquidity: 241000, holders: 7800, age: "2mo 5d", txns: 1540, trending: false, boosted: false },
  { rank: 9, name: "Zora AI", ticker: "ZORA", category: "Gaming", price: 0.0089, capx: 0.0541, change24h: 19.44, vol24h: 87000, mcap: 890000, liquidity: 76000, holders: 12400, age: "12d", txns: 2100, trending: true, boosted: false },
  { rank: 10, name: "Atlas", ticker: "ATLAS", category: "Research", price: 0.3120, capx: 1.8972, change24h: 1.03, vol24h: 341000, mcap: 31200000, liquidity: 2100000, holders: 42000, age: "8mo", txns: 8200, trending: false, boosted: false },
];

const WALLET_TOKENS = [
  { name: "Kirrin", ticker: "KIRRIN", amount: 1240.5, value: 110.82, change: -0.94, color: "#22c55e" },
  { name: "Bite AI", ticker: "BITE", amount: 880.0, value: 84.48, change: 2.31, color: "#3b82f6" },
  { name: "Nexus AI", ticker: "NEXUS", amount: 210.0, value: 49.16, change: 8.91, color: "#a855f7" },
  { name: "CAPX", ticker: "CAPX", amount: 5000, value: 302.50, change: 0.41, color: "#f59e0b" },
];

const STORE_ITEMS = [
  { id: 1, name: "Kirrin Pro", ticker: "KIRRIN", category: "AI Assistant", description: "Advanced AI assistant with memory, custom personas, and API access.", price: 500, currency: "CAPX", rating: 4.8, reviews: 1204, installs: "13.2K", badge: "FEATURED", color: "#6366f1" },
  { id: 2, name: "Bite AI Premium", ticker: "BITE", category: "Health", description: "Personalized nutrition coach, meal tracking, and health analytics.", price: 300, currency: "CAPX", rating: 4.6, reviews: 870, installs: "8.6K", badge: "TOP RATED", color: "#22c55e" },
  { id: 3, name: "Nexus Analytics", ticker: "NEXUS", category: "Finance", description: "On-chain portfolio analytics, DeFi yield tracker, and risk dashboard.", price: 1200, currency: "CAPX", rating: 4.9, reviews: 3100, installs: "31K", badge: "BESTSELLER", color: "#a855f7" },
  { id: 4, name: "DevX Toolkit", ticker: "DEVX", category: "Developer", description: "AI code review, auto-docs, and smart contract auditing suite.", price: 800, currency: "CAPX", rating: 4.7, reviews: 412, installs: "4.1K", badge: "NEW", color: "#f59e0b" },
  { id: 5, name: "Muse Studio", ticker: "MUSE", category: "Creative", description: "AI image, music, and story generation with export to NFT.", price: 400, currency: "CAPX", rating: 4.5, reviews: 780, installs: "7.8K", badge: null, color: "#ec4899" },
  { id: 6, name: "Zora Gaming Hub", ticker: "ZORA", category: "Gaming", description: "In-game AI companions, strategy advisor, and cross-game asset manager.", price: 250, currency: "CAPX", rating: 4.3, reviews: 620, installs: "12.4K", badge: "HOT", color: "#14b8a6" },
  { id: 7, name: "Atlas Research", ticker: "ATLAS", category: "Research", description: "Deep research AI with web crawling, summarization, and citation export.", price: 1500, currency: "CAPX", rating: 4.9, reviews: 4200, installs: "42K", badge: "BESTSELLER", color: "#f97316" },
  { id: 8, name: "Reply Inbox", ticker: "REPLY", category: "Productivity", description: "AI email & message composer, smart replies, and meeting scheduler.", price: 200, currency: "CAPX", rating: 4.4, reviews: 540, installs: "5.4K", badge: null, color: "#3b82f6" },
];

const LAUNCHES = [
  { name: "DevX", ticker: "DEVX", category: "Developer Tools", status: "live", target: "100,000 CAPX", slots: 500, filled: 4000, total: 10000, ends: "02:14:33", mcap: "$200K FDV", raise: "999,999 / 100,000", overfunded: true },
  { name: "Aria", ticker: "ARIA", category: "AI Companion", status: "upcoming", target: "50,000 CAPX", slots: 250, filled: 0, total: 5000, ends: "Starts in 6h", mcap: "$500K FDV", raise: "0 / 50,000", overfunded: false },
  { name: "Scandy", ticker: "SCANDY", category: "Productivity", status: "ended", target: "75,000 CAPX", slots: 400, filled: 400, total: 8000, ends: "Ended", mcap: "$3.4M now", raise: "75,000 / 75,000", overfunded: false },
];

const TX = [
  { time: "2s ago", type: "Buy", capx: 384.52, token: 708.52, ticker: "KIRRIN", price: 0.08965, wallet: "0x1F67...f158" },
  { time: "14s ago", type: "Buy", capx: 331.45, token: 611.13, ticker: "KIRRIN", price: 0.08959, wallet: "0xA3C2...9d41" },
  { time: "1m ago", type: "Sell", capx: 190.74, token: 358.87, ticker: "KIRRIN", price: 0.08780, wallet: "0x7B91...cc02" },
  { time: "1m ago", type: "Sell", capx: 60.34, token: 113.51, ticker: "KIRRIN", price: 0.08782, wallet: "0xF44A...8812" },
  { time: "3m ago", type: "Buy", capx: 520.10, token: 981.32, ticker: "KIRRIN", price: 0.08990, wallet: "0x2D88...1a3f" },
  { time: "5m ago", type: "Buy", capx: 104.00, token: 196.23, ticker: "KIRRIN", price: 0.08960, wallet: "0xCC01...77be" },
];

const fmt = (n) => n >= 1e6 ? `$${(n/1e6).toFixed(2)}M` : n >= 1e3 ? `$${(n/1e3).toFixed(1)}K` : `$${n}`;
const fmtPrice = (n) => n < 0.01 ? `$${n.toFixed(5)}` : `$${n.toFixed(4)}`;

const Sparkline = ({ positive }) => {
  const pts = positive
    ? "0,20 8,18 16,14 24,16 32,10 40,12 48,6 56,8 64,4 72,2"
    : "0,4 8,6 16,8 24,5 32,10 40,14 48,12 56,16 64,18 72,20";
  return (
    <svg width="72" height="22" viewBox="0 0 72 22">
      <polyline points={pts} fill="none" stroke={positive ? "#22c55e" : "#ef4444"} strokeWidth="1.5" strokeLinejoin="round" />
    </svg>
  );
};

const CategoryBadge = ({ cat }) => {
  const colors = { "AI Assistant": "#6366f1", Health: "#22c55e", Productivity: "#f59e0b", Finance: "#3b82f6", Developer: "#a855f7", Creative: "#ec4899", Gaming: "#14b8a6", Research: "#f97316" };
  return <span style={{ background: (colors[cat] || "#555") + "22", color: colors[cat] || "#aaa", border: `1px solid ${(colors[cat] || "#555")}44`, borderRadius: 4, padding: "1px 6px", fontSize: 10, fontWeight: 600, letterSpacing: "0.03em" }}>{cat}</span>;
};

export default function CapxApp() {
  const [page, setPage] = useState("trade");
  const [activeToken, setActiveToken] = useState(TOKENS[0]);
  const [tab, setTab] = useState("txns");
  const [walletTab, setWalletTab] = useState("portfolio");
  const [sortCol, setSortCol] = useState("vol24h");
  const [filterCat, setFilterCat] = useState("All");
  const [tradeTab, setTradeTab] = useState("buy");
  const [amount, setAmount] = useState("");
  const [listTab, setListTab] = useState("trending");
  const [storeFilter, setStoreFilter] = useState("All");
  const [storeSearch, setStoreSearch] = useState("");

  const cats = ["All", "AI Assistant", "Health", "Productivity", "Finance", "Developer", "Creative", "Gaming", "Research"];
  const sorted = [...TOKENS]
    .filter(t => filterCat === "All" || t.category === filterCat)
    .sort((a, b) => b[sortCol] - a[sortCol]);

  const totalWallet = WALLET_TOKENS.reduce((s, t) => s + t.value, 0);

  const nav = [
    { id: "trade", label: "TRADE" },
    { id: "launchpad", label: "LAUNCHPAD" },
    { id: "store", label: "STORE" },
    { id: "wallet", label: "WALLET" },
    { id: "profile", label: "PROFILE" },
  ];

  const styles = {
    app: { background: "#0a0a0a", color: "#e2e8f0", fontFamily: "'IBM Plex Mono', 'Courier New', monospace", minHeight: "100vh", fontSize: 12 },
    nav: { background: "#0f0f0f", borderBottom: "1px solid #1e1e1e", display: "flex", alignItems: "center", padding: "0 16px", height: 44, gap: 4, position: "sticky", top: 0, zIndex: 100 },
    logo: { color: "#fff", fontWeight: 700, fontSize: 14, marginRight: 24, letterSpacing: "0.05em" },
    navBtn: (active) => ({ background: active ? "#1a1a1a" : "transparent", color: active ? "#fff" : "#666", border: "none", padding: "6px 12px", cursor: "pointer", fontSize: 11, fontFamily: "inherit", letterSpacing: "0.08em", fontWeight: active ? 600 : 400, borderRadius: 4 }),
    ticker: { flex: 1, overflow: "hidden", display: "flex", gap: 16, marginLeft: 8 },
    tickerItem: (pos) => ({ color: pos ? "#22c55e" : "#ef4444", fontSize: 10, whiteSpace: "nowrap" }),
    body: { display: "flex", height: "calc(100vh - 44px)" },
    sidebar: { width: 200, background: "#0d0d0d", borderRight: "1px solid #1a1a1a", padding: 12, flexShrink: 0, overflowY: "auto" },
    main: { flex: 1, overflowY: "auto" },
    sideLabel: { color: "#444", fontSize: 10, letterSpacing: "0.1em", marginBottom: 6, marginTop: 12 },
    sideItem: (active) => ({ display: "flex", justifyContent: "space-between", padding: "5px 6px", borderRadius: 4, cursor: "pointer", background: active ? "#1a1a1a" : "transparent", color: active ? "#fff" : "#888", marginBottom: 2, alignItems: "center" }),
    table: { width: "100%", borderCollapse: "collapse" },
    th: { padding: "8px 10px", textAlign: "left", color: "#444", fontWeight: 600, fontSize: 10, letterSpacing: "0.08em", borderBottom: "1px solid #1a1a1a", cursor: "pointer", whiteSpace: "nowrap" },
    td: { padding: "7px 10px", borderBottom: "1px solid #111", whiteSpace: "nowrap" },
    tr: (i) => ({ background: i % 2 === 0 ? "transparent" : "#0d0d0d", cursor: "pointer" }),
    green: { color: "#22c55e" },
    red: { color: "#ef4444" },
    tag: (c) => ({ background: c + "22", color: c, border: `1px solid ${c}44`, borderRadius: 3, padding: "0px 5px", fontSize: 9, fontWeight: 700 }),
    filterBar: { display: "flex", gap: 6, padding: "10px 12px", borderBottom: "1px solid #1a1a1a", alignItems: "center", overflowX: "auto" },
    filterBtn: (active) => ({ background: active ? "#1e1e1e" : "transparent", color: active ? "#fff" : "#555", border: `1px solid ${active ? "#333" : "#1e1e1e"}`, borderRadius: 4, padding: "3px 8px", cursor: "pointer", fontSize: 10, fontFamily: "inherit", whiteSpace: "nowrap" }),
    tabBar: (n) => ({ display: "grid", gridTemplateColumns: `repeat(${n}, 1fr)`, background: "#111", borderBottom: "1px solid #1a1a1a" }),
    tabBtn: (active) => ({ padding: "8px", textAlign: "center", cursor: "pointer", color: active ? "#fff" : "#555", borderBottom: active ? "2px solid #22c55e" : "2px solid transparent", fontSize: 10, letterSpacing: "0.08em", fontFamily: "inherit", background: "transparent", border: "none", borderBottom: active ? "2px solid #22c55e" : "2px solid transparent" }),
    card: { background: "#111", border: "1px solid #1e1e1e", borderRadius: 6, padding: 12 },
    statGrid: { display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 1, background: "#1a1a1a" },
    statCell: { background: "#0f0f0f", padding: "8px 10px" },
    statLabel: { color: "#444", fontSize: 9, letterSpacing: "0.08em", marginBottom: 2 },
    statVal: { color: "#e2e8f0", fontSize: 13, fontWeight: 600 },
    input: { background: "#0d0d0d", border: "1px solid #2a2a2a", color: "#e2e8f0", padding: "8px 10px", borderRadius: 4, fontFamily: "inherit", fontSize: 12, width: "100%", boxSizing: "border-box" },
    btn: (color) => ({ background: color, color: "#000", border: "none", padding: "10px", borderRadius: 4, cursor: "pointer", fontFamily: "inherit", fontSize: 12, fontWeight: 700, width: "100%", letterSpacing: "0.05em" }),
    pill: (color) => ({ background: color + "22", color: color, border: `1px solid ${color}44`, borderRadius: 3, padding: "1px 6px", fontSize: 9, fontWeight: 700 }),
  };

  return (
    <div style={styles.app}>
      {/* NAV */}
      <div style={styles.nav}>
        <span style={styles.logo}>capx</span>
        {nav.map(n => (
          <button key={n.id} style={styles.navBtn(page === n.id)} onClick={() => setPage(n.id)}>{n.label}</button>
        ))}
        <div style={styles.ticker}>
          {TOKENS.filter(t => t.trending).slice(0,5).map(t => (
            <span key={t.ticker} style={styles.tickerItem(t.change24h > 0)}>
              {t.ticker} {fmtPrice(t.price)} <span>{t.change24h > 0 ? "+" : ""}{t.change24h.toFixed(2)}%</span>
            </span>
          ))}
        </div>
        <div style={{ marginLeft: "auto", display: "flex", gap: 8, alignItems: "center" }}>
          <input placeholder="Search AI apps..." style={{ ...styles.input, width: 160, padding: "4px 8px", fontSize: 11 }} />
          <div style={{ width: 28, height: 28, borderRadius: "50%", background: "#1e1e1e", display: "flex", alignItems: "center", justifyContent: "center", color: "#888", fontSize: 14, cursor: "pointer" }}>⚇</div>
        </div>
      </div>

      {/* TRADE PAGE */}
      {page === "trade" && (
        <div style={styles.body}>
          {/* Sidebar */}
          <div style={styles.sidebar}>
            <div style={styles.sideLabel}>LISTS</div>
            {["Trending", "New", "Top Volume", "Watchlist"].map(l => (
              <div key={l} style={styles.sideItem(listTab === l.toLowerCase())} onClick={() => setListTab(l.toLowerCase())}>
                <span>{l}</span>
                {l === "Trending" && <span style={{ color: "#f59e0b", fontSize: 9 }}>🔥 {TOKENS.filter(t => t.trending).length}</span>}
              </div>
            ))}
            <div style={styles.sideLabel}>CATEGORIES</div>
            {cats.slice(1).map(c => (
              <div key={c} style={styles.sideItem(filterCat === c)} onClick={() => setFilterCat(c)}>
                <span>{c}</span>
              </div>
            ))}
            <div style={styles.sideLabel}>SCREENER</div>
            {["Min Mcap $1M", "24h Vol > $50K", "Age < 7d", "Holders > 10K"].map(f => (
              <div key={f} style={{ ...styles.sideItem(false), fontSize: 10, color: "#555" }}>
                <span>{f}</span>
                <span style={{ color: "#333" }}>+</span>
              </div>
            ))}
          </div>

          {/* Main content — split if token selected */}
          <div style={{ flex: 1, display: "flex", overflow: "hidden" }}>
            {/* Token list */}
            <div style={{ flex: activeToken ? "0 0 55%" : "1", overflowY: "auto", borderRight: "1px solid #1a1a1a" }}>
              {/* Filter bar */}
              <div style={styles.filterBar}>
                <span style={{ color: "#444", fontSize: 10, marginRight: 4 }}>FILTER:</span>
                {cats.map(c => (
                  <button key={c} style={styles.filterBtn(filterCat === c)} onClick={() => setFilterCat(c)}>{c}</button>
                ))}
                <div style={{ marginLeft: "auto", display: "flex", gap: 6 }}>
                  {["Trending", "New", "Top Vol"].map(t => (
                    <button key={t} style={styles.filterBtn(listTab === t.toLowerCase())} onClick={() => setListTab(t.toLowerCase())}>{t}</button>
                  ))}
                </div>
              </div>

              {/* Table */}
              <table style={styles.table}>
                <thead>
                  <tr>
                    {["#", "APP", "PRICE", "24H%", "VOLUME", "MCAP", "LIQUIDITY", "HOLDERS", "AGE", "TXNS", "1H CHART"].map(h => (
                      <th key={h} style={styles.th} onClick={() => {
                        const map = { "VOLUME": "vol24h", "MCAP": "mcap", "HOLDERS": "holders", "LIQUIDITY": "liquidity" };
                        if (map[h]) setSortCol(map[h]);
                      }}>{h}{sortCol === { "VOLUME": "vol24h", "MCAP": "mcap", "HOLDERS": "holders", "LIQUIDITY": "liquidity" }[h] ? " ↓" : ""}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {sorted.map((t, i) => (
                    <tr key={t.ticker} style={{ ...styles.tr(i), background: activeToken?.ticker === t.ticker ? "#161616" : i % 2 === 0 ? "transparent" : "#0d0d0d" }}
                      onClick={() => setActiveToken(t)}>
                      <td style={{ ...styles.td, color: "#444" }}>{t.rank}</td>
                      <td style={styles.td}>
                        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                          <div style={{ width: 24, height: 24, borderRadius: 6, background: "#1e1e1e", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 10, color: "#666" }}>{t.name[0]}</div>
                          <div>
                            <div style={{ display: "flex", gap: 4, alignItems: "center" }}>
                              <span style={{ color: "#e2e8f0", fontWeight: 600 }}>{t.ticker}</span>
                              {t.boosted && <span style={styles.tag("#f59e0b")}>BOOST</span>}
                            </div>
                            <div style={{ color: "#555", fontSize: 10 }}>{t.name}</div>
                          </div>
                        </div>
                      </td>
                      <td style={styles.td}>{fmtPrice(t.price)}</td>
                      <td style={{ ...styles.td, ...(t.change24h > 0 ? styles.green : styles.red) }}>
                        {t.change24h > 0 ? "+" : ""}{t.change24h.toFixed(2)}%
                      </td>
                      <td style={styles.td}>{fmt(t.vol24h)}</td>
                      <td style={styles.td}>{fmt(t.mcap)}</td>
                      <td style={styles.td}>{fmt(t.liquidity)}</td>
                      <td style={styles.td}>{t.holders.toLocaleString()}</td>
                      <td style={{ ...styles.td, color: "#666" }}>{t.age}</td>
                      <td style={{ ...styles.td, color: "#666" }}>{t.txns.toLocaleString()}</td>
                      <td style={styles.td}><Sparkline positive={t.change24h > 0} /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Token detail panel */}
            {activeToken && (
              <div style={{ flex: "0 0 45%", overflowY: "auto", background: "#0d0d0d" }}>
                {/* App header */}
                <div style={{ padding: "12px 14px", borderBottom: "1px solid #1a1a1a" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                    <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
                      <div style={{ width: 36, height: 36, borderRadius: 10, background: "#1e1e1e", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16 }}>{activeToken.name[0]}</div>
                      <div>
                        <div style={{ fontWeight: 700, fontSize: 14 }}>{activeToken.name}</div>
                        <div style={{ color: "#555", fontSize: 10 }}>{activeToken.ticker}/CAPX · <CategoryBadge cat={activeToken.category} /></div>
                      </div>
                    </div>
                    <button style={{ background: "#1e1e1e", border: "none", color: "#888", padding: "4px 8px", borderRadius: 4, cursor: "pointer", fontFamily: "inherit", fontSize: 10 }}>⭐ WATCH</button>
                  </div>
                  <div style={{ marginTop: 10 }}>
                    <div style={{ fontSize: 22, fontWeight: 700 }}>{fmtPrice(activeToken.price)}</div>
                    <div style={{ color: "#888", fontSize: 11 }}>{activeToken.capx.toFixed(4)} CAPX · <span style={activeToken.change24h > 0 ? styles.green : styles.red}>{activeToken.change24h > 0 ? "+" : ""}{activeToken.change24h.toFixed(2)}% 24h</span></div>
                  </div>
                </div>

                {/* Stats grid */}
                <div style={styles.statGrid}>
                  {[
                    ["24H VOL", fmt(activeToken.vol24h)],
                    ["MCAP", fmt(activeToken.mcap)],
                    ["LIQUIDITY", fmt(activeToken.liquidity)],
                    ["HOLDERS", activeToken.holders.toLocaleString()],
                    ["AGE", activeToken.age],
                    ["TXNS", activeToken.txns.toLocaleString()],
                  ].map(([l, v]) => (
                    <div key={l} style={styles.statCell}>
                      <div style={styles.statLabel}>{l}</div>
                      <div style={styles.statVal}>{v}</div>
                    </div>
                  ))}
                </div>

                {/* Chart placeholder */}
                <div style={{ background: "#0a0a0a", borderBottom: "1px solid #1a1a1a" }}>
                  <div style={{ display: "flex", gap: 2, padding: "6px 10px" }}>
                    {["5M","1H","6H","24H","7D"].map(tf => (
                      <button key={tf} style={{ ...styles.filterBtn(tf === "1H"), padding: "2px 6px" }}>{tf}</button>
                    ))}
                    <div style={{ marginLeft: "auto", display: "flex", gap: 4 }}>
                      {["PRICE","MCAP"].map(m => (
                        <button key={m} style={{ ...styles.filterBtn(m === "PRICE"), padding: "2px 6px" }}>{m}</button>
                      ))}
                    </div>
                  </div>
                  {/* Fake chart */}
                  <div style={{ height: 140, padding: "0 10px 8px", position: "relative" }}>
                    <svg width="100%" height="130" viewBox="0 0 400 130" preserveAspectRatio="none">
                      <defs>
                        <linearGradient id="cg" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor={activeToken.change24h > 0 ? "#22c55e" : "#ef4444"} stopOpacity="0.15" />
                          <stop offset="100%" stopColor={activeToken.change24h > 0 ? "#22c55e" : "#ef4444"} stopOpacity="0" />
                        </linearGradient>
                      </defs>
                      {activeToken.change24h > 0 ? (
                        <>
                          <path d="M0,90 L30,80 L60,95 L90,70 L120,75 L150,55 L180,60 L210,40 L240,50 L270,30 L300,35 L330,20 L360,25 L400,10" fill="none" stroke="#22c55e" strokeWidth="1.5" />
                          <path d="M0,90 L30,80 L60,95 L90,70 L120,75 L150,55 L180,60 L210,40 L240,50 L270,30 L300,35 L330,20 L360,25 L400,10 L400,130 L0,130 Z" fill="url(#cg)" />
                        </>
                      ) : (
                        <>
                          <path d="M0,10 L30,20 L60,15 L90,35 L120,30 L150,50 L180,45 L210,65 L240,60 L270,80 L300,75 L330,95 L360,90 L400,110" fill="none" stroke="#ef4444" strokeWidth="1.5" />
                          <path d="M0,10 L30,20 L60,15 L90,35 L120,30 L150,50 L180,45 L210,65 L240,60 L270,80 L300,75 L330,95 L360,90 L400,110 L400,130 L0,130 Z" fill="url(#cg)" />
                        </>
                      )}
                      {/* Candles overlay */}
                      {[0,40,80,120,160,200,240,280,320,360].map((x, i) => {
                        const h = 8 + Math.random() * 20;
                        const y = 30 + i * 7 * (activeToken.change24h > 0 ? -0.3 : 0.5) + Math.sin(i) * 10;
                        return <rect key={x} x={x+2} y={y} width={16} height={h} fill={i%2===0 ? "#22c55e44" : "#ef444444"} rx={1} />;
                      })}
                    </svg>
                  </div>
                </div>

                {/* Trade panel */}
                <div style={{ padding: 12 }}>
                  <div style={{ display: "flex", marginBottom: 10, background: "#111", borderRadius: 4, overflow: "hidden" }}>
                    {["buy","sell"].map(t => (
                      <button key={t} onClick={() => setTradeTab(t)} style={{ flex: 1, padding: "7px", background: tradeTab === t ? (t === "buy" ? "#22c55e" : "#ef4444") : "transparent", color: tradeTab === t ? "#000" : "#555", border: "none", cursor: "pointer", fontFamily: "inherit", fontSize: 11, fontWeight: 700, letterSpacing: "0.05em", textTransform: "uppercase" }}>{t}</button>
                    ))}
                  </div>
                  <div style={{ marginBottom: 8 }}>
                    <div style={{ display: "flex", gap: 4, marginBottom: 6 }}>
                      {["25%","50%","75%","100%"].map(p => (
                        <button key={p} style={{ flex: 1, padding: "4px", background: "#1a1a1a", border: "1px solid #2a2a2a", color: "#888", borderRadius: 3, cursor: "pointer", fontFamily: "inherit", fontSize: 10 }}>{p}</button>
                      ))}
                    </div>
                    <div style={{ position: "relative" }}>
                      <input value={amount} onChange={e => setAmount(e.target.value)} placeholder="Amount (CAPX)" style={styles.input} />
                      <span style={{ position: "absolute", right: 10, top: "50%", transform: "translateY(-50%)", color: "#555", fontSize: 11 }}>CAPX</span>
                    </div>
                  </div>
                  <div style={{ color: "#444", fontSize: 10, marginBottom: 6 }}>≈ {amount ? (parseFloat(amount || 0) / activeToken.capx).toFixed(2) : "0"} {activeToken.ticker} · Slippage 1%</div>
                  <div style={{ color: "#444", fontSize: 10, marginBottom: 10 }}>Available: 0 CAPX</div>
                  <button style={styles.btn(tradeTab === "buy" ? "#22c55e" : "#ef4444")}>
                    {tradeTab === "buy" ? "BUY" : "SELL"} {activeToken.ticker}
                  </button>
                </div>

                {/* Tabs */}
                <div style={{ borderTop: "1px solid #1a1a1a" }}>
                  <div style={styles.tabBar(4)}>
                    {["txns","traders","holders","info"].map(t => (
                      <button key={t} style={styles.tabBtn(tab === t)} onClick={() => setTab(t)}>{t.toUpperCase()}</button>
                    ))}
                  </div>

                  {tab === "txns" && (
                    <table style={styles.table}>
                      <thead>
                        <tr>
                          {["TIME","TYPE","CAPX","TOKEN","PRICE USD","WALLET"].map(h => (
                            <th key={h} style={styles.th}>{h}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {TX.map((tx, i) => (
                          <tr key={i} style={styles.tr(i)}>
                            <td style={{ ...styles.td, color: "#555" }}>{tx.time}</td>
                            <td style={styles.td}><span style={styles.tag(tx.type === "Buy" ? "#22c55e" : "#ef4444")}>{tx.type}</span></td>
                            <td style={{ ...styles.td, color: "#e2e8f0" }}>{tx.capx}</td>
                            <td style={{ ...styles.td, color: "#888" }}>{tx.token}</td>
                            <td style={styles.td}>{fmtPrice(tx.price)}</td>
                            <td style={{ ...styles.td, color: "#555" }}>{tx.wallet}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  )}

                  {tab === "traders" && (
                    <table style={styles.table}>
                      <thead><tr>{["WALLET","BOUGHT","SOLD","PNL","TXNS"].map(h => <th key={h} style={styles.th}>{h}</th>)}</tr></thead>
                      <tbody>
                        {["0xWhale...1a2b","0xDegen...cc42","0xHolder...f91a","0xEarly...8812"].map((w, i) => (
                          <tr key={i} style={styles.tr(i)}>
                            <td style={{ ...styles.td, color: "#6366f1" }}>{w}</td>
                            <td style={{ ...styles.td, ...styles.green }}>${(Math.random()*10000+500).toFixed(0)}</td>
                            <td style={{ ...styles.td, ...styles.red }}>${(Math.random()*5000+100).toFixed(0)}</td>
                            <td style={{ ...styles.td, ...styles.green }}>+{(Math.random()*200+10).toFixed(1)}%</td>
                            <td style={{ ...styles.td, color: "#666" }}>{Math.floor(Math.random()*200+10)}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  )}

                  {tab === "holders" && (
                    <table style={styles.table}>
                      <thead><tr>{["RANK","WALLET","AMOUNT","% SUPPLY","LABEL"].map(h => <th key={h} style={styles.th}>{h}</th>)}</tr></thead>
                      <tbody>
                        {[["🐋 Whale","12.4%"],["🏦 Team","8.1%"],["💎 Early","5.5%"],["👤 Retail","2.3%"]].map(([label, pct], i) => (
                          <tr key={i} style={styles.tr(i)}>
                            <td style={{ ...styles.td, color: "#555" }}>#{i+1}</td>
                            <td style={{ ...styles.td, color: "#6366f1" }}>0x{Math.random().toString(36).substr(2,4).toUpperCase()}...{Math.random().toString(36).substr(2,4).toUpperCase()}</td>
                            <td style={styles.td}>{(Math.random()*1000000+100000).toFixed(0)}</td>
                            <td style={styles.td}>{pct}</td>
                            <td style={styles.td}><span style={{ color: "#f59e0b" }}>{label}</span></td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  )}

                  {tab === "info" && (
                    <div style={{ padding: 12 }}>
                      <div style={{ color: "#888", fontSize: 11, lineHeight: 1.6, marginBottom: 12 }}>
                        {activeToken.name} is an AI-powered application tokenized on the Capx chain. Token holders co-own the app and earn revenue from its usage.
                      </div>
                      {[["Category", activeToken.category], ["Token", activeToken.ticker], ["Contract", "0x1F67...f158"], ["Chain", "Capx L2 (ETH)"], ["Launch Type", "Bonding Curve → AMM"], ["Revenue Share", "60% to holders"]].map(([k, v]) => (
                        <div key={k} style={{ display: "flex", justifyContent: "space-between", padding: "5px 0", borderBottom: "1px solid #111" }}>
                          <span style={{ color: "#555" }}>{k}</span>
                          <span style={{ color: "#e2e8f0" }}>{v}</span>
                        </div>
                      ))}
                      <div style={{ marginTop: 12, display: "flex", gap: 6 }}>
                        <button style={{ flex: 1, padding: "6px", background: "#1e1e1e", border: "none", color: "#888", borderRadius: 4, cursor: "pointer", fontFamily: "inherit", fontSize: 10 }}>🌐 OPEN APP</button>
                        <button style={{ flex: 1, padding: "6px", background: "#1e1e1e", border: "none", color: "#888", borderRadius: 4, cursor: "pointer", fontFamily: "inherit", fontSize: 10 }}>📊 GOVERNANCE</button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* LAUNCHPAD PAGE */}
      {page === "launchpad" && (
        <div style={{ padding: 20 }}>
          <div style={{ marginBottom: 16, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div>
              <div style={{ fontSize: 16, fontWeight: 700 }}>Launchpad</div>
              <div style={{ color: "#555", fontSize: 11 }}>Early access to AI app tokens before they hit the market</div>
            </div>
            <div style={{ display: "flex", gap: 16 }}>
              {[["Total Raised", "$2.4M"], ["Launches", "29+"], ["Avg ROI", "+314%"]].map(([l, v]) => (
                <div key={l} style={{ textAlign: "right" }}>
                  <div style={{ color: "#555", fontSize: 10 }}>{l}</div>
                  <div style={{ fontWeight: 700, color: "#22c55e" }}>{v}</div>
                </div>
              ))}
            </div>
          </div>

          <div style={{ display: "flex", gap: 8, marginBottom: 16 }}>
            {["Live", "Upcoming", "Ended"].map(s => (
              <button key={s} style={styles.filterBtn(s === "Live")}>{s}</button>
            ))}
          </div>

          {LAUNCHES.map((l, i) => (
            <div key={l.ticker} style={{ ...styles.card, marginBottom: 10 }}>
              <div style={{ display: "flex", gap: 16 }}>
                <div style={{ width: 48, height: 48, borderRadius: 12, background: "#1e1e1e", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, flexShrink: 0 }}>{l.name[0]}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 6 }}>
                    <div>
                      <div style={{ fontWeight: 700, fontSize: 13 }}>{l.name} <span style={{ color: "#555", fontWeight: 400, fontSize: 11 }}>${l.ticker}</span></div>
                      <div style={{ display: "flex", gap: 6, marginTop: 3 }}>
                        <CategoryBadge cat={l.category} />
                        <span style={styles.pill(l.status === "live" ? "#22c55e" : l.status === "upcoming" ? "#f59e0b" : "#555")}>{l.status.toUpperCase()}</span>
                        {l.overfunded && <span style={styles.pill("#ef4444")}>OVERFUNDED</span>}
                      </div>
                    </div>
                    <div style={{ textAlign: "right" }}>
                      <div style={{ color: "#555", fontSize: 10 }}>{l.status === "live" ? "ENDS IN" : l.status === "upcoming" ? "STARTS" : "ENDED"}</div>
                      <div style={{ fontWeight: 700, color: l.status === "live" ? "#ef4444" : "#888" }}>{l.ends}</div>
                    </div>
                  </div>

                  <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 8, marginBottom: 10 }}>
                    {[["Target", l.target], ["Slots", l.slots], ["FDV", l.mcap], ["Funds", l.raise]].map(([k, v]) => (
                      <div key={k}>
                        <div style={{ color: "#444", fontSize: 9 }}>{k}</div>
                        <div style={{ fontSize: 11, fontWeight: 600, color: k === "Funds" && l.overfunded ? "#22c55e" : "#e2e8f0" }}>{v}</div>
                      </div>
                    ))}
                  </div>

                  {/* Progress bar */}
                  <div style={{ background: "#1a1a1a", borderRadius: 2, height: 4, marginBottom: 8, overflow: "hidden" }}>
                    <div style={{ width: `${Math.min((l.filled / l.total) * 100, 100)}%`, height: "100%", background: l.overfunded ? "#22c55e" : "#3b82f6", borderRadius: 2 }} />
                  </div>
                  <div style={{ color: "#555", fontSize: 10, display: "flex", justifyContent: "space-between", marginBottom: 10 }}>
                    <span>{l.filled.toLocaleString()} / {l.total.toLocaleString()} raffle tickets distributed</span>
                    <span>{Math.round((l.filled / l.total) * 100)}%</span>
                  </div>

                  {l.status !== "ended" && (
                    <button style={{ ...styles.btn(l.status === "live" ? "#22c55e" : "#555"), padding: "7px", fontSize: 11 }}>
                      {l.status === "live" ? "PARTICIPATE" : "NOTIFY ME"}
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* STORE PAGE */}
      {page === "store" && (
        <div style={{ maxWidth: 900, margin: "0 auto", padding: 20 }}>
          {/* Header */}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
            <div>
              <div style={{ fontWeight: 700, fontSize: 16, letterSpacing: "0.05em" }}>APP STORE</div>
              <div style={{ color: "#555", fontSize: 10, marginTop: 2 }}>Purchase AI app access with CAPX tokens</div>
            </div>
            <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
              <input
                placeholder="Search apps..."
                value={storeSearch}
                onChange={e => setStoreSearch(e.target.value)}
                style={{ ...styles.input, width: 180, padding: "5px 10px", fontSize: 11 }}
              />
              <div style={{ background: "#111", border: "1px solid #1e1e1e", borderRadius: 4, padding: "5px 10px", fontSize: 10, color: "#888" }}>
                BAL: <span style={{ color: "#f59e0b", fontWeight: 700 }}>5,000 CAPX</span>
              </div>
            </div>
          </div>

          {/* Stats bar */}
          <div style={{ ...styles.statGrid, marginBottom: 16, borderRadius: 6, overflow: "hidden" }}>
            {[["APPS LISTED", "8"], ["TOTAL INSTALLS", "124K+"], ["AVG RATING", "4.6 ★"], ["CAPX SPENT", "$48.2K"]].map(([l, v]) => (
              <div key={l} style={styles.statCell}>
                <div style={styles.statLabel}>{l}</div>
                <div style={{ ...styles.statVal, fontSize: 12 }}>{v}</div>
              </div>
            ))}
          </div>

          {/* Category filter */}
          <div style={{ ...styles.filterBar, marginBottom: 12, padding: "8px 0" }}>
            <span style={{ color: "#444", fontSize: 10, marginRight: 4 }}>CATEGORY:</span>
            {["All", "AI Assistant", "Health", "Finance", "Developer", "Creative", "Gaming", "Research", "Productivity"].map(c => (
              <button key={c} style={styles.filterBtn(storeFilter === c)} onClick={() => setStoreFilter(c)}>{c}</button>
            ))}
          </div>

          {/* App grid */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 10 }}>
            {STORE_ITEMS
              .filter(item => (storeFilter === "All" || item.category === storeFilter) &&
                (!storeSearch || item.name.toLowerCase().includes(storeSearch.toLowerCase()) || item.category.toLowerCase().includes(storeSearch.toLowerCase())))
              .map(item => (
                <div key={item.id} style={{ ...styles.card, display: "flex", flexDirection: "column", gap: 10, position: "relative" }}>
                  {item.badge && (
                    <span style={{ position: "absolute", top: 10, right: 10, ...styles.pill(item.badge === "NEW" ? "#3b82f6" : item.badge === "HOT" ? "#ef4444" : item.badge === "FEATURED" ? "#6366f1" : item.badge === "TOP RATED" ? "#22c55e" : "#f59e0b") }}>
                      {item.badge}
                    </span>
                  )}

                  <div style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
                    <div style={{ width: 44, height: 44, borderRadius: 10, background: item.color + "22", border: `1px solid ${item.color}44`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, flexShrink: 0, color: item.color }}>
                      {item.name[0]}
                    </div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontWeight: 700, fontSize: 12, marginBottom: 1 }}>{item.name}</div>
                      <div style={{ display: "flex", gap: 5, alignItems: "center" }}>
                        <CategoryBadge cat={item.category} />
                        <span style={{ color: "#555", fontSize: 9 }}>${item.ticker}</span>
                      </div>
                    </div>
                  </div>

                  <div style={{ color: "#666", fontSize: 10, lineHeight: 1.5 }}>{item.description}</div>

                  <div style={{ display: "flex", justifyContent: "space-between", color: "#555", fontSize: 9 }}>
                    <span>★ {item.rating} ({item.reviews.toLocaleString()} reviews)</span>
                    <span>{item.installs} installs</span>
                  </div>

                  <div style={{ display: "flex", gap: 6, alignItems: "center", marginTop: "auto" }}>
                    <button style={{ ...styles.btn(item.color), flex: 1, padding: "7px", fontSize: 10, color: "#000" }}>
                      GET — {item.price.toLocaleString()} CAPX
                    </button>
                    <button style={{ padding: "7px 10px", background: "#1a1a1a", border: "1px solid #2a2a2a", color: "#888", borderRadius: 4, cursor: "pointer", fontFamily: "inherit", fontSize: 10 }}>
                      ♡
                    </button>
                  </div>
                </div>
              ))}
          </div>

          {STORE_ITEMS.filter(item => (storeFilter === "All" || item.category === storeFilter) && (!storeSearch || item.name.toLowerCase().includes(storeSearch.toLowerCase()))).length === 0 && (
            <div style={{ textAlign: "center", color: "#444", padding: 40, fontSize: 11 }}>No apps found matching your search.</div>
          )}
        </div>
      )}

      {/* WALLET PAGE */}
      {page === "wallet" && (
        <div style={{ maxWidth: 640, margin: "0 auto", padding: 20 }}>
          <div style={{ ...styles.card, marginBottom: 12, textAlign: "center" }}>
            <div style={{ color: "#555", fontSize: 10, marginBottom: 4 }}>TOTAL PORTFOLIO VALUE</div>
            <div style={{ fontSize: 28, fontWeight: 700 }}>${totalWallet.toFixed(2)}</div>
            <div style={{ color: "#22c55e", fontSize: 11, marginTop: 2 }}>+$12.41 (4.28%) today</div>
            <div style={{ display: "flex", justifyContent: "center", gap: 8, marginTop: 10 }}>
              {["SEND","RECEIVE","SWAP"].map(a => (
                <button key={a} style={{ padding: "6px 16px", background: "#1a1a1a", border: "1px solid #2a2a2a", color: "#e2e8f0", borderRadius: 4, cursor: "pointer", fontFamily: "inherit", fontSize: 10, letterSpacing: "0.08em" }}>{a}</button>
              ))}
            </div>
          </div>

          <div style={styles.tabBar(3)}>
            {["portfolio","activity","nfts"].map(t => (
              <button key={t} style={styles.tabBtn(walletTab === t)} onClick={() => setWalletTab(t)}>{t.toUpperCase()}</button>
            ))}
          </div>

          {walletTab === "portfolio" && (
            <div>
              {/* Donut placeholder */}
              <div style={{ ...styles.card, margin: "10px 0", display: "flex", alignItems: "center", gap: 20 }}>
                <svg width="80" height="80" viewBox="0 0 80 80">
                  {WALLET_TOKENS.map((t, i) => {
                    const pct = t.value / totalWallet;
                    const prev = WALLET_TOKENS.slice(0, i).reduce((s, x) => s + x.value / totalWallet, 0);
                    const startAngle = prev * 2 * Math.PI - Math.PI / 2;
                    const endAngle = (prev + pct) * 2 * Math.PI - Math.PI / 2;
                    const x1 = 40 + 32 * Math.cos(startAngle);
                    const y1 = 40 + 32 * Math.sin(startAngle);
                    const x2 = 40 + 32 * Math.cos(endAngle);
                    const y2 = 40 + 32 * Math.sin(endAngle);
                    const large = pct > 0.5 ? 1 : 0;
                    return <path key={t.ticker} d={`M40,40 L${x1},${y1} A32,32 0 ${large},1 ${x2},${y2} Z`} fill={t.color} opacity="0.8" />;
                  })}
                  <circle cx="40" cy="40" r="18" fill="#111" />
                </svg>
                <div style={{ flex: 1 }}>
                  {WALLET_TOKENS.map(t => (
                    <div key={t.ticker} style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
                      <span style={{ display: "flex", alignItems: "center", gap: 6 }}>
                        <span style={{ width: 6, height: 6, borderRadius: "50%", background: t.color, display: "inline-block" }} />
                        <span style={{ color: "#888", fontSize: 10 }}>{t.ticker}</span>
                      </span>
                      <span style={{ fontSize: 10, color: "#e2e8f0" }}>{((t.value / totalWallet) * 100).toFixed(1)}%</span>
                    </div>
                  ))}
                </div>
              </div>

              <table style={styles.table}>
                <thead><tr>{["TOKEN","AMOUNT","VALUE","24H","P&L"].map(h => <th key={h} style={styles.th}>{h}</th>)}</tr></thead>
                <tbody>
                  {WALLET_TOKENS.map((t, i) => (
                    <tr key={t.ticker} style={styles.tr(i)}>
                      <td style={styles.td}>
                        <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
                          <div style={{ width: 20, height: 20, borderRadius: 4, background: t.color + "33", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 9, color: t.color }}>{t.name[0]}</div>
                          <div>
                            <div style={{ color: "#e2e8f0", fontWeight: 600, fontSize: 11 }}>{t.ticker}</div>
                            <div style={{ color: "#555", fontSize: 9 }}>{t.name}</div>
                          </div>
                        </div>
                      </td>
                      <td style={styles.td}>{t.amount.toLocaleString()}</td>
                      <td style={styles.td}>${t.value.toFixed(2)}</td>
                      <td style={{ ...styles.td, ...(t.change > 0 ? styles.green : styles.red) }}>{t.change > 0 ? "+" : ""}{t.change}%</td>
                      <td style={{ ...styles.td, ...styles.green }}>+${(t.value * 0.12).toFixed(2)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {walletTab === "activity" && (
            <table style={styles.table}>
              <thead><tr>{["TIME","TYPE","TOKEN","AMOUNT","STATUS"].map(h => <th key={h} style={styles.th}>{h}</th>)}</tr></thead>
              <tbody>
                {[["2h ago","Buy","KIRRIN","384.52 CAPX","Confirmed"],["5h ago","Sell","BITE","120.00 CAPX","Confirmed"],["1d ago","Receive","CAPX","500 CAPX","Confirmed"],["2d ago","Swap","NEXUS → KIRRIN","200 CAPX","Confirmed"]].map(([t,ty,tk,a,s], i) => (
                  <tr key={i} style={styles.tr(i)}>
                    <td style={{ ...styles.td, color: "#555" }}>{t}</td>
                    <td style={styles.td}><span style={styles.tag(ty === "Buy" || ty === "Receive" ? "#22c55e" : ty === "Swap" ? "#6366f1" : "#ef4444")}>{ty}</span></td>
                    <td style={{ ...styles.td, color: "#888" }}>{tk}</td>
                    <td style={styles.td}>{a}</td>
                    <td style={{ ...styles.td, ...styles.green }}>{s}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}

          {walletTab === "nfts" && (
            <div style={{ padding: 20, color: "#444", textAlign: "center" }}>No NFTs in this wallet yet.</div>
          )}
        </div>
      )}

      {/* PROFILE PAGE */}
      {page === "profile" && (
        <div style={{ maxWidth: 640, margin: "0 auto", padding: 20 }}>
          <div style={{ ...styles.card, marginBottom: 12, display: "flex", gap: 14, alignItems: "center" }}>
            <div style={{ width: 52, height: 52, borderRadius: "50%", background: "#1e1e1e", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22 }}>⚇</div>
            <div>
              <div style={{ fontWeight: 700, fontSize: 14 }}>0xA3C2...9d41</div>
              <div style={{ color: "#555", fontSize: 10 }}>Joined 6 months ago · 🇮🇳 India</div>
              <div style={{ display: "flex", gap: 6, marginTop: 4 }}>
                <span style={styles.pill("#f59e0b")}>🔥 DEGEN</span>
                <span style={styles.pill("#22c55e")}>💎 EARLY HOLDER</span>
                <span style={styles.pill("#6366f1")}>🏆 TOP 500</span>
              </div>
            </div>
            <button style={{ marginLeft: "auto", ...styles.btn("#1e1e1e"), width: "auto", padding: "6px 14px", color: "#888", border: "1px solid #2a2a2a" }}>SHARE</button>
          </div>

          {/* Trader stats */}
          <div style={{ ...styles.statGrid, marginBottom: 12, borderRadius: 6, overflow: "hidden" }}>
            {[["TOTAL VOLUME", "$12,401"], ["WIN RATE", "67%"], ["BEST TRADE", "+412%"], ["TOTAL TRADES", "148"], ["TOKENS HELD", "4"], ["AVG HOLD TIME", "12d"]].map(([l, v]) => (
              <div key={l} style={styles.statCell}>
                <div style={styles.statLabel}>{l}</div>
                <div style={styles.statVal}>{v}</div>
              </div>
            ))}
          </div>

          {/* Holdings */}
          <div style={{ ...styles.card, marginBottom: 12 }}>
            <div style={{ color: "#444", fontSize: 10, letterSpacing: "0.08em", marginBottom: 8 }}>HOLDINGS</div>
            {WALLET_TOKENS.map((t, i) => (
              <div key={t.ticker} style={{ display: "flex", justifyContent: "space-between", padding: "5px 0", borderBottom: "1px solid #111" }}>
                <span style={{ display: "flex", gap: 6, alignItems: "center" }}>
                  <span style={{ color: t.color, fontSize: 10 }}>●</span>
                  <span style={{ color: "#888" }}>{t.ticker}</span>
                </span>
                <span style={{ color: "#e2e8f0" }}>${t.value.toFixed(2)}</span>
              </div>
            ))}
          </div>

          {/* Referral */}
          <div style={styles.card}>
            <div style={{ color: "#444", fontSize: 10, letterSpacing: "0.08em", marginBottom: 8 }}>REFERRAL</div>
            <div style={{ display: "flex", gap: 8 }}>
              <input value="capx.app/ref/0xA3C2" readOnly style={{ ...styles.input, color: "#888" }} />
              <button style={{ ...styles.btn("#1a1a1a"), width: "auto", padding: "8px 14px", color: "#888", border: "1px solid #2a2a2a", whiteSpace: "nowrap" }}>COPY</button>
            </div>
            <div style={{ marginTop: 8, color: "#555", fontSize: 10 }}>3 referrals · 150 CAPX earned</div>
          </div>
        </div>
      )}
    </div>
  );
}
