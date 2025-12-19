import React, { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

const STORAGE_KEY = "cv_records_v1";

function readRecords() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function writeRecords(records) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
}

export default function CustomerPortalScreen() {
  const navigate = useNavigate();
  const [q, setQ] = useState("");
  const [records, setRecords] = useState(() => readRecords());

  const filtered = useMemo(() => {
    const needle = q.trim().toLowerCase();
    if (!needle) return records;
    return records.filter((r) => {
      const hay = `${r.address || ""} ${r.service || ""} ${r.propertyType || ""} ${r.id || ""}`.toLowerCase();
      return hay.includes(needle);
    });
  }, [q, records]);

  function clearAll() {
    if (!confirm("Delete ALL saved quotes/invoices?")) return;
    writeRecords([]);
    setRecords([]);
  }

  function removeOne(id) {
    const next = records.filter((r) => r.id !== id);
    writeRecords(next);
    setRecords(next);
  }

  function openInvoice(rec) {
    // Re-open invoice screen using the saved state
    navigate("/invoice", { state: rec.payload });
  }

  return (
    <div style={styles.page}>
      <div style={styles.top}>
        <h1 style={styles.title}>Customer Portal</h1>
        <button style={styles.secondaryBtn} onClick={clearAll}>Clear All</button>
      </div>

      <div style={styles.searchRow}>
        <input
          style={styles.input}
          placeholder="Search by address, service, id…"
          value={q}
          onChange={(e) => setQ(e.target.value)}
        />
        <button style={styles.primaryBtn} onClick={() => navigate("/")}>
          New Quote
        </button>
      </div>

      {!filtered.length ? (
        <div style={styles.empty}>
          <strong>No saved quotes/invoices yet.</strong>
          <div style={styles.muted}>Create a quote → review summary → it will appear here.</div>
        </div>
      ) : (
        <div style={styles.grid}>
          {filtered
            .slice()
            .sort((a, b) => b.createdAt - a.createdAt)
            .map((r) => (
              <div key={r.id} style={styles.card}>
                <div style={styles.cardTop}>
                  <div>
                    <div style={styles.badge}>{r.type.toUpperCase()}</div>
                    <div style={styles.addr}>{r.address || "—"}</div>
                    <div style={styles.meta}>
                      {r.serviceLabel} · {r.propertyLabel}
                    </div>
                    <div style={styles.meta}>
                      {new Date(r.createdAt).toLocaleString()}
                    </div>
                  </div>

                  <div style={styles.right}>
                    <div style={styles.total}>${r.total}</div>
                    <div style={styles.id}>{r.id}</div>
                  </div>
                </div>

                <div style={styles.actions}>
                  <button style={styles.primaryBtn} onClick={() => openInvoice(r)}>
                    Open Invoice
                  </button>
                  <button style={styles.secondaryBtn} onClick={() => removeOne(r.id)}>
                    Delete
                  </button>
                </div>
              </div>
            ))}
        </div>
      )}
    </div>
  );
}

const styles = {
  page: { padding: 28, maxWidth: 1100 },
  top: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 },
  title: { fontSize: 28, fontWeight: 900 },

  searchRow: { display: "flex", gap: 12, marginBottom: 18, flexWrap: "wrap" },
  input: { flex: 1, minWidth: 240, padding: 12, borderRadius: 12, border: "1px solid #ccc" },

  empty: { padding: 18, borderRadius: 16, border: "1px dashed #ccc", background: "#fafafa" },
  muted: { opacity: 0.7, marginTop: 6 },

  grid: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: 14 },
  card: { padding: 16, borderRadius: 18, border: "1px solid #ddd", background: "#fff" },
  cardTop: { display: "flex", justifyContent: "space-between", gap: 12 },

  badge: { display: "inline-block", fontSize: 11, fontWeight: 900, padding: "4px 10px", borderRadius: 999, background: "#e0f2fe" },
  addr: { fontSize: 15, fontWeight: 900, marginTop: 8 },
  meta: { fontSize: 12, opacity: 0.75, marginTop: 4 },

  right: { textAlign: "right" },
  total: { fontSize: 20, fontWeight: 900 },
  id: { fontSize: 11, opacity: 0.6, marginTop: 6 },

  actions: { display: "flex", gap: 10, marginTop: 14 },
  primaryBtn: { padding: "12px 16px", borderRadius: 14, border: "none", background: "#2563eb", color: "#fff", fontWeight: 900, cursor: "pointer" },
  secondaryBtn: { padding: "12px 16px", borderRadius: 14, border: "1px solid #ccc", background: "#f9fafb", fontWeight: 800, cursor: "pointer" },
};
