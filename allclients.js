// All clients level: Work (Inbox, Clients, Team checks, Client review, Open versions, Refresh clock)
// and Manage (Content types, Writer keys, Reports, Audit log, Trash). Made-up data only.
(function () {
  const TITLES = {
    'NWD-ART-0007': 'Gong alternatives for mid-market sales teams', 'NWD-ART-0009': 'Gong vs Chorus: which call recorder fits you',
    'NWD-ART-0011': 'Revenue orchestration platforms, explained', 'NWD-ART-0012': 'How to forecast pipeline with call data',
    'NWD-SVC-0003': 'Deal inspection', 'BPH-ART-0014': 'What a care navigator actually does', 'BPH-SVC-0001': 'Virtual care for employers',
    'BPH-ART-0016': 'Telehealth billing codes for 2027', 'KSL-SVC-0003': 'Cold chain freight', 'KSL-ART-0020': 'How to cut LTL freight costs',
    'KSL-ART-0004': 'Drayage, explained for shippers', 'KSL-ART-0006': 'Freight audit checklist', 'LRK-ART-0002': 'Treasury software for startups',
  };
  const title = k => TITLES[k] || 'Untitled item';
  const CHECKS = [
    { key: 'NWD-ART-0007', v: 2, check: 'Second check', round: 1, holder: 'Editors', mine: true, hours: 26 },
    { key: 'BPH-ART-0014', v: 1, check: 'Fact check', round: 2, holder: 'Asha Rao', mine: true, hours: 42 },
    { key: 'KSL-SVC-0003', v: 1, check: 'Final check', round: 1, holder: 'Final checker', mine: false, hours: 3 },
    { key: 'BPH-ART-0016', v: 1, check: 'First check', round: 1, holder: 'Editors', mine: true, hours: 5 },
    { key: 'KSL-ART-0020', v: 1, check: 'Final check', round: 1, holder: 'Final checker', mine: false, hours: 0, done: '28/11/2026' },
  ];
  const REVIEW = [
    { key: 'NWD-ART-0011', v: 1, state: 'waiting', days: 3, by: 'Maya Chen' },
    { key: 'BPH-SVC-0001', v: 2, state: 'waiting', days: 9, by: 'Dr. Ines Ruiz' },
    { key: 'NWD-ART-0009', v: 2, state: 'changes', days: 1, by: 'Maya Chen', note: 'Add the 2026 pricing table' },
    { key: 'KSL-ART-0020', v: 1, state: 'approved', days: 0, by: 'Omar Haddad', note: 'Approved 28/11/2026' },
  ];
  const OPEN = [
    { key: 'NWD-ART-0007', v: 2, stage: 7, kind: 'Revamp', started: '20/11/2026' },
    { key: 'NWD-ART-0009', v: 3, stage: 5, kind: 'Refresh', started: '24/11/2026' },
    { key: 'NWD-ART-0012', v: 1, stage: 1, kind: 'New', started: '30/11/2026' },
    { key: 'BPH-ART-0014', v: 1, stage: 6, kind: 'New', started: '18/11/2026' },
    { key: 'BPH-SVC-0001', v: 2, stage: 9, kind: 'Revamp', started: '05/11/2026' },
    { key: 'KSL-SVC-0003', v: 1, stage: 8, kind: 'New', started: '12/11/2026' },
    { key: 'LRK-ART-0002', v: 1, stage: 3, kind: 'New', started: '27/11/2026' },
  ];
  const REFRESH = [
    { key: 'NWD-ART-0009', priority: 'P1', due: '21/11/2026', days: -10 },
    { key: 'KSL-ART-0020', priority: 'P1', due: '02/12/2026', days: 1 },
    { key: 'KSL-ART-0004', priority: 'P2', due: '05/12/2026', days: 4 },
    { key: 'BPH-ART-0016', priority: 'P3', due: '29/12/2026', days: 28 },
    { key: 'KSL-ART-0006', priority: '', due: '', days: null },
  ];
  const AUDIT = [
    ['Today', [['10:42', 'Asha Rao', 'NWD', 'saved the', 'Webflow connection'], ['09:15', 'Asha Rao', 'BPH', 'set Draft to Team only in', 'Client visibility'], ['08:05', 'Dev Malhotra', 'KSL', 'sent to final check', 'KSL-SVC-0003-V1']]],
    ['Yesterday, 30/11/2026', [['18:03', 'Dev Malhotra', 'KSL', 'published', 'KSL-ART-0020-V1'], ['16:20', 'Maya Chen', 'NWD', 'requested changes on', 'NWD-ART-0009-V2'], ['11:02', 'Asha Rao', 'LRK', 'created the client', 'Larkspur Finance']]],
  ];
  const STAGES = ['Research', 'Brief', 'Outline', 'Draft 1', 'Draft 2', 'First check', 'Second check', 'Final check', 'Waiting on client', 'Live'];

  function view(r, X) {
    const { M, I, esc, chip, withQ, tabs, pagebar } = X;
    const C = code => M.clients.find(c => c.code === code) || M.clients[0];
    const codeOf = k => k.split('-')[0];
    const badge = code => { const c = C(code); return `<span class="cbadge" style="--a:${c.accent}" title="${esc(c.name)}">${code}</span>`; };
    const href = (k, v, page) => `#/c/${C(codeOf(k)).slug}/i/${k}/${v ? `v/${v}/${page}` : 'overview'}`;
    const itemCell = (k, v) => `<span class="c"><span class="ttl">${esc(title(k))}</span><span class="sub mono">${k}${v ? '-V' + v : ''}</span></span>`;
    const age = h => h >= 24 ? (h % 24 ? `${Math.floor(h / 24)}d ${h % 24}h` : (h === 24 ? "1 day" : `${h / 24} days`)) : `${h}h`;
    const q = r.q, path = r.path;
    const cf = q.get('client');
    const byClient = list => cf ? list.filter(x => codeOf(x.key) === cf) : list;
    const clientFilter = `<select class="input select-sm" data-act="qsel" data-k="client"><option value="">All clients</option>${M.clients.map(c => `<option value="${c.code}" ${cf === c.code ? 'selected' : ''}>${c.code} · ${esc(c.name)}</option>`).join('')}</select>`;
    const T = (list, cur) => tabs(list.map(([id, l, n]) => [id, `${l}${n != null ? ` <span class="tabn">${n}</span>` : ''}`, withQ(path, q, { tab: id })]), cur);
    const crumbs = t => `<span class="muted">All clients</span><span class="sep">/</span><b>${t}</b>`;
    const empty = (icon, t, s) => `<div class="emptyx">${I(icon)}<b>${t}</b><span>${s}</span></div>`;
    const kebab = items => `<button class="kebab" data-act="rowmenu" data-items="${items}">${I('more-horizontal')}</button>`;
    let body = '', pb = '', name = '';

    switch (path) {
      // ---------------- Clients ----------------
      case '/clients': {
        name = 'Clients';
        const tab = q.get('tab') || 'all';
        const attention = c => c.overdue > 0 || c.waiting > 1;
        let list = M.clients.filter(c => tab === 'all' || (tab === 'attention' ? attention(c) : !c.record));
        if (q.get('q')) list = list.filter(c => (c.name + c.code).toLowerCase().includes(q.get('q').toLowerCase()));
        if (q.get('cms')) list = list.filter(c => c.cms === q.get('cms'));
        pb = pagebar(T([['all', 'All', M.clients.length], ['attention', 'Needs attention', M.clients.filter(attention).length], ['off', 'Record off', M.clients.filter(c => !c.record).length]], tab),
          `<input class="input search" placeholder="Search clients" value="${esc(q.get('q') || '')}" data-act="qinput" data-k="q"><select class="input select-sm hide-phone" data-act="qsel" data-k="cms"><option value="">Any CMS</option>${['Webflow', 'Sanity', 'WordPress', 'Astro'].map(x => `<option ${q.get('cms') === x ? 'selected' : ''}>${x}</option>`).join('')}</select><button class="btn primary" data-act="toast" data-msg="Add client opens a drawer: name, code, CMS">${I('plus')} Add client</button>`);
        const last = { NWD: '12 min ago', BPH: '1 h ago', KSL: '3 h ago', LRK: 'Yesterday' };
        body = `<div class="table">
          <div class="tr th"><span class="c">Client</span><span class="w100">CMS</span><span class="w220">Pipeline</span><span class="w100">Waiting on them</span><span class="w100">Refresh overdue</span><span class="w100">Last activity</span><span class="w32"></span></div>
          ${list.map(c => { const tot = c.live + c.production + c.waiting; return `<a class="tr link" href="#/c/${c.slug}/home">
            <span class="c" style="display:flex;gap:10px;align-items:center">${badge(c.code)}<span><span class="ttl">${esc(c.name)}</span><span class="sub">${c.record ? 'Record on' : 'Record off'} · ${c.site.replace('https://', '')}</span></span></span>
            <span class="w100">${c.cms}</span>
            <span class="w220"><span class="pipe"><i style="flex:${c.live};background:var(--ok)"></i><i style="flex:${c.production};background:var(--info)"></i><i style="flex:${Math.max(c.waiting, 0)};background:var(--warn)"></i></span><span class="sub">${c.live} live · ${c.production} in production</span></span>
            <span class="w100">${c.waiting ? `<b>${c.waiting}</b><span class="ph"> waiting on them</span>` : '<span class="muted hide-phone">0</span>'}</span>
            <span class="w100">${c.overdue ? chip(c.overdue + ' overdue', 'bad') : '<span class="muted hide-phone">0</span>'}</span>
            <span class="w100 muted">${last[c.code]}</span><span class="w32">${I('chevron-right')}</span></a>`; }).join('') || empty('search-x', 'No clients match', 'Clear the search or filters.')}
        </div><div class="legend"><span><i style="background:var(--ok)"></i>Live</span><span><i style="background:var(--info)"></i>In production</span><span><i style="background:var(--warn)"></i>Waiting on client</span></div>`;
        break;
      }
      // ---------------- Team checks ----------------
      case '/work/team-checks': {
        name = 'Team checks';
        const tab = q.get('tab') || 'me';
        const base = byClient(CHECKS);
        const sets = { me: base.filter(x => x.mine && !x.done), all: base.filter(x => !x.done), done: base.filter(x => x.done) };
        pb = pagebar(T([['me', 'Waiting on me', sets.me.length], ['all', 'All waiting', sets.all.length], ['done', 'Done', sets.done.length]], tab), clientFilter);
        const rows = sets[tab].slice().sort((a, b) => b.hours - a.hours);
        body = `<div class="table"><div class="tr th"><span class="w60">Client</span><span class="c">Item</span><span class="w140">Check</span><span class="w140">Who may hold it</span><span class="w100">Waiting</span><span class="w120"></span></div>
          ${rows.map(x => `<a class="tr link" href="${href(x.key, x.v, 'checks')}"><span class="w60">${badge(codeOf(x.key))}</span>${itemCell(x.key, x.v)}<span class="w140">${x.check}${x.round > 1 ? ` <span class="muted">· round ${x.round}</span>` : ''}</span><span class="w140" style="display:flex;gap:6px;align-items:center"><span class="avatar sm">${x.holder.split(' ').map(w => w[0]).join('').slice(0, 2)}</span>${x.holder}</span><span class="w100">${x.done ? `<span class="muted">${x.done}</span>` : x.hours >= 24 ? chip(age(x.hours), 'warn') : `<span class="muted">${age(x.hours)}</span>`}</span><span class="w120" style="text-align:right">${x.done ? '' : '<span class="btn">Open check</span>'}</span></a>`).join('') || empty('check-circle-2', 'Nothing waiting on you', 'New checks appear here when a version reaches you.')}</div>`;
        break;
      }
      // ---------------- Client review ----------------
      case '/work/client-review': {
        name = 'Client review';
        const tab = q.get('tab') || 'waiting';
        const base = byClient(REVIEW);
        const n = s => base.filter(x => x.state === s).length;
        pb = pagebar(T([['waiting', 'Waiting on client', n('waiting')], ['changes', 'Changes requested', n('changes')], ['approved', 'Approved', n('approved')]], tab), clientFilter);
        const SLA = 5;
        body = `<div class="table"><div class="tr th"><span class="w60">Client</span><span class="c">Item</span><span class="w140">Reviewer</span><span class="w220">${tab === 'waiting' ? 'Waited (reply expected in 5 days)' : 'Note'}</span><span class="w120"></span></div>
          ${base.filter(x => x.state === tab).map(x => `<a class="tr link" href="${href(x.key, x.v, 'final')}"><span class="w60">${badge(codeOf(x.key))}</span>${itemCell(x.key, x.v)}<span class="w140">${x.by}</span>
            <span class="w220">${tab === 'waiting' ? `<span class="meter ${x.days > SLA ? 'late' : ''}"><i style="width:${Math.min(100, x.days / SLA * 100)}%"></i></span><span class="sub">${x.days} days${x.days > SLA ? ', late' : ''}</span>` : `<span class="${tab === 'approved' ? 'muted' : ''}">${x.note}</span>`}</span>
            <span class="w120" style="text-align:right">${tab === 'waiting' ? `<button class="btn" data-act="toast" data-msg="Reminder sent to ${x.by}">Remind</button>` : tab === 'changes' ? '<span class="btn">Open</span>' : ''}</span></a>`).join('') || empty('inbox', 'Nothing here', 'Versions move here when a client is asked to review.')}</div>`;
        break;
      }
      // ---------------- Open versions ----------------
      case '/work/open-versions': {
        name = 'Open versions';
        const stage = q.get('stage') || '';
        const base = byClient(OPEN);
        const groups = [['writing', 'Writing', [1, 2, 3, 4, 5]], ['checks', 'In checks', [6, 7, 8]], ['client', 'With client', [9]]];
        const tab = q.get('tab') || 'all';
        const inTab = x => tab === 'all' || groups.find(g => g[0] === tab)[2].includes(x.stage);
        pb = pagebar(T([['all', 'All', base.length]].concat(groups.map(([id, l, s]) => [id, l, base.filter(x => s.includes(x.stage)).length])), tab), clientFilter);
        body = `<div class="table"><div class="tr th"><span class="w60">Client</span><span class="c">Item</span><span class="w80">Kind</span><span class="w220">Stage</span><span class="w100">Opened</span></div>
          ${base.filter(inTab).map(x => `<a class="tr link" href="${href(x.key, x.v, 'brief')}"><span class="w60">${badge(codeOf(x.key))}</span>${itemCell(x.key, x.v)}<span class="w80">${x.kind}</span>
            <span class="w220"><span class="steps">${STAGES.slice(0, 9).map((s, i) => `<i class="${i + 1 < x.stage ? 'd' : i + 1 === x.stage ? 'n' : ''}"></i>`).join('')}</span><span class="sub">${STAGES[x.stage - 1]} · step ${x.stage} of 9</span></span>
            <span class="w100 muted">${x.started}</span></a>`).join('')}</div>`;
        break;
      }
      // ---------------- Refresh clock ----------------
      case '/work/refresh': {
        name = 'Refresh clock';
        const tab = q.get('tab') || 'soon';
        const base = byClient(REFRESH);
        const sets = { overdue: base.filter(x => x.days != null && x.days < 0), soon: base.filter(x => x.days != null && x.days >= 0 && x.days <= 7), prio: base.filter(x => !x.priority), all: base };
        pb = pagebar(T([['soon', 'Due in 7 days', sets.soon.length], ['overdue', 'Overdue', sets.overdue.length], ['prio', 'Needs a priority', sets.prio.length], ['all', 'All', sets.all.length]], tab), clientFilter);
        body = `<div class="table"><div class="tr th"><span class="w60">Client</span><span class="c">Item</span><span class="w80">Priority</span><span class="w120">Due</span><span class="w120">Clock</span><span class="w140"></span></div>
          ${sets[tab].map(x => `<a class="tr link" href="${href(x.key)}"><span class="w60">${badge(codeOf(x.key))}</span>${itemCell(x.key)}<span class="w80">${x.priority ? chip(x.priority, x.priority === 'P1' ? 'bad' : x.priority === 'P2' ? 'warn' : '') : '<span class="muted">None</span>'}</span>
            <span class="w120 ${x.due ? '' : 'muted'}">${x.due || 'Not set'}</span><span class="w120">${x.days == null ? '<span class="muted">No clock</span>' : x.days < 0 ? chip(`${-x.days} days over`, 'bad') : x.days <= 7 ? chip(`${x.days} day${x.days === 1 ? "" : "s"} left`, 'warn') : `<span class="muted">${x.days} days left</span>`}</span>
            <span class="w140" style="text-align:right">${x.priority ? `<button class="btn" data-act="toast" data-msg="Opens the next version of ${x.key}">Start next version</button>` : `<button class="btn" data-act="toast" data-msg="Set priority: P1, P2 or P3">Set priority</button>`}</span></a>`).join('') || empty('timer', 'Nothing due', 'Items show here 7 days before their refresh date.')}</div>`;
        break;
      }
      // ---------------- Content types ----------------
      case '/manage/content-types': {
        name = 'Content types';
        pb = pagebar('<div class="tabs"></div>', `<button class="btn primary" data-act="toast" data-msg="New content type drawer: name, code, list it feeds">${I('plus')} New content type</button>`);
        const used = { ART: [4, 196], SVC: [3, 11], LIP: [2, 14], MED: [2, 6] };
        const dest = { ART: 'Webflow, Sanity, WordPress, Astro', SVC: 'Sanity, Webflow', LIP: 'Posted by hand', MED: 'Package download' };
        body = `<div class="typegrid">${M.types.map(t => `<div class="card typecard"><div class="head"><span class="ticon">${I(t.icon)}</span><h3>${t.label}</h3>${kebab('Rename|Edit fields|Archive')}</div>
          <div class="kv"><span>Code</span><b class="mono">${t.code}</b></div><div class="kv"><span>Feeds list</span><b>${t.label}</b></div><div class="kv"><span>Goes to</span><b>${dest[t.code]}</b></div>
          <div class="kv"><span>Clients using</span><b>${used[t.code][0]} of ${M.clients.length}</b></div><div class="kv"><span>Items</span><b>${used[t.code][1]}</b></div></div>`).join('')}</div>`;
        break;
      }
      // ---------------- Writer keys ----------------
      case '/manage/writer-keys': {
        name = 'Writer keys';
        pb = pagebar(T([['active', 'Active', 2], ['revoked', 'Revoked', 1]], q.get('tab') || 'active'), `<button class="btn primary" data-act="toast" data-msg="New writer key dialog: name, then copy it once">${I('plus')} New writer key</button>`);
        const keys = q.get('tab') === 'revoked' ? [['Old laptop, Priya', '01/06/2026', '19/08/2026', 'All clients']] : [['Writer laptop, Dev', '02/10/2026', '12 min ago', 'All clients'], ['Research runner', '14/09/2026', 'Yesterday', 'NWD, BPH']];
        body = `<div class="table"><div class="tr th"><span class="c">Name</span><span class="w140">Can write to</span><span class="w120">Created</span><span class="w120">Last used</span><span class="w32"></span></div>
          ${keys.map(([n, c, l, s]) => `<div class="tr"><span class="c" style="display:flex;gap:10px;align-items:center"><span class="ticon">${I('key-round')}</span><span class="ttl">${n}</span></span><span class="w140">${s}</span><span class="w120 muted">${c}</span><span class="w120 muted">${l}</span><span class="w32">${q.get('tab') === 'revoked' ? '' : kebab('Rename|Revoke key')}</span></div>`).join('')}</div>`;
        break;
      }
      // ---------------- Reports ----------------
      case '/manage/reports': {
        name = 'Reports';
        const range = q.get('range') || '30d';
        pb = pagebar(T([['30d', 'Last 30 days'], ['qtr', 'This quarter'], ['year', 'This year']], range).replace(/tab=/g, 'range='), `<button class="btn" data-act="toast" data-msg="CSV downloaded">${I('download')} Export CSV</button>`);
        const kp = [['Published', 23, '+6 on last period', 'ok'], ['Live pieces', 96, '+23', 'ok'], ['Median days to publish', 11, '-2 days', 'ok'], ['Refreshes overdue', 4, '+1', 'bad']];
        const max = Math.max(...M.clients.map(c => c.live));
        body = `<div class="kpis">${kp.map(([l, n, d, t]) => `<div class="kpi"><small>${l}</small><b>${n}</b><span class="delta ${t}">${d}</span></div>`).join('')}</div>
          <div class="card"><div class="head"><h3>Live pieces by client</h3></div>${M.clients.map(c => `<div class="barrow">${badge(c.code)}<span class="bname">${esc(c.name)}</span><span class="bar"><i style="width:${c.live / max * 100}%;background:${c.accent}"></i></span><b>${c.live}</b></div>`).join('')}</div>
          <div class="table"><div class="tr th"><span class="c">Client</span><span class="w100">Published</span><span class="w100">Live</span><span class="w120">Days to publish</span><span class="w120">Client reply</span></div>${M.clients.map((c, i) => `<div class="tr"><span class="c" style="display:flex;gap:10px;align-items:center">${badge(c.code)}${esc(c.name)}</span><span class="w100">${[9, 5, 7, 2][i]}</span><span class="w100">${c.live}</span><span class="w120">${[10, 14, 9, 12][i]} days</span><span class="w120">${[2, 6, 1, 3][i]} days</span></div>`).join('')}</div>`;
        break;
      }
      // ---------------- Audit log ----------------
      case '/manage/audit': {
        name = 'Audit log';
        pb = pagebar(`<div class="tabs" style="gap:8px">${clientFilter}<select class="input select-sm"><option>Anyone</option><option>Asha Rao</option><option>Dev Malhotra</option><option>Maya Chen</option></select><select class="input select-sm hide-phone"><option>Any action</option><option>Published</option><option>Connections</option><option>Settings</option><option>Reviews</option></select><select class="input select-sm hide-phone"><option>Last 7 days</option><option>Last 30 days</option><option>Pick dates</option></select></div>`, `<button class="btn" data-act="toast" data-msg="CSV downloaded">${I('download')} Export</button>`);
        body = AUDIT.map(([day, rows]) => { const rs = rows.filter(x => !cf || x[2] === cf); return rs.length ? `<div><div class="dayhead">${day}</div><div class="table">${rs.map(([t, who, code, verb, target]) => `<div class="tr"><span class="w60 muted mono">${t}</span><span class="avatar sm">${who.split(' ').map(w => w[0]).join('')}</span><span class="c"><b>${who}</b> ${verb} <span style="color:var(--info)">${target}</span></span>${badge(code)}</div>`).join('')}</div></div>` : ''; }).join('') || empty('scroll-text', 'No activity', 'Try a wider date range.');
        body = `<div class="muted" style="font-size:12px">Times in UTC</div>` + body;
        break;
      }
      // ---------------- Trash ----------------
      case '/manage/trash': {
        name = 'Trash';
        pb = pagebar(T([['all', 'All', 3], ['clients', 'Clients', 0], ['items', 'Items', 2], ['keys', 'Keys', 1]], q.get('tab') || 'all'));
        const rows = [['file-text', 'Old pricing page draft', 'KSL-SVC-0001', 'KSL', 'Dev Malhotra', '20/11/2026', 19], ['file-text', 'Holiday campaign recap', 'NWD-ART-0003', 'NWD', 'Asha Rao', '06/11/2026', 5], ['key-round', 'Writer key: Old laptop, Priya', 'Writer key', 'NWD', 'Asha Rao', '19/08/2026', 0]];
        const tab = q.get('tab') || 'all';
        const shown = rows.filter(x => tab === 'all' || (tab === 'items' && x[0] === 'file-text') || (tab === 'keys' && x[0] === 'key-round'));
        body = `<div class="table"><div class="tr th"><span class="c">What</span><span class="w60">Client</span><span class="w140">Deleted by</span><span class="w120">Deleted</span><span class="w120">Kept for</span><span class="w140"></span></div>
          ${shown.map(([ic, n, k, code, by, when, left]) => `<div class="tr"><span class="c" style="display:flex;gap:10px;align-items:center"><span class="ticon">${I(ic)}</span><span><span class="ttl">${n}</span><span class="sub mono">${k}</span></span></span><span class="w60">${badge(code)}</span><span class="w140">${by}</span><span class="w120 muted">${when}</span><span class="w120">${left > 7 ? `<span class="muted">${left} days</span>` : left > 0 ? chip(left + ' days', 'warn') : chip('Last day', 'bad')}</span><span class="w140" style="text-align:right;display:flex;gap:6px;justify-content:flex-end"><button class="btn" data-act="toast" data-msg="${n} restored">Restore</button>${kebab('Delete for ever')}</span></div>`).join('') || empty('trash-2', 'Trash is empty', 'Deleted clients, items and keys stay here for 30 days.')}</div>`;
        break;
      }
      // ---------------- Inbox ----------------
      default: {
        name = 'Inbox';
        const tab = q.get('tab') || 'all';
        const items = [
          ...CHECKS.filter(x => x.mine && !x.done).map(x => ({ kind: 'check', icon: 'list-checks', key: x.key, v: x.v, what: `${x.check}${x.round > 1 ? ', round ' + x.round : ''}`, age: x.hours, tone: x.hours >= 24 ? 'warn' : '', action: 'Open check', to: href(x.key, x.v, 'checks') })),
          ...REVIEW.filter(x => x.state === 'changes').map(x => ({ kind: 'client', icon: 'message-square', key: x.key, v: x.v, what: `Changes requested: ${x.note}`, age: x.days * 24, tone: '', action: 'Open', to: href(x.key, x.v, 'final') })),
          ...REVIEW.filter(x => x.state === 'waiting' && x.days > 5).map(x => ({ kind: 'client', icon: 'hourglass', key: x.key, v: x.v, what: `Waiting on ${x.by} for ${x.days} days`, age: x.days * 24, tone: 'warn', action: 'Remind', to: href(x.key, x.v, 'final') })),
          ...REFRESH.filter(x => x.days != null && x.days < 0).map(x => ({ kind: 'refresh', icon: 'timer-reset', key: x.key, what: `Refresh ${-x.days} days overdue`, age: -x.days * 24, tone: 'bad', action: 'Start next version', to: href(x.key) })),
        ].filter(x => !cf || codeOf(x.key) === cf).sort((a, b) => b.age - a.age);
        const n = k => items.filter(x => x.kind === k).length;
        pb = pagebar(T([['all', 'Everything', items.length], ['check', 'Checks', n('check')], ['client', 'Clients', n('client')], ['refresh', 'Refreshes', n('refresh')]], tab), clientFilter);
        const shown = items.filter(x => tab === 'all' || x.kind === tab);
        const stats = [['Checks on me', n('check'), 'list-checks', '/work/team-checks'], ['With clients', REVIEW.filter(x => x.state === 'waiting').length, 'message-square', '/work/client-review'], ['Open versions', OPEN.length, 'git-branch', '/work/open-versions'], ['Refresh overdue', REFRESH.filter(x => x.days != null && x.days < 0).length, 'timer-reset', '/work/refresh?tab=overdue']];
        const health = c => c.overdue > 1 ? ['bad', 'Behind'] : c.overdue || c.waiting > 1 ? ['warn', 'Watch'] : ['ok', 'On track'];
        body = `<div class="stats">${stats.map(([l, v, ic, h]) => `<a class="stat" href="#${h}"><span class="ticon">${I(ic)}</span><span><b>${v}</b><small>${l}</small></span></a>`).join('')}</div>
          <div class="inboxgrid"><div class="table">${shown.map(x => `<a class="tr link inrow" href="${x.to}"><span class="ticon ${x.tone}">${I(x.icon)}</span>${badge(codeOf(x.key))}<span class="c"><span class="ttl">${esc(title(x.key))}</span><span class="sub"><span class="mono">${x.key}${x.v ? '-V' + x.v : ''}</span> · ${esc(x.what)}</span></span><span class="w80 ${x.tone === 'bad' ? 'clock bad' : 'muted'}" style="text-align:right">${age(x.age)}</span><span class="w140 hide-phone" style="text-align:right"><span class="btn">${x.action}</span></span></a>`).join('') || empty('party-popper', 'All clear', 'Nothing needs you right now.')}</div>
          <div class="card side"><div class="head"><h3>Clients</h3><a class="muted" href="#/clients" style="font-size:12px">See all</a></div>${M.clients.map(c => { const [t, l] = health(c); return `<a class="hrow" href="#/c/${c.slug}/home">${badge(c.code)}<span class="c"><span class="ttl">${esc(c.name)}</span><span class="sub">${c.production} in production · ${c.waiting} with client</span></span><span class="hdot ${t}" title="${l}"></span></a>`; }).join('')}
          <div class="legend" style="padding:0"><span><i class="hdot ok"></i>On track</span><span><i class="hdot warn"></i>Watch</span><span><i class="hdot bad"></i>Behind</span></div></div></div>`;
      }
    }
    return { crumbs: crumbs(name), pagebar: pb, body };
  }

  window.ALL = { view };
})();
