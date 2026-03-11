import React, { useMemo } from 'react';
import {
  BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, Legend,
} from 'recharts';
import StatCard from '../components/StatCard';
import { icons } from '../icons';
import { CAT_COLORS, MONTHS, formatCurrency } from '../constants';

export default function Analytics({ transactions, theme }) {
  const totalExpense = useMemo(() => transactions.filter(t => t.type === "expense").reduce((s, t) => s + t.amount, 0), [transactions]);
  const avgExpense   = useMemo(() => {
    const exp = transactions.filter(t => t.type === "expense");
    return exp.length ? totalExpense / exp.length : 0;
  }, [transactions, totalExpense]);

  const uniqueCats = useMemo(() =>
    new Set(transactions.filter(t => t.type === "expense").map(t => t.category)).size,
  [transactions]);

  const categoryData = useMemo(() => {
    const map = {};
    transactions.filter(t => t.type === "expense").forEach(t => {
      map[t.category] = (map[t.category] || 0) + t.amount;
    });
    return Object.entries(map).map(([name, value]) => ({ name, value }));
  }, [transactions]);

  const monthlyData = useMemo(() => {
    const map = {};
    transactions.forEach(t => {
      if (!t.date) return;
      const d = new Date(t.date);
      const key = `${d.getFullYear()}-${d.getMonth()}`;
      if (!map[key]) map[key] = { month: MONTHS[d.getMonth()], income: 0, expense: 0, _sort: d.getFullYear() * 100 + d.getMonth() };
      if (t.type === "income") map[key].income += t.amount;
      else map[key].expense += t.amount;
    });
    return Object.values(map).sort((a, b) => a._sort - b._sort).slice(-6);
  }, [transactions]);

  const card = { background: theme.card, border: `1px solid ${theme.cardBorder}`, borderRadius: 16, padding: "20px 24px" };

  return (
    <div>
      <div style={{ marginBottom: 20 }}>
        <h1 style={{ margin: 0, fontSize: 24, fontWeight: 800, color: theme.text }}>Analytics</h1>
        <p style={{ margin: "4px 0 0", fontSize: 13, color: theme.sub }}>Spending insights and trends</p>
      </div>

      <div style={{ display: "flex", gap: 14, marginBottom: 20, flexWrap: "wrap" }}>
        <StatCard theme={theme} label="Total Spent"     value={formatCurrency(totalExpense)} icon={icons.expense}   color="#ef4444" bg="rgba(239,68,68,0.12)" />
        <StatCard theme={theme} label="Avg. Expense"    value={formatCurrency(avgExpense)}   icon={icons.analytics} color="#6366f1" bg="rgba(99,102,241,0.12)" />
        <StatCard theme={theme} label="Categories Used" value={uniqueCats}                   icon={icons.budgets}   color="#10b981" bg="rgba(16,185,129,0.12)" />
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginBottom: 20 }}>
        <div style={card}>
          <div style={{ fontSize: 14, fontWeight: 700, color: theme.text, marginBottom: 16 }}>↗ Monthly Spending</div>
          {monthlyData.length === 0 ? <NoData h={220} theme={theme} /> : (
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={monthlyData}>
                <CartesianGrid strokeDasharray="3 3" stroke={theme.chartGrid} />
                <XAxis dataKey="month" tick={{ fill: theme.sub, fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: theme.sub, fontSize: 11 }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ background: theme.card, border: `1px solid ${theme.cardBorder}`, borderRadius: 10, color: theme.text }} formatter={v => formatCurrency(v)} />
                <Legend wrapperStyle={{ color: theme.sub, fontSize: 12 }} />
                <Bar dataKey="income"  fill="#10b981" radius={[4,4,0,0]} name="Income" />
                <Bar dataKey="expense" fill="#ef4444" radius={[4,4,0,0]} name="Expense" />
              </BarChart>
            </ResponsiveContainer>
          )}
        </div>
        <div style={card}>
          <div style={{ fontSize: 14, fontWeight: 700, color: theme.text, marginBottom: 16 }}>◕ Category Distribution</div>
          {categoryData.length === 0 ? <NoData h={220} theme={theme} /> : (
            <ResponsiveContainer width="100%" height={220}>
              <PieChart>
                <Pie data={categoryData} cx="50%" cy="50%" outerRadius={80} dataKey="value"
                  label={({ name, percent }) => `${(percent * 100).toFixed(0)}%`}>
                  {categoryData.map((_, i) => <Cell key={i} fill={CAT_COLORS[i % CAT_COLORS.length]} />)}
                </Pie>
                <Tooltip contentStyle={{ background: theme.card, border: `1px solid ${theme.cardBorder}`, borderRadius: 10 }} formatter={v => formatCurrency(v)} />
                <Legend wrapperStyle={{ color: theme.sub, fontSize: 12 }} />
              </PieChart>
            </ResponsiveContainer>
          )}
        </div>
      </div>

      {categoryData.length > 0 && (
        <div style={card}>
          <div style={{ fontSize: 14, fontWeight: 700, color: theme.text, marginBottom: 16 }}>Spending Breakdown</div>
          {[...categoryData].sort((a, b) => b.value - a.value).map((c, i) => {
            const pct = totalExpense ? (c.value / totalExpense * 100) : 0;
            return (
              <div key={c.name} style={{ marginBottom: 14 }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <span style={{ width: 10, height: 10, borderRadius: "50%", background: CAT_COLORS[i % CAT_COLORS.length], display: "inline-block" }} />
                    <span style={{ fontSize: 13, color: theme.text, fontWeight: 600 }}>{c.name}</span>
                  </div>
                  <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
                    <span style={{ fontSize: 13, fontWeight: 700, color: theme.text }}>{formatCurrency(c.value)}</span>
                    <span style={{ fontSize: 11, color: theme.sub }}>{pct.toFixed(1)}%</span>
                  </div>
                </div>
                <div style={{ height: 6, background: theme.input, borderRadius: 4, overflow: "hidden" }}>
                  <div style={{ height: "100%", width: `${pct}%`, background: CAT_COLORS[i % CAT_COLORS.length], borderRadius: 4 }} />
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

function NoData({ h, theme }) {
  return <div style={{ height: h, display: "flex", alignItems: "center", justifyContent: "center", color: theme.sub, fontSize: 13 }}>No data available</div>;
}
