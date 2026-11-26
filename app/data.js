// HomeLedger data: the household's categories, budgets, savings goals and
// transactions. Everything lives in localStorage under one key, so the site
// works fully offline; the seed below is what a first visit shows.

export const HOUSEHOLD_NAME = 'The Rivera Household';
export const STORAGE_KEY = 'homeledger-v1';

// Expense categories, each with its colour (used by the charts and the
// category dots) and the monthly budget the household aims to keep.
export const CATEGORIES = [
  { id: 'housing', label: 'Housing', color: '#4a6fa5', budget: 1450 },
  { id: 'groceries', label: 'Groceries', color: '#2e9e6b', budget: 750 },
  { id: 'transport', label: 'Transport', color: '#d98e32', budget: 380 },
  { id: 'utilities', label: 'Utilities', color: '#7a68a6', budget: 310 },
  { id: 'kids', label: 'Kids & School', color: '#c65d7b', budget: 300 },
  { id: 'health', label: 'Health', color: '#3aa7a3', budget: 240 },
  { id: 'dining', label: 'Dining Out', color: '#e0653a', budget: 220 },
  { id: 'personal', label: 'Personal', color: '#8a7d6b', budget: 160 },
  { id: 'entertainment', label: 'Entertainment', color: '#5b8c5a', budget: 150 },
  { id: 'home', label: 'Home & Garden', color: '#a67c52', budget: 140 },
  { id: 'clothing', label: 'Clothing', color: '#6b7fa3', budget: 120 },
  { id: 'other', label: 'Other', color: '#9aa0a6', budget: 100 },
  { id: 'pets', label: 'Pets', color: '#b08968', budget: 90 },
  { id: 'subscriptions', label: 'Subscriptions', color: '#5d6d7e', budget: 85 },
];

export const INCOME_CATEGORIES = [
  { id: 'salary', label: 'Salary' },
  { id: 'side', label: 'Side income' },
  { id: 'refund', label: 'Refund' },
  { id: 'other-income', label: 'Other income' },
];

// [date, type, category, note, amount] — November 2026 is the live month;
// October and September are kept in full so the month switcher shows real
// history instead of empty pages.
const SEED_ROWS = [
  ['2026-11-01', 'income', 'salary', 'Maya — monthly salary', 4200.0],
  ['2026-11-01', 'income', 'salary', 'Daniel — monthly salary', 2350.0],
  ['2026-11-01', 'expense', 'housing', 'Monthly rent', 1450.0],
  ['2026-11-01', 'expense', 'utilities', 'Electric bill — October', 132.0],
  ['2026-11-02', 'expense', 'groceries', 'Weekly shop — FreshMart', 148.2],
  ['2026-11-02', 'expense', 'transport', 'Fuel — Shell', 46.5],
  ['2026-11-03', 'expense', 'dining', 'Pizza night with the kids', 38.4],
  ['2026-11-03', 'expense', 'subscriptions', 'Streaming bundle', 24.99],
  ['2026-11-04', 'expense', 'kids', 'School lunch money — week', 25.0],
  ['2026-11-05', 'expense', 'groceries', 'Bakery + fruit market', 62.75],
  ['2026-11-06', 'expense', 'health', 'Pharmacy — vitamins', 28.9],
  ['2026-11-07', 'expense', 'entertainment', 'Cinema — family film', 44.0],
  ['2026-11-08', 'expense', 'transport', 'Bus passes top-up', 30.0],
  ['2026-11-09', 'expense', 'groceries', 'Weekly shop — FreshMart', 162.4],
  ['2026-11-10', 'expense', 'personal', 'Haircut — Maya', 35.0],
  ['2026-11-11', 'expense', 'dining', 'Lunch with colleagues', 18.5],
  ['2026-11-12', 'expense', 'home', 'Light bulbs + batteries', 21.3],
  ['2026-11-13', 'expense', 'kids', 'Football boots — Leo', 54.99],
  ['2026-11-14', 'income', 'side', 'Freelance design — Maya', 180.0],
  ['2026-11-14', 'expense', 'groceries', 'Midweek top-up', 48.6],
  ['2026-11-15', 'expense', 'utilities', 'Water bill', 58.4],
  ['2026-11-15', 'expense', 'transport', 'Fuel — Shell', 52.0],
  ['2026-11-16', 'expense', 'dining', 'Takeaway Thai', 32.75],
  ['2026-11-17', 'expense', 'subscriptions', 'Music streaming', 10.99],
  ['2026-11-18', 'expense', 'health', 'Dentist check-up — Sam', 85.0],
  ['2026-11-19', 'expense', 'groceries', 'Weekly shop — FreshMart', 171.85],
  ['2026-11-20', 'income', 'refund', 'Returned headphones', 45.0],
  ['2026-11-20', 'expense', 'clothing', 'Winter jackets — kids', 89.5],
  ['2026-11-21', 'expense', 'entertainment', 'Board game night supplies', 26.4],
  ['2026-11-22', 'expense', 'pets', 'Dog food + vet treats', 42.3],
  ['2026-11-23', 'expense', 'groceries', 'Farmers market', 57.2],
  ['2026-11-24', 'expense', 'transport', 'Fuel — Shell', 44.8],
  ['2026-11-25', 'expense', 'dining', 'Sunday brunch out', 46.2],
  ['2026-11-26', 'expense', 'utilities', 'Internet bill', 59.99],
  ['2026-11-26', 'expense', 'groceries', 'Weekly shop — FreshMart', 139.55],
  ['2026-10-01', 'income', 'salary', 'Maya — monthly salary', 4200.0],
  ['2026-10-01', 'income', 'salary', 'Daniel — monthly salary', 2350.0],
  ['2026-10-01', 'expense', 'housing', 'Monthly rent', 1450.0],
  ['2026-10-02', 'expense', 'groceries', 'Weekly shop — FreshMart', 154.3],
  ['2026-10-03', 'expense', 'transport', 'Fuel — Shell', 48.9],
  ['2026-10-05', 'expense', 'utilities', 'Electric bill — September', 118.5],
  ['2026-10-06', 'expense', 'dining', 'Birthday dinner — Grandma', 86.0],
  ['2026-10-07', 'expense', 'kids', 'School trip — museum', 32.0],
  ['2026-10-09', 'expense', 'groceries', 'Weekly shop — FreshMart', 141.75],
  ['2026-10-10', 'expense', 'health', 'Eye test — Daniel', 65.0],
  ['2026-10-12', 'expense', 'entertainment', 'Streaming + movie rental', 31.98],
  ['2026-10-13', 'expense', 'transport', 'Train tickets — city day', 27.6],
  ['2026-10-15', 'expense', 'utilities', 'Water bill', 54.2],
  ['2026-10-16', 'expense', 'groceries', 'Weekly shop — FreshMart', 168.9],
  ['2026-10-17', 'expense', 'clothing', 'Raincoats — kids', 64.0],
  ['2026-10-18', 'expense', 'home', 'Garden tools', 38.5],
  ['2026-10-19', 'expense', 'dining', 'Takeaway pizza', 29.9],
  ['2026-10-20', 'expense', 'pets', 'Vet check-up — Biscuit', 72.0],
  ['2026-10-21', 'expense', 'groceries', 'Midweek top-up', 52.4],
  ['2026-10-22', 'income', 'side', 'Freelance design — Maya', 150.0],
  ['2026-10-23', 'expense', 'groceries', 'Weekly shop — FreshMart', 159.2],
  ['2026-10-24', 'expense', 'personal', 'Haircut — Daniel', 28.0],
  ['2026-10-25', 'expense', 'subscriptions', 'Streaming bundle', 24.99],
  ['2026-10-26', 'expense', 'transport', 'Fuel — Shell', 51.3],
  ['2026-10-27', 'expense', 'kids', 'School books', 41.75],
  ['2026-10-28', 'expense', 'utilities', 'Internet bill', 59.99],
  ['2026-10-29', 'expense', 'groceries', 'Weekly shop — FreshMart', 147.6],
  ['2026-10-30', 'expense', 'entertainment', 'Halloween party supplies', 33.4],
  ['2026-10-31', 'expense', 'dining', 'Halloween takeaway', 36.5],
  ['2026-09-01', 'income', 'salary', 'Maya — monthly salary', 4200.0],
  ['2026-09-01', 'income', 'salary', 'Daniel — monthly salary', 2350.0],
  ['2026-09-01', 'expense', 'housing', 'Monthly rent', 1450.0],
  ['2026-09-03', 'expense', 'groceries', 'Weekly shop — FreshMart', 149.8],
  ['2026-09-04', 'expense', 'kids', 'New school year — supplies', 96.4],
  ['2026-09-05', 'expense', 'transport', 'Fuel — Shell', 47.2],
  ['2026-09-07', 'expense', 'utilities', 'Electric bill — August', 124.6],
  ['2026-09-09', 'expense', 'groceries', 'Weekly shop — FreshMart', 158.35],
  ['2026-09-11', 'expense', 'health', 'Pharmacy — allergy tablets', 19.8],
  ['2026-09-12', 'expense', 'dining', 'Family lunch out', 52.3],
  ['2026-09-14', 'expense', 'clothing', 'School shoes — Sam', 58.0],
  ['2026-09-15', 'expense', 'utilities', 'Water bill', 56.9],
  ['2026-09-16', 'expense', 'groceries', 'Weekly shop — FreshMart', 166.1],
  ['2026-09-17', 'expense', 'entertainment', 'Mini golf — family', 39.0],
  ['2026-09-18', 'expense', 'transport', 'Fuel — Shell', 49.6],
  ['2026-09-20', 'expense', 'home', 'Curtain rail + hooks', 29.95],
  ['2026-09-21', 'expense', 'groceries', 'Midweek top-up', 44.7],
  ['2026-09-23', 'expense', 'groceries', 'Weekly shop — FreshMart', 152.5],
  ['2026-09-24', 'expense', 'personal', 'Haircut — Maya', 35.0],
  ['2026-09-25', 'expense', 'subscriptions', 'Streaming bundle', 24.99],
  ['2026-09-26', 'expense', 'pets', 'Dog food', 38.9],
  ['2026-09-28', 'expense', 'utilities', 'Internet bill', 59.99],
  ['2026-09-29', 'expense', 'groceries', 'Weekly shop — FreshMart', 143.2],
  ['2026-09-30', 'expense', 'dining', 'Takeaway Thai', 34.5],
];

// Monthly totals for the months before the full transaction history, so the
// six-month chart has real numbers to draw.
export const HISTORY_MONTHS = [
  { month: '2026-06', income: 6690.0, spent: 4890.4 },
  { month: '2026-07', income: 6810.0, spent: 4725.1 },
  { month: '2026-08', income: 6730.0, spent: 5010.65 },
];

export const SEED_GOALS = [
  { id: 'g1', name: 'Emergency fund', note: 'Six months of essentials, for peace of mind', target: 10000, saved: 6450, color: '#2e9e6b' },
  { id: 'g2', name: 'Family holiday', note: 'Two weeks by the sea next summer', target: 2400, saved: 1150, color: '#4a6fa5' },
  { id: 'g3', name: 'New car deposit', note: 'Trading in the old hatchback', target: 8000, saved: 2300, color: '#d98e32' },
  { id: 'g4', name: "Kids' college fund", note: 'A little every month adds up', target: 5000, saved: 780, color: '#c65d7b' },
];

export function seedState() {
  const transactions = SEED_ROWS.map(([date, type, category, note, amount], i) => ({
    id: `t${i + 1}`,
    date,
    type,
    category,
    note,
    amount,
  }));
  const budgets = {};
  for (const c of CATEGORIES) budgets[c.id] = c.budget;
  return {
    version: 1,
    month: '2026-11',
    budgets,
    goals: SEED_GOALS.map((g) => ({ ...g })),
    transactions,
    nextId: transactions.length + 1,
  };
}

export function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && Array.isArray(parsed.transactions)) return parsed;
    }
  } catch {
    // A damaged store falls back to the seed data below.
  }
  const fresh = seedState();
  saveState(fresh);
  return fresh;
}

export function saveState(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Storage full or unavailable: the page still works for the session.
  }
}

export function resetState() {
  const fresh = seedState();
  saveState(fresh);
  return fresh;
}

export const MONTH_NAMES = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

export function monthLabel(monthKey) {
  const [y, m] = monthKey.split('-').map(Number);
  return `${MONTH_NAMES[m - 1]} ${y}`;
}

export function monthShort(monthKey) {
  const [, m] = monthKey.split('-').map(Number);
  return MONTH_NAMES[m - 1].slice(0, 3);
}

export function shiftMonth(monthKey, delta) {
  const [y, m] = monthKey.split('-').map(Number);
  const d = new Date(y, m - 1 + delta, 1);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
}

export function transactionsIn(state, monthKey) {
  return state.transactions.filter((t) => t.date.slice(0, 7) === monthKey);
}

export function monthTotals(state, monthKey) {
  let income = 0;
  let spent = 0;
  for (const t of transactionsIn(state, monthKey)) {
    if (t.type === 'income') income += t.amount;
    else spent += t.amount;
  }
  return { income, spent, left: income - spent };
}

export function spendingByCategory(state, monthKey) {
  const out = new Map();
  for (const t of transactionsIn(state, monthKey)) {
    if (t.type !== 'expense') continue;
    out.set(t.category, (out.get(t.category) ?? 0) + t.amount);
  }
  return [...out.entries()]
    .map(([id, amount]) => ({ id, amount }))
    .sort((a, b) => b.amount - a.amount);
}

export function categoryOf(id) {
  return CATEGORIES.find((c) => c.id === id) ?? { id, label: id, color: '#9aa0a6' };
}

export function incomeCategoryOf(id) {
  return INCOME_CATEGORIES.find((c) => c.id === id) ?? { id, label: id };
}

// Six months ending at monthKey: full months from the transaction list, and
// the older HISTORY_MONTHS totals where no transactions are stored.
export function sixMonthSeries(state, monthKey) {
  const series = [];
  for (let i = 5; i >= 0; i--) {
    const key = shiftMonth(monthKey, -i);
    const hist = HISTORY_MONTHS.find((h) => h.month === key);
    if (hist) series.push({ month: key, income: hist.income, spent: hist.spent });
    else {
      const totals = monthTotals(state, key);
      series.push({ month: key, income: totals.income, spent: totals.spent });
    }
  }
  return series;
}

export function totalBudget(state) {
  return Object.values(state.budgets).reduce((sum, v) => sum + v, 0);
}

export function money(n) {
  return '$' + n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

export function moneyShort(n) {
  if (n >= 1000) return '$' + (n / 1000).toFixed(1).replace(/\.0$/, '') + 'k';
  return '$' + Math.round(n);
}

export function dayLabel(dateStr) {
  const [, m, d] = dateStr.split('-').map(Number);
  return `${MONTH_NAMES[m - 1].slice(0, 3)} ${d}`;
}
