import React from 'react';
import { icons } from '../icons';

const NAV_ITEMS = [
  { id: "dashboard",    label: "Dashboard",    icon: icons.dashboard },
  { id: "transactions", label: "Transactions", icon: icons.transactions },
  { id: "analytics",    label: "Analytics",    icon: icons.analytics },
  { id: "budgets",      label: "Budgets",      icon: icons.budgets },
];

export default function Sidebar({ page, setPage, open, theme }) {
  return (
    <div style={{
      width: open ? 220 : 64,
      background: theme.sidebar,
      borderRight: `1px solid ${theme.cardBorder}`,
      display: "flex", flexDirection: "column",
      transition: "width 0.25s",
      overflow: "hidden", flexShrink: 0,
    }}>
      {/* Logo */}
      <div style={{
        padding: "20px 16px",
        display: "flex", alignItems: "center", gap: 10,
        borderBottom: `1px solid ${theme.cardBorder}`,
      }}>
        <div style={{
          width: 32, height: 32, borderRadius: 10,
          background: theme.accent, flexShrink: 0,
          display: "flex", alignItems: "center", justifyContent: "center",
        }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
            <line x1="12" y1="1" x2="12" y2="23"/>
            <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>
          </svg>
        </div>
        {open && (
          <span style={{ fontWeight: 800, fontSize: 16, color: theme.text, whiteSpace: "nowrap" }}>
            ExpenseIQ
          </span>
        )}
      </div>

      {/* Nav */}
      <nav style={{ flex: 1, padding: "12px 8px" }}>
        {NAV_ITEMS.map((item) => {
          const active = page === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setPage(item.id)}
              style={{
                width: "100%", display: "flex", alignItems: "center",
                gap: 12, padding: "10px 12px", borderRadius: 10,
                border: "none", cursor: "pointer", marginBottom: 3,
                background: active ? theme.accentSoft : "transparent",
                color: active ? theme.accent : theme.sub,
                fontWeight: active ? 700 : 500, fontSize: 14,
                textAlign: "left", transition: "all 0.15s",
                fontFamily: "inherit",
              }}
            >
              <span style={{ flexShrink: 0 }}>{item.icon}</span>
              {open && <span style={{ whiteSpace: "nowrap" }}>{item.label}</span>}
            </button>
          );
        })}
      </nav>

      {/* Settings at bottom */}
      <div style={{ padding: "0 8px 16px" }}>
        <button
          onClick={() => setPage("settings")}
          style={{
            width: "100%", display: "flex", alignItems: "center",
            gap: 12, padding: "10px 12px", borderRadius: 10,
            border: "none", cursor: "pointer",
            background: page === "settings" ? theme.accentSoft : "transparent",
            color: page === "settings" ? theme.accent : theme.sub,
            fontWeight: page === "settings" ? 700 : 500, fontSize: 14,
            textAlign: "left", fontFamily: "inherit",
          }}
        >
          <span style={{ flexShrink: 0 }}>{icons.settings}</span>
          {open && <span>Settings</span>}
        </button>
      </div>
    </div>
  );
}
