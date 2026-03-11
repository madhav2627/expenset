import React from 'react';
import { icons } from '../icons';
import { formatCurrency } from '../constants';

export default function Budgets({ budgets, transactions, onAdd, onDelete, theme }) {
  const budgetWithSpend = budgets.map(b => {
    const spent = transactions
      .filter(t => t.type === "expense" && t.category === b.category)
      .reduce((s, t) => s + t.amount, 0);
    return { ...b, spent, pct: b.limit ? Math.min(100, (spent / b.limit) * 100) : 0 };
  });

  const card = { background: theme.card, border: `1px solid ${theme.cardBorder}`, borderRadius: 16, padding: "20px 24px" };

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 20 }}>
        <div>
          <h1 style={{ margin: 0, fontSize: 24, fontWeight: 800, color: theme.text }}>Budgets</h1>
          <p style={{ margin: "4px 0 0", fontSize: 13, color: theme.sub }}>Track your spending against budget goals</p>
        </div>
        <button
          onClick={onAdd}
          style={{
            background: theme.accent, color: "#fff", border: "none",
            borderRadius: 10, padding: "10px 18px", fontWeight: 700,
            fontSize: 13, cursor: "pointer", display: "flex",
            alignItems: "center", gap: 8, fontFamily: "inherit",
          }}
        >
          {icons.plus} Set Budget
        </button>
      </div>

      {budgetWithSpend.length === 0 ? (
        <div style={{ ...card, textAlign: "center", padding: "60px 0" }}>
          <div style={{ fontSize: 48, marginBottom: 12 }}>🎯</div>
          <div style={{ fontWeight: 700, fontSize: 16, marginBottom: 6, color: theme.text }}>No budgets set</div>
          <div style={{ fontSize: 13, color: theme.sub }}>Create budget categories to track your spending goals</div>
        </div>
      ) : (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: 14 }}>
          {budgetWithSpend.map(b => {
            const over = b.spent > b.limit;
            const barColor = b.pct > 90 ? "#ef4444" : b.pct > 70 ? "#f59e0b" : "#10b981";
            return (
              <div key={b.id} style={card}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
                  <div>
                    <div style={{ fontSize: 15, fontWeight: 700, color: theme.text }}>{b.category}</div>
                    <div style={{ fontSize: 12, color: theme.sub, marginTop: 2 }}>
                      {formatCurrency(b.spent)} / {formatCurrency(b.limit)}
                    </div>
                  </div>
                  <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
                    <span style={{
                      fontSize: 12, fontWeight: 700,
                      color: over ? "#ef4444" : "#10b981",
                      background: over ? "rgba(239,68,68,0.1)" : "rgba(16,185,129,0.1)",
                      borderRadius: 6, padding: "3px 8px",
                    }}>
                      {over ? "Over budget!" : `${(100 - b.pct).toFixed(0)}% left`}
                    </span>
                    <button
                      onClick={() => onDelete(b.id)}
                      style={{ background: "rgba(239,68,68,0.1)", color: "#ef4444", border: "none", borderRadius: 7, padding: "5px 7px", cursor: "pointer", display: "flex" }}
                    >
                      {icons.trash}
                    </button>
                  </div>
                </div>
                <div style={{ height: 8, background: theme.input, borderRadius: 6, overflow: "hidden" }}>
                  <div style={{ height: "100%", width: `${b.pct}%`, background: barColor, borderRadius: 6, transition: "width 0.5s" }} />
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
