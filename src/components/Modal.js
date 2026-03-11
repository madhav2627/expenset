import React from 'react';
import { icons } from '../icons';

export default function Modal({ title, onClose, children, theme }) {
  return (
    <div
      style={{
        position: "fixed", inset: 0, background: "rgba(0,0,0,0.6)",
        zIndex: 1000, display: "flex", alignItems: "center",
        justifyContent: "center", padding: 16,
      }}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div style={{
        background: theme.card, border: `1px solid ${theme.cardBorder}`,
        borderRadius: 20, padding: "28px 28px 24px",
        width: "100%", maxWidth: 480, position: "relative",
      }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
          <h2 style={{ margin: 0, fontSize: 20, fontWeight: 800, color: theme.text }}>{title}</h2>
          <button
            onClick={onClose}
            style={{
              background: theme.hover, border: "none", borderRadius: 8,
              padding: 7, cursor: "pointer", color: theme.sub, display: "flex",
            }}
          >
            {icons.close}
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}
