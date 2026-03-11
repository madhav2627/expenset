import React, { useState, useMemo } from 'react';
import { icons } from '../icons';
import { CATEGORIES, INCOME_CATEGORIES, formatCurrency, formatDate } from '../constants';

export default function Transactions({ transactions, onEdit, onDelete, theme }) {
  const [search, setSearch]     = useState("");
  const [filterCat, setFilterCat] = useState("All");

  const filtered = useMemo(() => {
    return transactions
      .filter(t => {
        const matchCat = filterCat === "All" || t.category === filterCat;
        const matchSearch = !search ||
          t.title.toLowerCase().includes(search.toLowerCase()) ||
          t.category.toLowerCase().includes(search.toLowerCase());
        return matchCat && matchSearch;
      })
      .sort((a, b) => new Date(b.date) - new Date(a.date));
  }, [transactions, filterCat, search]);

  const allCats = [...CATEGORIES, ...INCOME_CATEGORIES];
  const card = { background: theme.card, border: `1px solid ${theme.cardBorder}`, borderRadius: 16, padding: "20px 24px" };
  const inp  = { background: theme.input, border: `1px solid ${theme.inputBorder}`, borderRadius: 10, padding: "10px 14px", color: theme.text, fontSize: 14, outline: "none" };

  return (
    <div>
      <div style={{ marginBottom: 20 }}>
        <h1 style={{ margin: 0, fontSize: 24, fontWeight: 800, color: theme.text }}>Transactions</h1>
        <p style={{ margin: "4px 0 0", fontSize: 13, color: theme.sub }}>View and manage all your transactions</p>
      </div>

      <div style={card}>
        {/* Search + Filter */}
        <div style={{ display: "flex", gap: 12, marginBottom: 20, flexWrap: "wrap" }}>
          <div style={{ flex: 1, minWidth: 200, display: "flex", alignItems: "center", gap: 10, ...inp }}>
            <span style={{ color: theme.sub }}>{icons.search}</span>
            <input
              style={{ flex: 1, background: "transparent", border: "none", outline: "none", color: theme.text, fontSize: 14 }}
              placeholder="Search transactions..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 8, ...inp }}>
            <span style={{ color: theme.sub }}>{icons.filter}</span>
            <select
              style={{ background: "transparent", border: "none", outline: "none", color: theme.text, fontSize: 13, cursor: "pointer", fontFamily: "inherit" }}
              value={filterCat}
              onChange={(e) => setFilterCat(e.target.value)}
            >
              <option value="All">All Categories</option>
              {allCats.map(c => <option key={c}>{c}</option>)}
            </select>
          </div>
        </div>

        {filtered.length === 0 ? (
          <div style={{ textAlign: "center", padding: "60px 0", color: theme.sub }}>
            <div style={{ fontSize: 48, marginBottom: 12 }}>📦</div>
            <div style={{ fontWeight: 700, fontSize: 16, marginBottom: 6, color: theme.text }}>No transactions yet</div>
            <div style={{ fontSize: 13 }}>Add your first expense to get started</div>
          </div>
        ) : (
          <>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 2fr 1fr 80px", padding: "8px 12px", color: theme.sub, fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.05em", borderBottom: `1px solid ${theme.cardBorder}` }}>
              <span>Date</span><span>Category</span><span>Description</span>
              <span style={{ textAlign: "right" }}>Amount</span>
              <span style={{ textAlign: "center" }}>Actions</span>
            </div>
            {filtered.map(t => (
              <div key={t.id} style={{ display: "grid", gridTemplateColumns: "1fr 1fr 2fr 1fr 80px", padding: "13px 12px", borderRadius: 8, alignItems: "center", borderBottom: `1px solid ${theme.cardBorder}` }}>
                <span style={{ fontSize: 12, color: theme.sub }}>{formatDate(t.date)}</span>
                <span>
                  <span style={{ background: theme.accentSoft, color: theme.accent, borderRadius: 6, padding: "3px 8px", fontSize: 11, fontWeight: 600 }}>
                    {t.category}
                  </span>
                </span>
                <div>
                  <div style={{ fontSize: 13, color: theme.text, fontWeight: 500 }}>{t.title}</div>
                  {t.notes && <div style={{ fontSize: 11, color: theme.sub, marginTop: 2 }}>{t.notes}</div>}
                </div>
                <span style={{ textAlign: "right", fontWeight: 700, fontSize: 14, color: t.type === "income" ? theme.green : theme.red }}>
                  {t.type === "income" ? "+" : "-"}{formatCurrency(t.amount)}
                </span>
                <div style={{ display: "flex", gap: 6, justifyContent: "center" }}>
                  <button onClick={() => onEdit(t)} style={{ background: theme.accentSoft, color: theme.accent, border: "none", borderRadius: 7, padding: "6px 8px", cursor: "pointer", display: "flex" }}>{icons.edit}</button>
                  <button onClick={() => onDelete(t.id)} style={{ background: "rgba(239,68,68,0.1)", color: "#ef4444", border: "none", borderRadius: 7, padding: "6px 8px", cursor: "pointer", display: "flex" }}>{icons.trash}</button>
                </div>
              </div>
            ))}
          </>
        )}
      </div>
    </div>
  );
}
