import React, { useState } from 'react';
import Sidebar      from './components/Sidebar';
import Modal        from './components/Modal';
import TxForm       from './components/TxForm';
import Dashboard    from './pages/Dashboard';
import Transactions from './pages/Transactions';
import Analytics    from './pages/Analytics';
import Budgets      from './pages/Budgets';
import Settings     from './pages/Settings';
import { icons }    from './icons';
import { CATEGORIES, getTheme } from './constants';

export default function App() {
  /* ── state ────────────────────────────────────────── */
  const [dark,          setDark]          = useState(true);
  const [page,          setPage]          = useState('dashboard');
  const [sidebarOpen,   setSidebarOpen]   = useState(true);
  const [modal,         setModal]         = useState(null);   // 'add-expense'|'add-income'|'edit-tx'|'add-budget'
  const [transactions,  setTransactions]  = useState([]);
  const [budgets,       setBudgets]       = useState([]);
  const [editTx,        setEditTx]        = useState(null);
  const [form,          setForm]          = useState({ title:'', amount:'', category:'', date:'', notes:'' });
  const [budgetForm,    setBudgetForm]    = useState({ category:'', limit:'' });
  const [notification,  setNotification]  = useState(null);
  const [userName,      setUserName]      = useState('');
  const [currency,      setCurrency]      = useState('INR');

  const theme = getTheme(dark);

  /* ── helpers ──────────────────────────────────────── */
  const showNotif = (msg, type = 'success') => {
    setNotification({ msg, type });
    setTimeout(() => setNotification(null), 3000);
  };

  const openAddModal = (type) => {
    setForm({ title:'', amount:'', category:'', date: new Date().toISOString().split('T')[0], notes:'' });
    setModal(type === 'income' ? 'add-income' : 'add-expense');
  };

  const openEdit = (tx) => {
    setEditTx(tx);
    setForm({ ...tx, amount: String(tx.amount) });
    setModal('edit-tx');
  };

  const submitTx = () => {
    if (!form.title || !form.amount || !form.category || !form.date) {
      showNotif('Please fill all required fields', 'error');
      return;
    }
    const tx = {
      id:       Date.now(),
      title:    form.title,
      amount:   parseFloat(form.amount),
      category: form.category,
      date:     form.date,
      notes:    form.notes,
      type:     modal === 'add-income' ? 'income' : 'expense',
    };
    setTransactions(prev => [...prev, tx]);
    setModal(null);
    showNotif('Transaction added!');
  };

  const submitEdit = () => {
    if (!form.title || !form.amount || !form.category || !form.date) {
      showNotif('Please fill all required fields', 'error');
      return;
    }
    setTransactions(prev =>
      prev.map(t => t.id === editTx.id ? { ...t, ...form, amount: parseFloat(form.amount) } : t)
    );
    setModal(null);
    showNotif('Transaction updated!');
  };

  const deleteTx = (id) => {
    setTransactions(prev => prev.filter(t => t.id !== id));
    showNotif('Transaction deleted');
  };

  const submitBudget = () => {
    if (!budgetForm.category || !budgetForm.limit) {
      showNotif('Please fill all fields', 'error');
      return;
    }
    setBudgets(prev => {
      const exists = prev.find(b => b.category === budgetForm.category);
      if (exists) return prev.map(b => b.category === budgetForm.category ? { ...b, limit: parseFloat(budgetForm.limit) } : b);
      return [...prev, { id: Date.now(), category: budgetForm.category, limit: parseFloat(budgetForm.limit) }];
    });
    setModal(null);
    showNotif('Budget saved!');
  };

  const deleteBudget = (id) => {
    setBudgets(prev => prev.filter(b => b.id !== id));
    showNotif('Budget removed');
  };

  const handleClearData = () => {
    if (window.confirm('Delete all data? This cannot be undone.')) {
      setTransactions([]);
      setBudgets([]);
      showNotif('All data cleared');
    }
  };

  /* ── shared styles ────────────────────────────────── */
  const inp = {
    background: theme.input, border: `1px solid ${theme.inputBorder}`,
    borderRadius: 10, padding: '10px 14px',
    color: theme.text, fontSize: 14, outline: 'none',
    fontFamily: 'inherit',
  };
  const lbl = { fontSize: 12, color: theme.sub, fontWeight: 700, marginBottom: 6, display: 'block', letterSpacing: '0.05em', textTransform: 'uppercase' };

  /* ── render ───────────────────────────────────────── */
  return (
    <div style={{ display:'flex', height:'100vh', background: theme.bg, fontFamily:"'DM Sans', sans-serif", overflow:'hidden' }}>

      {/* Global CSS overrides */}
      <style>{`
        *{box-sizing:border-box;}
        ::-webkit-scrollbar{width:5px;}
        ::-webkit-scrollbar-thumb{background:${theme.cardBorder};border-radius:3px;}
        select option{background:${theme.card};color:${theme.text};}
        input[type=date]::-webkit-calendar-picker-indicator{filter:${dark?'invert(1)':'none'};opacity:0.5;cursor:pointer;}
      `}</style>

      {/* Sidebar */}
      <Sidebar page={page} setPage={setPage} open={sidebarOpen} theme={theme} />

      {/* Main */}
      <div style={{ flex:1, display:'flex', flexDirection:'column', overflow:'hidden' }}>

        {/* Topbar */}
        <div style={{ height:60, borderBottom:`1px solid ${theme.cardBorder}`, display:'flex', alignItems:'center', padding:'0 20px', gap:12, background: theme.sidebar, flexShrink:0 }}>
          <button onClick={() => setSidebarOpen(o => !o)} style={{ background:'transparent', border:'none', cursor:'pointer', color: theme.sub, padding:4, display:'flex', borderRadius:8 }}>{icons.menu}</button>
          <div style={{ flex:1 }} />
          <button onClick={() => setDark(d => !d)} style={{ background: theme.input, border:`1px solid ${theme.inputBorder}`, borderRadius:9, padding:'7px 10px', cursor:'pointer', color: theme.sub, display:'flex' }}>
            {dark ? icons.sun : icons.moon}
          </button>
          <div style={{ width:34, height:34, borderRadius:10, background: theme.accent, display:'flex', alignItems:'center', justifyContent:'center', color:'#fff', fontWeight:700, fontSize:14, cursor:'pointer', userSelect:'none' }}>
            {userName ? userName[0].toUpperCase() : 'U'}
          </div>
        </div>

        {/* Page */}
        <div style={{ flex:1, overflow:'auto', padding:'24px' }}>
          {page === 'dashboard'    && <Dashboard    transactions={transactions} theme={theme} />}
          {page === 'transactions' && <Transactions transactions={transactions} onEdit={openEdit} onDelete={deleteTx} theme={theme} />}
          {page === 'analytics'    && <Analytics    transactions={transactions} theme={theme} />}
          {page === 'budgets'      && <Budgets      budgets={budgets} transactions={transactions} onAdd={() => { setBudgetForm({ category:'', limit:'' }); setModal('add-budget'); }} onDelete={deleteBudget} theme={theme} />}
          {page === 'settings'     && <Settings     dark={dark} setDark={setDark} userName={userName} setUserName={setUserName} currency={currency} setCurrency={setCurrency} onClearData={handleClearData} theme={theme} />}
        </div>
      </div>

      {/* FAB */}
      <div style={{ position:'fixed', bottom:28, right:28, display:'flex', flexDirection:'column', gap:10, alignItems:'flex-end', zIndex:100 }}>
        <button
          onClick={() => openAddModal('income')}
          style={{ background:'#10b981', color:'#fff', border:'none', borderRadius:14, padding:'10px 16px', fontWeight:700, fontSize:13, cursor:'pointer', boxShadow:'0 4px 20px rgba(16,185,129,0.35)', display:'flex', alignItems:'center', gap:8, whiteSpace:'nowrap', fontFamily:'inherit' }}
        >
          {icons.income} Add Income
        </button>
        <button
          onClick={() => openAddModal('expense')}
          style={{ background: theme.accent, color:'#fff', border:'none', borderRadius:50, width:52, height:52, cursor:'pointer', boxShadow:'0 4px 20px rgba(99,102,241,0.45)', display:'flex', alignItems:'center', justifyContent:'center' }}
        >
          {icons.plus}
        </button>
      </div>

      {/* Notification toast */}
      {notification && (
        <div style={{ position:'fixed', top:20, right:20, background: notification.type === 'error' ? '#ef4444' : '#10b981', color:'#fff', borderRadius:12, padding:'12px 20px', fontWeight:600, fontSize:13, zIndex:2000, boxShadow:'0 4px 20px rgba(0,0,0,0.3)' }}>
          {notification.msg}
        </div>
      )}

      {/* ── Modals ────────────────────────────────────── */}
      {(modal === 'add-expense' || modal === 'add-income') && (
        <Modal title={modal === 'add-income' ? 'Add Income' : 'Add Expense'} onClose={() => setModal(null)} theme={theme}>
          <TxForm form={form} setForm={setForm} modalType={modal} onSubmit={submitTx} onCancel={() => setModal(null)} submitLabel={modal === 'add-income' ? 'Add Income' : 'Add Expense'} theme={theme} />
        </Modal>
      )}

      {modal === 'edit-tx' && (
        <Modal title="Edit Transaction" onClose={() => setModal(null)} theme={theme}>
          <TxForm form={form} setForm={setForm} modalType={editTx?.type === 'income' ? 'add-income' : 'add-expense'} onSubmit={submitEdit} onCancel={() => setModal(null)} submitLabel="Save Changes" theme={theme} />
        </Modal>
      )}

      {modal === 'add-budget' && (
        <Modal title="Set Budget" onClose={() => setModal(null)} theme={theme}>
          <div style={{ marginBottom:16 }}>
            <label style={lbl}>Category *</label>
            <select style={{ ...inp, width:'100%' }} value={budgetForm.category} onChange={e => setBudgetForm(f => ({ ...f, category: e.target.value }))}>
              <option value="">Select category</option>
              {CATEGORIES.map(c => <option key={c}>{c}</option>)}
            </select>
          </div>
          <div style={{ marginBottom:22 }}>
            <label style={lbl}>Monthly Budget Limit *</label>
            <input style={{ ...inp, width:'100%' }} type="number" min="0" step="0.01" placeholder="0.00" value={budgetForm.limit} onChange={e => setBudgetForm(f => ({ ...f, limit: e.target.value }))} />
          </div>
          <div style={{ display:'flex', gap:10 }}>
            <button onClick={() => setModal(null)} style={{ flex:1, background:'transparent', color: theme.text, border:`1px solid ${theme.cardBorder}`, borderRadius:10, padding:'11px 20px', fontWeight:600, fontSize:14, cursor:'pointer', fontFamily:'inherit' }}>Cancel</button>
            <button onClick={submitBudget} style={{ flex:1, background: theme.accent, color:'#fff', border:'none', borderRadius:10, padding:'12px 20px', fontWeight:700, fontSize:14, cursor:'pointer', fontFamily:'inherit' }}>Save Budget</button>
          </div>
        </Modal>
      )}
    </div>
  );
}
