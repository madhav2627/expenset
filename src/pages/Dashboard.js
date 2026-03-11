import React, { useMemo } from 'react';
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, PieChart, Pie, Cell,
} from 'recharts';
import StatCard from '../components/StatCard';
import { icons } from '../icons';
import { CAT_COLORS, MONTHS, formatCurrency, formatDate } from '../constants';

export default function Dashboard({ transactions, theme }) {
  const totalIncome  = useMemo(() => transactions.filter(t => t.type === "income").reduce((s, t) => s + t.amount, 0), [transactions]);
  const totalExpense = useMemo(() => transactions.filter(t => t.type === "expense").reduce((s, t) => s + t.amount, 0), [transactions]);
  const balance  = totalIncome - totalExpense;
  const savings  = Math.max(0, balance);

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

  const recentTx = [...transactions].sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 8);

  const card = { background: theme.card, border: `1px solid ${theme.cardBorder}`, borderRadius: 16, padding: "20px 24px" };

  return (
    <div>
      {/* Stat Cards */}
      <div style={{ display: "flex", gap: 14, flexWrap: "wrap", marginBottom: 20 }}>
        <StatCard theme={theme} label="Total Balance"   value={formatCurrency(balance)}      icon={icons.balance}  color="#6366f1" bg="rgba(99,102,241,0.12)" />
        <StatCard theme={theme} label="Total Expenses"  value={formatCurrency(totalExpense)} icon={icons.expense}  color="#ef4444" bg="rgba(239,68,68,0.12)" />
        <StatCard theme={theme} label="Total Income"    value={formatCurrency(totalIncome)}  icon={icons.income}   color="#10b981" bg="rgba(16,185,129,0.12)" />
        <StatCard theme={theme} label="Savings"         value={formatCurrency(savings)}      icon={icons.savings}  color="#f59e0b" bg="rgba(245,158,11,0.12)" />
      </div>

      {/* Charts */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginBottom: 20 }}>
        <div style={card}>
          <div style={{ fontSize: 14, fontWeight: 700, color: theme.text, marginBottom: 16 }}>↗ Expense Trend</div>
          {monthlyData.length === 0
            ? <Empty h={180} theme={theme} />
            : (
              <ResponsiveContainer width="100%" height={180}>
                <LineChart data={monthlyData}>
                  <CartesianGrid strokeDasharray="3 3" stroke={theme.chartGrid} />
                  <XAxis dataKey="month" tick={{ fill: theme.sub, fontSize: 11 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: theme.sub, fontSize: 11 }} axisLine={false} tickLine={false} />
                  <Tooltip contentStyle={{ background: theme.card, border: `1px solid ${theme.cardBorder}`, borderRadius: 10, color: theme.text }} formatter={v => formatCurrency(v)} />
                  <Line type="monotone" dataKey="expense" stroke="#ef4444" strokeWidth={2.5} dot={{ fill: "#ef4444", r: 4 }} name="Expense" />
                  <Line type="monotone" dataKey="income"  stroke="#10b981" strokeWidth={2.5} dot={{ fill: "#10b981", r: 4 }} name="Income" />
                </LineChart>
              </ResponsiveContainer>
            )}
        </div>
        <div style={card}>
          <div style={{ fontSize: 14, fontWeight: 700, color: theme.text, marginBottom: 16 }}>◕ Category Distribution</div>
          {categoryData.length === 0
            ? <Empty h={180} theme={theme} />
            : (
              <ResponsiveContainer width="100%" height={180}>
                <PieChart>
                  <Pie data={categoryData} cx="50%" cy="50%" outerRadius={70} dataKey="value"
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`} labelLine={false} fontSize={10}>
                    {categoryData.map((_, i) => <Cell key={i} fill={CAT_COLORS[i % CAT_COLORS.length]} />)}
                  </Pie>
                  <Tooltip contentStyle={{ background: theme.card, border: `1px solid ${theme.cardBorder}`, borderRadius: 10 }} formatter={v => formatCurrency(v)} />
                </PieChart>
              </ResponsiveContainer>
            )}
        </div>
      </div>

      {/* Recent Transactions */}
      <div style={card}>
        <div style={{ fontSize: 15, fontWeight: 700, color: theme.text, marginBottom: 16 }}>Recent Transactions</div>
        {recentTx.length === 0
          ? (
            <div style={{ textAlign: "center", padding: "40px 0", color: theme.sub }}>
              <div style={{ fontSize: 36, marginBottom: 8 }}>📋</div>
              <div style={{ fontWeight: 600, marginBottom: 4, color: theme.text }}>No transactions yet</div>
              <div style={{ fontSize: 13 }}>Add your first expense to get started</div>
            </div>
          )
          : (
            <>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 2fr 1fr", padding: "8px 12px", color: theme.sub, fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.05em", borderBottom: `1px solid ${theme.cardBorder}` }}>
                <span>Date</span><span>Category</span><span>Description</span><span style={{ textAlign: "right" }}>Amount</span>
              </div>
              {recentTx.map(t => (
                <div key={t.id} style={{ display: "grid", gridTemplateColumns: "1fr 1fr 2fr 1fr", padding: "11px 12px", borderRadius: 8, alignItems: "center" }}>
                  <span style={{ fontSize: 12, color: theme.sub }}>{formatDate(t.date)}</span>
                  <span><span style={{ background: theme.accentSoft, color: theme.accent, borderRadius: 6, padding: "3px 8px", fontSize: 11, fontWeight: 600 }}>{t.category}</span></span>
                  <span style={{ fontSize: 13, color: theme.text, fontWeight: 500 }}>{t.title}</span>
                  <span style={{ textAlign: "right", fontWeight: 700, fontSize: 14, color: t.type === "income" ? theme.green : theme.red }}>
                    {t.type === "income" ? "+" : "-"}{formatCurrency(t.amount)}
                  </span>
                </div>
              ))}
            </>
          )}
      </div>
    </div>
  );
}

function Empty({ h, theme }) {
  return (
    <div style={{ height: h, display: "flex", alignItems: "center", justifyContent: "center", color: theme.sub, fontSize: 13 }}>
      No data available
    </div>
  );
}
