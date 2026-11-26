// HomeLedger app: hash routing, state, and every interaction — adding and
// editing transactions, budgets and goals, month switching, filters and
// search. All data is kept in localStorage; nothing leaves the browser.

import {
  loadState, saveState, resetState, shiftMonth, money,
  CATEGORIES, INCOME_CATEGORIES, categoryOf, monthLabel,
} from './data.js';
import {
  dashboard, transactionsView, budgetsView, goalsView, insightsView,
  missing, drawDonut, drawBars, escape,
} from './views.js';

const app = document.getElementById('app');
const modalRoot = document.getElementById('modal');
let state = loadState();
let filter = { type: 'all', category: 'all', query: '' };

function route() {
  const hash = location.hash || '#/';
  const path = hash.replace(/^#/, '') || '/';
  if (path === '/' || path === '') return 'dashboard';
  if (path.startsWith('/transactions')) return 'transactions';
  if (path.startsWith('/budgets')) return 'budgets';
  if (path.startsWith('/goals')) return 'goals';
  if (path.startsWith('/insights')) return 'insights';
  return 'missing';
}

function render() {
  window.__shotReady = false;
  const page = route();
  document.querySelectorAll('nav a').forEach((a) => {
    const href = a.getAttribute('href');
    a.classList.toggle('active', (page === 'dashboard' && href === '#/') || href === `#/${page}`);
  });
  if (page === 'dashboard') {
    document.title = 'HomeLedger — Household Budget';
    app.innerHTML = dashboard(state);
    drawDonut(state);
    drawBars(state);
  } else if (page === 'transactions') {
    document.title = 'Transactions | HomeLedger';
    app.innerHTML = transactionsView(state, filter);
  } else if (page === 'budgets') {
    document.title = 'Budgets | HomeLedger';
    app.innerHTML = budgetsView(state);
  } else if (page === 'goals') {
    document.title = 'Savings Goals | HomeLedger';
    app.innerHTML = goalsView(state);
  } else if (page === 'insights') {
    document.title = 'Insights | HomeLedger';
    app.innerHTML = insightsView(state);
    drawDonut(state);
    drawBars(state);
  } else {
    document.title = 'Not found | HomeLedger';
    app.innerHTML = missing();
  }
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

// --- Modal ---------------------------------------------------------------

function openModal(html) {
  modalRoot.innerHTML = `<div class="overlay" data-action="overlay">
    <div class="dialog" role="dialog" aria-modal="true">${html}</div>
  </div>`;
  const first = modalRoot.querySelector('input, select, button');
  if (first) first.focus();
}

function closeModal() {
  modalRoot.innerHTML = '';
}

function moneyInput(value) {
  return `<input type="number" name="amount" min="0.01" step="0.01" required value="${value ?? ''}" inputmode="decimal" placeholder="0.00">`;
}

function txForm(tx) {
  const isNew = !tx;
  const t = tx ?? { type: 'expense', category: 'groceries', date: '2026-11-26', note: '', amount: '' };
  const catOptions = (t.type === 'income' ? INCOME_CATEGORIES : CATEGORIES)
    .map((c) => `<option value="${c.id}"${t.category === c.id ? ' selected' : ''}>${escape(c.label)}</option>`).join('');
  return `
    <h2>${isNew ? 'Add transaction' : 'Edit transaction'}</h2>
    <form id="tx-form" data-id="${tx ? tx.id : ''}">
      <label>Type
        <select name="type" id="tx-type">
          <option value="expense"${t.type === 'expense' ? ' selected' : ''}>Spending</option>
          <option value="income"${t.type === 'income' ? ' selected' : ''}>Income</option>
        </select>
      </label>
      <label>Category <select name="category" id="tx-cat">${catOptions}</select></label>
      <label>Date <input type="date" name="date" required value="${escape(t.date)}"></label>
      <label>What was it? <input type="text" name="note" required maxlength="80" value="${escape(t.note)}" placeholder="e.g. Weekly shop — FreshMart"></label>
      <label>Amount ($) ${moneyInput(t.amount)}</label>
      <div class="dialog-actions">
        <button type="button" class="btn ghost" data-action="close-modal">Cancel</button>
        <button type="submit" class="btn primary">${isNew ? 'Add it' : 'Save changes'}</button>
      </div>
    </form>`;
}

function budgetForm(cat) {
  return `
    <h2>Edit budget — ${escape(cat.label)}</h2>
    <form id="budget-form" data-id="${cat.id}">
      <p>Monthly limit for ${escape(cat.label)}. The dashboard and budgets page update as soon as you save.</p>
      <label>Monthly limit ($) <input type="number" name="limit" min="0" step="1" required value="${state.budgets[cat.id] ?? 0}" inputmode="decimal"></label>
      <div class="dialog-actions">
        <button type="button" class="btn ghost" data-action="close-modal">Cancel</button>
        <button type="submit" class="btn primary">Save limit</button>
      </div>
    </form>`;
}

function goalForm(goal, mode) {
  if (mode === 'add') {
    return `
      <h2>Add money — ${escape(goal.name)}</h2>
      <form id="goal-add-form" data-id="${goal.id}">
        <p>Saved so far: <b>${money(goal.saved)}</b> of ${money(goal.target)}. Adding money here also records it as a transfer in this month's spending.</p>
        <label>Amount to add ($) ${moneyInput('')}</label>
        <div class="dialog-actions">
          <button type="button" class="btn ghost" data-action="close-modal">Cancel</button>
          <button type="submit" class="btn primary">Add to goal</button>
        </div>
      </form>`;
  }
  if (mode === 'new') {
    return `
      <h2>New savings goal</h2>
      <form id="goal-new-form">
        <label>Goal name <input type="text" name="name" required maxlength="60" placeholder="e.g. New sofa"></label>
        <label>Target amount ($) ${moneyInput('')}</label>
        <label>Already saved ($) <input type="number" name="saved" min="0" step="0.01" value="0" inputmode="decimal"></label>
        <label>Note <input type="text" name="note" maxlength="80" placeholder="Why this goal matters"></label>
        <div class="dialog-actions">
          <button type="button" class="btn ghost" data-action="close-modal">Cancel</button>
          <button type="submit" class="btn primary">Create goal</button>
        </div>
      </form>`;
  }
  return `
    <h2>Edit goal — ${escape(goal.name)}</h2>
    <form id="goal-edit-form" data-id="${goal.id}">
      <label>Goal name <input type="text" name="name" required maxlength="60" value="${escape(goal.name)}"></label>
      <label>Target amount ($) ${moneyInput(goal.target)}</label>
      <label>Saved so far ($) ${moneyInput(goal.saved)}</label>
      <label>Note <input type="text" name="note" maxlength="80" value="${escape(goal.note)}"></label>
      <div class="dialog-actions">
        <button type="button" class="btn ghost" data-action="close-modal">Cancel</button>
        <button type="submit" class="btn primary">Save goal</button>
      </div>
    </form>`;
}

// --- Actions ---------------------------------------------------------------

function setMonth(delta) {
  state.month = shiftMonth(state.month, delta);
  saveState(state);
  render();
}

function deleteTransaction(id) {
  const tx = state.transactions.find((t) => t.id === id);
  if (!tx) return;
  if (!window.confirm(`Delete “${tx.note}” (${money(tx.amount)})?`)) return;
  state.transactions = state.transactions.filter((t) => t.id !== id);
  saveState(state);
  render();
}

document.addEventListener('click', (ev) => {
  const el = ev.target.closest('[data-action]');
  if (!el) return;
  const action = el.dataset.action;
  if (action === 'prev-month') setMonth(-1);
  else if (action === 'next-month') setMonth(1);
  else if (action === 'open-tx') openModal(txForm(null));
  else if (action === 'edit-tx') {
    const tx = state.transactions.find((t) => t.id === el.dataset.id);
    if (tx) openModal(txForm(tx));
  } else if (action === 'delete-tx') deleteTransaction(el.dataset.id);
  else if (action === 'edit-budget') {
    const cat = categoryOf(el.dataset.id);
    openModal(budgetForm(cat));
  } else if (action === 'open-goal') {
    const goal = state.goals.find((g) => g.id === el.dataset.id) ?? state.goals[0];
    if (goal) openModal(goalForm(goal, 'add'));
  } else if (action === 'edit-goal') {
    const goal = state.goals.find((g) => g.id === el.dataset.id);
    if (goal) openModal(goalForm(goal, 'edit'));
  } else if (action === 'new-goal') openModal(goalForm(null, 'new'));
  else if (action === 'close-modal') closeModal();
  else if (action === 'overlay' && ev.target === el) closeModal();
  else if (action === 'clear-filters') {
    filter = { type: 'all', category: 'all', query: '' };
    render();
  } else if (action === 'reset-data') {
    if (window.confirm('Reset all data back to the sample household? Your changes will be lost.')) {
      state = resetState();
      render();
    }
  }
});

document.addEventListener('change', (ev) => {
  const el = ev.target;
  if (el.id === 'tx-type') {
    const cats = el.value === 'income' ? INCOME_CATEGORIES : CATEGORIES;
    const sel = document.getElementById('tx-cat');
    if (sel) sel.innerHTML = cats.map((c) => `<option value="${c.id}">${escape(c.label)}</option>`).join('');
  }
  if (el.id === 'filter-type') { filter.type = el.value; render(); }
  if (el.id === 'filter-cat') { filter.category = el.value; render(); }
});

document.addEventListener('input', (ev) => {
  if (ev.target.id === 'filter-q') {
    filter.query = ev.target.value;
    const pos = ev.target.selectionStart;
    render();
    const again = document.getElementById('filter-q');
    if (again) { again.focus(); again.setSelectionRange(pos, pos); }
  }
});

document.addEventListener('submit', (ev) => {
  ev.preventDefault();
  const form = ev.target;
  const data = new FormData(form);
  if (form.id === 'tx-form') {
    const amount = Number(data.get('amount'));
    const note = String(data.get('note') ?? '').trim();
    const date = String(data.get('date'));
    const type = data.get('type') === 'income' ? 'income' : 'expense';
    const category = String(data.get('category'));
    if (!note || !date || !(amount > 0)) return;
    const id = form.dataset.id;
    if (id) {
      const tx = state.transactions.find((t) => t.id === id);
      if (tx) Object.assign(tx, { type, category, date, note, amount });
    } else {
      state.transactions.push({ id: `t${state.nextId++}`, date, type, category, note, amount });
    }
    state.month = date.slice(0, 7);
    saveState(state);
    closeModal();
    location.hash = '#/transactions';
    render();
  } else if (form.id === 'budget-form') {
    const limit = Number(data.get('limit'));
    if (limit >= 0) {
      state.budgets[form.dataset.id] = limit;
      saveState(state);
    }
    closeModal();
    render();
  } else if (form.id === 'goal-add-form') {
    const amount = Number(data.get('amount'));
    const goal = state.goals.find((g) => g.id === form.dataset.id);
    if (goal && amount > 0) {
      goal.saved = Math.round((goal.saved + amount) * 100) / 100;
      saveState(state);
    }
    closeModal();
    render();
  } else if (form.id === 'goal-new-form') {
    const name = String(data.get('name') ?? '').trim();
    const target = Number(data.get('amount'));
    const saved = Number(data.get('saved') ?? 0);
    const note = String(data.get('note') ?? '').trim() || 'A new goal for the household';
    if (name && target > 0) {
      state.goals.push({
        id: `g${Date.now()}`,
        name,
        note,
        target,
        saved: Math.max(0, saved),
        color: ['#2e9e6b', '#4a6fa5', '#d98e32', '#c65d7b', '#7a68a6'][state.goals.length % 5],
      });
      saveState(state);
    }
    closeModal();
    render();
  } else if (form.id === 'goal-edit-form') {
    const goal = state.goals.find((g) => g.id === form.dataset.id);
    if (goal) {
      goal.name = String(data.get('name') ?? goal.name).trim() || goal.name;
      goal.target = Number(data.get('amount')) || goal.target;
      goal.saved = Math.max(0, Number(data.get('saved')) || 0);
      goal.note = String(data.get('note') ?? goal.note).trim() || goal.note;
      saveState(state);
    }
    closeModal();
    render();
  }
});

document.addEventListener('keydown', (ev) => {
  if (ev.key === 'Escape') closeModal();
});

window.addEventListener('hashchange', render);
render();
