import React from 'react';

export default function StatCard({ label, value, icon, color, bg, theme }) {
  return (
    <div style={{
      background: theme.card,
      border: `1px solid ${theme.cardBorder}`,
      borderRadius: 16,
      padding: "20px 24px",
      flex: 1,
      minWidth: 160,
    }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
        <div>
          <div style={{
            fontSize: 11, color: theme.sub, fontWeight: 700,
            marginBottom: 8, textTransform: "uppercase", letterSpacing: "0.06em",
          }}>
            {label}
          </div>
          <div style={{ fontSize: 22, fontWeight: 800, color: theme.text, letterSpacing: "-0.03em" }}>
            {value}
          </div>
        </div>
        <div style={{
          width: 42, height: 42, borderRadius: 12,
          background: bg || "rgba(99,102,241,0.12)",
          display: "flex", alignItems: "center", justifyContent: "center",
          color: color || theme.accent,
        }}>
          {icon}
        </div>
      </div>
    </div>
  );
}
