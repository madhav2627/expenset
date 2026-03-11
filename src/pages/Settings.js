import React from 'react';
import { icons } from '../icons';

export default function Settings({ dark, setDark, userName, setUserName, currency, setCurrency, onClearData, theme }) {
  const card = { background: theme.card, border: `1px solid ${theme.cardBorder}`, borderRadius: 16, padding: "20px 24px" };
  const inp  = {
    width: "100%", background: theme.input,
    border: `1px solid ${theme.inputBorder}`,
    borderRadius: 10, padding: "10px 14px",
    color: theme.text, fontSize: 14,
    outline: "none", boxSizing: "border-box",
    fontFamily: "inherit",
  };
  const lbl = { fontSize: 12, color: theme.sub, fontWeight: 700, marginBottom: 6, display: "block", letterSpacing: "0.05em", textTransform: "uppercase" };

  return (
    <div>
      <div style={{ marginBottom: 20 }}>
        <h1 style={{ margin: 0, fontSize: 24, fontWeight: 800, color: theme.text }}>Settings</h1>
        <p style={{ margin: "4px 0 0", fontSize: 13, color: theme.sub }}>Manage your preferences</p>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 14, maxWidth: 520 }}>
        {/* Profile */}
        <div style={card}>
          <div style={{ fontSize: 14, fontWeight: 700, color: theme.text, marginBottom: 16 }}>Profile</div>
          <label style={lbl}>Display Name</label>
          <input style={inp} placeholder="Your name" value={userName} onChange={e => setUserName(e.target.value)} />
        </div>

        {/* Appearance */}
        <div style={card}>
          <div style={{ fontSize: 14, fontWeight: 700, color: theme.text, marginBottom: 16 }}>Appearance</div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div>
              <div style={{ fontSize: 13, fontWeight: 600, color: theme.text }}>Dark Mode</div>
              <div style={{ fontSize: 12, color: theme.sub }}>Switch between light and dark theme</div>
            </div>
            <button
              onClick={() => setDark(d => !d)}
              style={{
                background: dark ? theme.accent : theme.input,
                border: `1px solid ${theme.inputBorder}`,
                borderRadius: 10, padding: "8px 16px", cursor: "pointer",
                color: dark ? "#fff" : theme.text, fontWeight: 600,
                fontSize: 13, display: "flex", alignItems: "center", gap: 8,
                fontFamily: "inherit",
              }}
            >
              {dark ? icons.moon : icons.sun} {dark ? "Dark" : "Light"}
            </button>
          </div>
        </div>

        {/* Currency */}
        <div style={card}>
          <div style={{ fontSize: 14, fontWeight: 700, color: theme.text, marginBottom: 16 }}>Currency</div>
          <select style={inp} value={currency} onChange={e => setCurrency(e.target.value)}>
            <option value="INR">₹ INR – Indian Rupee</option>
            <option value="USD">$ USD – US Dollar</option>
            <option value="EUR">€ EUR – Euro</option>
            <option value="GBP">£ GBP – British Pound</option>
          </select>
        </div>

        {/* Clear Data */}
        <div style={card}>
          <div style={{ fontSize: 14, fontWeight: 700, color: theme.text, marginBottom: 4 }}>Data</div>
          <div style={{ fontSize: 12, color: theme.sub, marginBottom: 16 }}>Permanently delete all your data</div>
          <button
            onClick={onClearData}
            style={{
              background: "rgba(239,68,68,0.1)", color: "#ef4444",
              border: "1px solid rgba(239,68,68,0.2)", borderRadius: 10,
              padding: "10px 20px", fontWeight: 600, fontSize: 13,
              cursor: "pointer", fontFamily: "inherit",
            }}
          >
            Clear All Data
          </button>
        </div>
      </div>
    </div>
  );
}
