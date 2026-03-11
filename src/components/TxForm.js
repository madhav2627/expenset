import React from 'react';
import { CATEGORIES, INCOME_CATEGORIES } from '../constants';

export default function TxForm({ form, setForm, modalType, onSubmit, onCancel, submitLabel, theme }) {
  const cats = modalType === "add-income" ? INCOME_CATEGORIES : CATEGORIES;

  const s = {
    input: {
      width: "100%", background: theme.input,
      border: `1px solid ${theme.inputBorder}`,
      borderRadius: 10, padding: "10px 14px",
      color: theme.text, fontSize: 14,
      outline: "none", boxSizing: "border-box",
    },
    label: {
      fontSize: 12, color: theme.sub, fontWeight: 700,
      marginBottom: 6, display: "block",
      letterSpacing: "0.05em", textTransform: "uppercase",
    },
  };

  return (
    <>
      <div style={{ marginBottom: 16 }}>
        <label style={s.label}>Title *</label>
        <input
          style={s.input}
          placeholder="e.g. Grocery Shopping"
          value={form.title}
          onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
        />
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginBottom: 16 }}>
        <div>
          <label style={s.label}>Amount *</label>
          <input
            style={s.input}
            type="number" min="0" step="0.01"
            placeholder="0.00"
            value={form.amount}
            onChange={(e) => setForm((f) => ({ ...f, amount: e.target.value }))}
          />
        </div>
        <div>
          <label style={s.label}>Category *</label>
          <select
            style={s.input}
            value={form.category}
            onChange={(e) => setForm((f) => ({ ...f, category: e.target.value }))}
          >
            <option value="">Select</option>
            {cats.map((c) => <option key={c}>{c}</option>)}
          </select>
        </div>
      </div>

      <div style={{ marginBottom: 16 }}>
        <label style={s.label}>Date *</label>
        <input
          style={s.input}
          type="date"
          value={form.date}
          onChange={(e) => setForm((f) => ({ ...f, date: e.target.value }))}
        />
      </div>

      <div style={{ marginBottom: 22 }}>
        <label style={s.label}>Notes (optional)</label>
        <textarea
          style={{ ...s.input, minHeight: 70, resize: "vertical" }}
          placeholder="Any additional notes..."
          value={form.notes}
          onChange={(e) => setForm((f) => ({ ...f, notes: e.target.value }))}
        />
      </div>

      <div style={{ display: "flex", gap: 10 }}>
        <button
          onClick={onCancel}
          style={{
            flex: 1, background: "transparent", color: theme.text,
            border: `1px solid ${theme.cardBorder}`,
            borderRadius: 10, padding: "11px 20px",
            fontWeight: 600, fontSize: 14, cursor: "pointer",
          }}
        >
          Cancel
        </button>
        <button
          onClick={onSubmit}
          style={{
            flex: 1, background: theme.accent, color: "#fff",
            border: "none", borderRadius: 10, padding: "12px 20px",
            fontWeight: 700, fontSize: 14, cursor: "pointer",
          }}
        >
          {submitLabel}
        </button>
      </div>
    </>
  );
}
