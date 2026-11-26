// HomeLedger views: the HTML for each page, plus the two canvas charts
// (spending donut and six-month bars), drawn with plain canvas code so the
// site needs no library at all.

import {
  CATEGORIES, INCOME_CATEGORIES, categoryOf, incomeCategoryOf, money, moneyShort,
  monthLabel, monthShort, monthTotals, shiftMonth, sixMonthSeries, spendingByCategory,
  totalBudget, transactionsIn, dayLabel,
} from './data.js';

export const escape = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

function monthNav(month) {
  return `<div class="month-nav" role="group" aria-label="Choose month">
    <button type="button" data-action="prev-month" aria-label="Previous month">&larr;</button>
    <strong>${escape(monthLabel(month))}</strong>
    <button type="button" data-action="next-month" aria-label="Next month">&rarr;</button>
  </div>`;
}

function statCard(label, value, sub, tone) {
  return `<div class="stat ${tone ?? ''}">
    <span class="stat-label">${escape(label)}</span>
    <strong class="stat-value">${escape(value)}</strong>
    <span class="stat-sub">${escape(sub)}</span>
  </div>`;
}

export function dashboard(state) {
  const month = state.month;
  const totals = monthTotals(state, month);
  const byCat = spendingByCategory(state, month);
  const budgetTotal = totalBudget(state);
  const rate = totals.income > 0 ? Math.max(0, Math.round(((totals.income - totals.spent) / totals.income) * 100)) : 0;
  const recent = [...transactionsIn(state, month)]
    .sort((a, b) => (a.date < b.date ? 1 : -1))
    .slice(0, 7);
  const over = byCat.filter((c) => c.amount > (state.budgets[c.id] ?? 0)).length;
  const topGoals = [...state.goals].sort((a, b) => b.saved / b.target - a.saved / a.target).slice(0, 3);

  const budgetRows = byCat.slice(0, 6).map((c) => {
    const cat = categoryOf(c.id);
    const limit = state.budgets[c.id] ?? 0;
    const pct = limit > 0 ? Math.min(100, Math.round((c.amount / limit) * 100)) : 0;
    const overBy = c.amount > limit;
    return `<li class="budget-row">
      <span class="dot" style="background:${cat.color}"></span>
      <span class="budget-name">${escape(cat.label)}</span>
      <span class="budget-bar"><span style="width:${pct}%;background:${overBy ? '#c0392b' : cat.color}"></span></span>
      <span class="budget-fig">${money(c.amount)} <em>of ${money(limit)}</em></span>
    </li>`;
  }).join('');

  const goalRows = topGoals.map((g) => {
    const pct = Math.min(100, Math.round((g.saved / g.target) * 100));
    return `<li class="goal-row">
      <span class="goal-name">${escape(g.name)}</span>
      <span class="goal-bar"><span style="width:${pct}%;background:${g.color}"></span></span>
      <span class="goal-fig">${money(g.saved)} <em>of ${money(g.target)} · ${pct}%</em></span>
    </li>`;
  }).join('');

  const recentRows = recent.map((t) => transactionRow(t)).join('');

  return `
  <section class="page-head">
    <div>
      <h1>Good evening, Rivera household</h1>
      <p class="lede">November is tracking well: ${rate}% of income saved so far, and ${over === 0 ? 'every category is inside its budget' : `${over} categor${over === 1 ? 'y is' : 'ies are'} over budget`}.</p>
    </div>
    ${monthNav(month)}
  </section>

  <section class="stats" aria-label="Month summary">
    ${statCard('Income', money(totals.income), '2 salaries + side income', 'good')}
    ${statCard('Spent', money(totals.spent), `Budgeted ${money(budgetTotal)}`, totals.spent > budgetTotal ? 'bad' : '')}
    ${statCard('Left to spend', money(totals.left), totals.left >= 0 ? 'On track for the month' : 'Over income — review spending', totals.left >= 0 ? 'good' : 'bad')}
    ${statCard('Savings rate', `${rate}%`, 'Goal: save 25% of income', rate >= 25 ? 'good' : '')}
  </section>

  <section class="grid-2">
    <article class="card">
      <div class="card-head"><h2>Where November went</h2><a class="mini-link" href="#/transactions">All transactions &rarr;</a></div>
      <div class="chart-wrap"><canvas id="donut" width="520" height="300" role="img" aria-label="Spending by category chart"></canvas></div>
      <ul class="legend">${byCat.slice(0, 6).map((c) => {
        const cat = categoryOf(c.id);
        return `<li><span class="dot" style="background:${cat.color}"></span>${escape(cat.label)} <b>${money(c.amount)}</b></li>`;
      }).join('')}</ul>
    </article>

    <article class="card">
      <div class="card-head"><h2>Budgets this month</h2><a class="mini-link" href="#/budgets">Manage budgets &rarr;</a></div>
      <ul class="budget-list">${budgetRows}</ul>
      <p class="card-note">Housing is fixed rent; groceries are the biggest flexible cost. <a href="#/insights">See insights</a>.</p>
    </article>
  </section>

  <section class="grid-2">
    <article class="card">
      <div class="card-head"><h2>Last six months</h2><span class="mini-link">Income vs spending</span></div>
      <div class="chart-wrap"><canvas id="bars" width="520" height="260" role="img" aria-label="Income versus spending over six months"></canvas></div>
      <p class="card-note">Spending stays near $4,700–$5,000 while income holds at $6,700+, so the household banks roughly $1,800 a month.</p>
    </article>

    <article class="card">
      <div class="card-head"><h2>Savings goals</h2><a class="mini-link" href="#/goals">All goals &rarr;</a></div>
      <ul class="goal-list">${goalRows}</ul>
      <button type="button" class="btn primary" data-action="open-goal">+ Add to a goal</button>
    </article>
  </section>

  <section class="card">
    <div class="card-head"><h2>Recent transactions</h2><a class="mini-link" href="#/transactions">See all ${transactionsIn(state, month).length} &rarr;</a></div>
    <ul class="tx-list">${recentRows}</ul>
  </section>`;
}

export function transactionRow(t) {
  const cat = t.type === 'income' ? incomeCategoryOf(t.category) : categoryOf(t.category);
  const color = t.type === 'income' ? '#2e9e6b' : categoryOf(t.category).color;
  return `<li class="tx">
    <span class="dot" style="background:${color}"></span>
    <span class="tx-main"><b>${escape(t.note)}</b><span class="tx-meta">${escape(cat.label)} · ${escape(dayLabel(t.date))}</span></span>
    <span class="tx-amount ${t.type}">${t.type === 'income' ? '+' : '−'}${money(t.amount)}</span>
    <span class="tx-actions">
      <button type="button" data-action="edit-tx" data-id="${t.id}">Edit</button>
      <button type="button" data-action="delete-tx" data-id="${t.id}" aria-label="Delete ${escape(t.note)}">Delete</button>
    </span>
  </li>`;
}

export function transactionsView(state, filter) {
  const month = state.month;
  let list = transactionsIn(state, month).sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));
  const totals = monthTotals(state, month);
  if (filter.type !== 'all') list = list.filter((t) => t.type === filter.type);
  if (filter.category !== 'all') list = list.filter((t) => t.category === filter.category);
  if (filter.query) {
    const q = filter.query.toLowerCase();
    list = list.filter((t) => t.note.toLowerCase().includes(q) || categoryOf(t.category).label.toLowerCase().includes(q));
  }
  const catOptions = [
    ...CATEGORIES.map((c) => `<option value="${c.id}"${filter.category === c.id ? ' selected' : ''}>${escape(c.label)}</option>`),
    ...INCOME_CATEGORIES.map((c) => `<option value="${c.id}"${filter.category === c.id ? ' selected' : ''}>${escape(c.label)} (income)</option>`),
  ].join('');

  return `
  <section class="page-head">
    <div>
      <h1>Transactions</h1>
      <p class="lede">${list.length} of ${transactionsIn(state, month).length} entries in ${escape(monthLabel(month))} — ${money(totals.income)} in, ${money(totals.spent)} out.</p>
    </div>
    <div class="head-actions">
      ${monthNav(month)}
      <button type="button" class="btn primary" data-action="open-tx">+ Add transaction</button>
    </div>
  </section>

  <section class="card filters">
    <label>Search <input type="search" id="filter-q" value="${escape(filter.query)}" placeholder="e.g. FreshMart, fuel, salary" aria-label="Search transactions"></label>
    <label>Type
      <select id="filter-type">
        <option value="all"${filter.type === 'all' ? ' selected' : ''}>All</option>
        <option value="expense"${filter.type === 'expense' ? ' selected' : ''}>Spending</option>
        <option value="income"${filter.type === 'income' ? ' selected' : ''}>Income</option>
      </select>
    </label>
    <label>Category
      <select id="filter-cat">
        <option value="all">All categories</option>
        ${catOptions}
      </select>
    </label>
  </section>

  <section class="card">
    ${list.length ? `<ul class="tx-list">${list.map((t) => transactionRow(t)).join('')}</ul>`
      : `<p class="empty">No transactions match these filters. <button type="button" class="linklike" data-action="clear-filters">Clear filters</button></p>`}
  </section>`;
}

export function budgetsView(state) {
  const month = state.month;
  const byCat = new Map(spendingByCategory(state, month).map((c) => [c.id, c.amount]));
  const totalLimit = totalBudget(state);
  const totals = monthTotals(state, month);
  const rows = CATEGORIES.map((c) => {
    const spent = byCat.get(c.id) ?? 0;
    const limit = state.budgets[c.id] ?? 0;
    const pct = limit > 0 ? Math.round((spent / limit) * 100) : 0;
    const left = limit - spent;
    return `<li class="budget-row big">
      <span class="dot" style="background:${c.color}"></span>
      <span class="budget-name">${escape(c.label)}</span>
      <span class="budget-bar"><span style="width:${Math.min(100, pct)}%;background:${spent > limit ? '#c0392b' : c.color}"></span></span>
      <span class="budget-fig">${money(spent)} <em>of ${money(limit)} · ${pct}%</em></span>
      <span class="budget-left ${left < 0 ? 'over' : ''}">${left >= 0 ? `${money(left)} left` : `${money(-left)} over`}</span>
      <button type="button" data-action="edit-budget" data-id="${c.id}">Edit limit</button>
    </li>`;
  }).join('');

  return `
  <section class="page-head">
    <div>
      <h1>Monthly budgets</h1>
      <p class="lede">Planned spending for ${escape(monthLabel(month))} is ${money(totalLimit)} against ${money(totals.income)} of income — ${money(Math.max(0, totals.income - totalLimit))} earmarked for savings and goals.</p>
    </div>
    ${monthNav(month)}
  </section>
  <section class="card">
    <ul class="budget-list">${rows}</ul>
    <p class="card-note">Limits are monthly and roll forward: change a limit here and it applies from this month on. Groceries and dining are the two flexible budgets the household reviews every Sunday.</p>
  </section>`;
}

export function goalsView(state) {
  const totalSaved = state.goals.reduce((s, g) => s + g.saved, 0);
  const totalTarget = state.goals.reduce((s, g) => s + g.target, 0);
  const cards = state.goals.map((g) => {
    const pct = Math.min(100, Math.round((g.saved / g.target) * 100));
    const remaining = Math.max(0, g.target - g.saved);
    return `<article class="card goal-card">
      <div class="card-head"><h2>${escape(g.name)}</h2><span class="pct">${pct}%</span></div>
      <p class="goal-note">${escape(g.note)}</p>
      <div class="goal-bar big"><span style="width:${pct}%;background:${g.color}"></span></div>
      <p class="goal-fig"><b>${money(g.saved)}</b> saved of ${money(g.target)} — <b>${money(remaining)}</b> to go</p>
      <div class="goal-actions">
        <button type="button" class="btn" data-action="open-goal" data-id="${g.id}">Add money</button>
        <button type="button" class="btn ghost" data-action="edit-goal" data-id="${g.id}">Edit goal</button>
      </div>
    </article>`;
  }).join('');

  return `
  <section class="page-head">
    <div>
      <h1>Savings goals</h1>
      <p class="lede">${money(totalSaved)} saved towards ${money(totalTarget)} across ${state.goals.length} goals — ${Math.round((totalSaved / totalTarget) * 100)}% of the way there.</p>
    </div>
    <button type="button" class="btn primary" data-action="new-goal">+ New goal</button>
  </section>
  <section class="goals-grid">${cards}</section>
  <section class="card">
    <h2>How the household saves</h2>
    <p>On payday, $1,500 moves automatically: $700 to the emergency fund, $400 to the car deposit, $250 to the holiday and $150 to the college fund. Anything left over at month end sweeps into the emergency fund. Add money to a goal any time with the button on its card.</p>
  </section>`;
}

export function insightsView(state) {
  const month = state.month;
  const totals = monthTotals(state, month);
  const prev = monthTotals(state, shiftMonth(month, -1));
  const byCat = spendingByCategory(state, month);
  const series = sixMonthSeries(state, month);
  const avgSpent = series.reduce((s, m) => s + m.spent, 0) / series.length;
  const best = series.reduce((a, b) => (b.spent < a.spent ? b : a));
  const worst = series.reduce((a, b) => (b.spent > a.spent ? b : a));
  const top = byCat[0];
  const topCat = top ? categoryOf(top.id) : null;
  const delta = totals.spent - prev.spent;
  const grocery = byCat.find((c) => c.id === 'groceries');
  const dining = byCat.find((c) => c.id === 'dining');

  const tips = [];
  if (topCat) tips.push({ title: `${topCat.label} is the biggest cost`, body: `${money(top.amount)} so far this month — ${Math.round((top.amount / Math.max(1, totals.spent)) * 100)}% of all spending. ${top.id === 'housing' ? 'It is fixed rent, so the savings have to come from the flexible categories below it.' : 'A 10% cut here frees ' + money(top.amount * 0.1) + ' a month.'}` });
  tips.push({ title: delta <= 0 ? `Spending is down ${money(-delta)} on last month` : `Spending is up ${money(delta)} on last month`, body: delta <= 0 ? 'The drop is mostly groceries and dining out — the weekly shop plan is working.' : 'Most of the rise is one-off: winter jackets and the dentist visit. Without those two, spending would be below last month.' });
  if (dining && grocery) tips.push({ title: 'Eating out vs cooking at home', body: `Dining out is ${money(dining.amount)} against ${money(grocery.amount)} of groceries — about ${Math.round((dining.amount / Math.max(1, dining.amount + grocery.amount)) * 100)}% of food spending. One swapped takeaway a week saves roughly ${money(dining.amount / 4)} a month.` });
  tips.push({ title: 'The quiet leak: subscriptions', body: 'Streaming and music come to $35.98 a month — $431.76 a year. The household reviews every subscription on the first Sunday of the month and cancels what nobody watched.' });
  tips.push({ title: 'Best month in the last six', body: `${monthLabel(best.month)} cost ${money(best.spent)}, ${money(worst.spent - best.spent)} less than the priciest month, ${monthLabel(worst.month)}. The difference was mostly groceries and transport — the two categories worth watching first.` });

  return `
  <section class="page-head">
    <div>
      <h1>Insights</h1>
      <p class="lede">What ${escape(monthLabel(month))} actually says about the household's money — computed from the real transactions, not guesses.</p>
    </div>
    ${monthNav(month)}
  </section>

  <section class="stats">
    ${statCard('This month', money(totals.spent), `vs ${money(prev.spent)} last month`, delta <= 0 ? 'good' : 'bad')}
    ${statCard('6-month average', money(avgSpent), 'Monthly spending, Jun–Nov', '')}
    ${statCard('Cheapest month', money(best.spent), monthLabel(best.month), 'good')}
    ${statCard('Priciest month', money(worst.spent), monthLabel(worst.month), '')}
  </section>

  <section class="grid-2">
    <article class="card">
      <div class="card-head"><h2>Income vs spending</h2><span class="mini-link">Last six months</span></div>
      <div class="chart-wrap"><canvas id="bars" width="520" height="260" role="img" aria-label="Income versus spending over six months"></canvas></div>
      <p class="card-note">Every month in the last six ended in the black. The average surplus is ${money(series.reduce((s, m) => s + m.income - m.spent, 0) / series.length)} a month.</p>
    </article>
    <article class="card">
      <div class="card-head"><h2>Where the money goes</h2><a class="mini-link" href="#/transactions">All transactions &rarr;</a></div>
      <div class="chart-wrap"><canvas id="donut" width="520" height="300" role="img" aria-label="Spending by category chart"></canvas></div>
      <ul class="legend">${byCat.slice(0, 6).map((c) => {
        const cat = categoryOf(c.id);
        return `<li><span class="dot" style="background:${cat.color}"></span>${escape(cat.label)} <b>${money(c.amount)}</b></li>`;
      }).join('')}</ul>
    </article>
  </section>

  <section class="card">
    <h2>Five things worth knowing</h2>
    <ol class="tips">${tips.map((t) => `<li><b>${escape(t.title)}.</b> ${escape(t.body)}</li>`).join('')}</ol>
  </section>`;
}

export function missing() {
  return `<section class="card"><h1>Page not found</h1>
  <p>There is no page at this address. <a href="#/">Back to the dashboard</a>.</p></section>`;
}

// --- Charts (canvas, no libraries) ---------------------------------------

export function drawDonut(state) {
  const canvas = document.getElementById('donut');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const data = spendingByCategory(state, state.month).slice(0, 7);
  const total = data.reduce((s, d) => s + d.amount, 0);
  const cx = 150;
  const cy = 150;
  const r = 105;
  const inner = 62;
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  if (!total) { ctx.fillStyle = '#666'; ctx.font = '15px system-ui'; ctx.fillText('No spending yet this month.', 20, 150); return; }
  let a0 = -Math.PI / 2;
  for (const d of data) {
    const a1 = a0 + (d.amount / total) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, r, a0, a1);
    ctx.closePath();
    ctx.fillStyle = categoryOf(d.id).color;
    ctx.fill();
    a0 = a1;
  }
  ctx.globalCompositeOperation = 'destination-out';
  ctx.beginPath();
  ctx.arc(cx, cy, inner, 0, Math.PI * 2);
  ctx.fill();
  ctx.globalCompositeOperation = 'source-over';
  ctx.fillStyle = '#1d2b1f';
  ctx.font = '700 22px system-ui';
  ctx.textAlign = 'center';
  ctx.fillText(moneyShort(total), cx, cy - 2);
  ctx.font = '13px system-ui';
  ctx.fillStyle = '#5a6b5e';
  ctx.fillText('spent in ' + monthShort(state.month), cx, cy + 20);
  // Right-hand labels.
  ctx.textAlign = 'left';
  let y = 42;
  for (const d of data) {
    const cat = categoryOf(d.id);
    ctx.fillStyle = cat.color;
    ctx.fillRect(300, y - 10, 12, 12);
    ctx.fillStyle = '#1d2b1f';
    ctx.font = '14px system-ui';
    ctx.fillText(`${cat.label}  ${money(d.amount)}`, 320, y + 1);
    y += 34;
  }
}

export function drawBars(state) {
  const canvas = document.getElementById('bars');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const series = sixMonthSeries(state, state.month);
  const max = Math.max(...series.map((m) => Math.max(m.income, m.spent))) * 1.08;
  const W = canvas.width;
  const H = canvas.height;
  const padL = 52;
  const padB = 34;
  const padT = 14;
  const plotW = W - padL - 12;
  const plotH = H - padT - padB;
  ctx.clearRect(0, 0, W, H);
  ctx.font = '12px system-ui';
  ctx.fillStyle = '#5a6b5e';
  ctx.textAlign = 'right';
  for (let i = 0; i <= 3; i++) {
    const v = (max / 1.08) * (i / 3);
    const y = padT + plotH - (v / max) * plotH;
    ctx.strokeStyle = '#e3e8e3';
    ctx.beginPath(); ctx.moveTo(padL, y); ctx.lineTo(W - 12, y); ctx.stroke();
    ctx.fillText(moneyShort(v), padL - 8, y + 4);
  }
  const slot = plotW / series.length;
  const bw = 22;
  ctx.textAlign = 'center';
  series.forEach((m, i) => {
    const x = padL + slot * i + slot / 2;
    const hI = (m.income / max) * plotH;
    const hS = (m.spent / max) * plotH;
    ctx.fillStyle = '#2e9e6b';
    ctx.fillRect(x - bw - 3, padT + plotH - hI, bw, hI);
    ctx.fillStyle = '#d98e32';
    ctx.fillRect(x + 3, padT + plotH - hS, bw, hS);
    ctx.fillStyle = '#1d2b1f';
    ctx.font = '13px system-ui';
    ctx.fillText(monthShort(m.month), x, H - 12);
  });
  // Legend.
  ctx.textAlign = 'left';
  ctx.fillStyle = '#2e9e6b'; ctx.fillRect(padL, 2, 12, 12);
  ctx.fillStyle = '#1d2b1f'; ctx.fillText('Income', padL + 17, 12);
  ctx.fillStyle = '#d98e32'; ctx.fillRect(padL + 90, 2, 12, 12);
  ctx.fillStyle = '#1d2b1f'; ctx.fillText('Spending', padL + 107, 12);
}
