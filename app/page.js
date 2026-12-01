"use client";

import { useEffect, useState } from "react";

function money(n) {
  return n.toLocaleString("en-US", { style: "currency", currency: "USD" });
}

export default function Home() {
  const [total, setTotal] = useState("");
  const [tip, setTip] = useState("15");
  const [people, setPeople] = useState("2");
  const [theme, setTheme] = useState("light");

  useEffect(() => {
    let saved = null;
    try {
      saved = localStorage.getItem("theme");
    } catch {}
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    setTheme(saved || (prefersDark ? "dark" : "light"));
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  function toggleTheme() {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    try {
      localStorage.setItem("theme", next);
    } catch {}
  }

  const bill = parseFloat(total);
  const tipPct = parseFloat(tip);
  const count = parseInt(people, 10);
  const valid = bill > 0 && tipPct >= 0 && count >= 1;

  let tipAmount = 0;
  let grand = 0;
  let each = 0;
  let remainder = 0;
  if (valid) {
    const cents = Math.round(bill * 100);
    const tipCents = Math.round(cents * (tipPct / 100));
    const grandCents = cents + tipCents;
    tipAmount = tipCents / 100;
    grand = grandCents / 100;
    each = Math.floor(grandCents / count) / 100;
    remainder = grandCents % count;
  }

  return (
    <main className="card">
      <div className="header">
        <h1>Bill Splitter</h1>
        <button type="button" className="theme-toggle" onClick={toggleTheme}>
          {theme === "dark" ? "☀️ Light" : "🌙 Dark"}
        </button>
      </div>

      <label>
        Bill total ($)
        <input
          type="number"
          inputMode="decimal"
          min="0"
          step="0.01"
          placeholder="0.00"
          value={total}
          onChange={(e) => setTotal(e.target.value)}
        />
      </label>

      <label>
        Tip (%)
        <div className="tips">
          {["0", "10", "15", "18", "20"].map((t) => (
            <button
              key={t}
              type="button"
              className={tip === t ? "active" : ""}
              onClick={() => setTip(t)}
            >
              {t}%
            </button>
          ))}
        </div>
        <input
          type="number"
          inputMode="decimal"
          min="0"
          value={tip}
          onChange={(e) => setTip(e.target.value)}
        />
      </label>

      <label>
        Number of people
        <input
          type="number"
          inputMode="numeric"
          min="1"
          step="1"
          value={people}
          onChange={(e) => setPeople(e.target.value)}
        />
      </label>

      <section className="result">
        {valid ? (
          <>
            <p>Tip: {money(tipAmount)}</p>
            <p>Total with tip: {money(grand)}</p>
            <p className="each">Each person pays {money(each)}</p>
            {remainder > 0 && (
              <p className="note">
                {remainder} {remainder === 1 ? "person pays" : "people pay"} one
                extra cent so the total adds up.
              </p>
            )}
          </>
        ) : (
          <p className="note">Enter a bill total to see the split.</p>
        )}
      </section>
    </main>
  );
}
