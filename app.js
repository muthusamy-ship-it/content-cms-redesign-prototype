// Content CMS redesign, clickable prototype. Plain JS, hash routes, mock data only.
(function () {
  const M = window.MOCK;
  const S = {
    role: load('role', 'team'),          // 'team' (super-admin) or 'client'
    viewingAs: false,                    // team person using View as client
    theme: load('theme', 'light'),
    published: {},                       // key -> true after Publish in this session
    pushed: {},
    defaultDest: 'Webflow',
    conn: { Webflow: 'Connected', WordPress: 'Not set', Sanity: 'Not set' },
    vis: Object.fromEntries(M.fileTypes.map(f => [f[0], f[1]])),
    keys: M.apiKeys.slice(),
  };
  function load(k, d) { try { return localStorage.getItem('proto.' + k) || d; } catch (e) { return d; } }
  function save(k, v) { try { localStorage.setItem('proto.' + k, v); } catch (e) {} }
  document.documentElement.dataset.theme = S.theme;

  const $ = s => document.querySelector(s);
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const I = n => `<i data-lucide="${n}"></i>`;
  const client = slug => M.clients.find(c => c.slug === slug) || M.clients[0];
  const type = id => M.types.find(t => t.id === id);
  const TYPE_OF_CODE = { ART: 'articles', SVC: 'service-pages', LIP: 'linkedin', MED: 'medium' };
  const item = key => M.items.find(i => i.key === key) || (key && Object.assign({}, M.items[0], { key, type: TYPE_OF_CODE[key.split('-')[1]] || 'articles', title: 'Sample item ' + key }));
  const clientMode = () => S.role === 'client' || S.viewingAs;
  const go = h => { location.hash = h; };
  window.PROTO = { S, go };

  // ---------- routing ----------
  function parse() {
    const raw = location.hash.replace(/^#/, '') || '/inbox';
    const [path, qs] = raw.split('?');
    return { path, parts: path.split('/').filter(Boolean), q: new URLSearchParams(qs || '') };
  }
  function withQ(path, q, changes) {
    const n = new URLSearchParams(q);
    Object.entries(changes).forEach(([k, v]) => v == null || v === '' ? n.delete(k) : n.set(k, v));
    const s = n.toString();
    return '#' + path + (s ? '?' + s : '');
  }

  // Old addresses from today's app, redirected to their new homes.
  const REDIRECTS = [
    [/^\/admin$/, () => '/inbox', 'Admin Overview'],
    [/^\/admin\/orgs$/, () => '/clients', 'Organizations'],
    [/^\/admin\/reviews$/, () => '/work/client-review', 'Admin Reviews'],
    [/^\/admin\/setup\/([^/]+)\/general$/, m => `/c/${m[1]}/setup/settings/general`, 'Client setup: General'],
    [/^\/admin\/setup\/([^/]+)\/people$/, m => `/c/${m[1]}/setup/settings/people`, 'Client setup: People'],
    [/^\/admin\/setup\/([^/]+)\/connections$/, m => `/c/${m[1]}/setup/connections/cms`, 'Client setup: Connections'],
    [/^\/admin\/setup\/([^/]+)\/publishing$/, m => `/c/${m[1]}/setup/connections/types`, 'Client setup: Publishing'],
    [/^\/admin\/setup\/([^/]+)\/brand$/, m => `/c/${m[1]}/setup/settings/brand`, 'Client setup: Brand'],
    [/^\/admin\/setup\/([^/]+)\/taxonomies$/, m => `/c/${m[1]}/setup/authors/authors`, 'Client setup: Taxonomies'],
    [/^\/admin\/setup\/([^/]+)\/comments$/, m => `/c/${m[1]}/setup/settings/comments`, 'Client setup: Comments and email'],
    [/^\/admin\/orgs\/([^/]+)\/settings$/, m => `/c/${m[1]}/setup/settings/general`, 'Old org settings'],
    [/^\/admin\/orgs\/([^/]+)\/blogs$/, m => `/c/${m[1]}/list/articles`, 'Old Blogs tab'],
    [/^\/([a-z]+)\/blogs$/, m => `/c/${m[1]}/list/articles`, 'Client Blogs cards'],
    [/^\/team\/items\/([A-Z]+-[A-Z]+-\d+)$/, m => `/c/${slugOfKey(m[1])}/i/${m[1]}/overview`, 'Team item page'],
  ];
  function slugOfKey(key) { const code = key.split('-')[0]; return (M.clients.find(c => c.code === code) || M.clients[0]).slug; }

  function route() {
    const r = parse();
    for (const [re, to, name] of REDIRECTS) {
      const m = r.path.match(re);
      if (m) { toast(`Old address "${name}" redirected here`); location.replace('#' + to(m)); return; }
    }
    if (S.role === 'client' && !r.path.startsWith('/c/') && r.path !== '/map') { location.replace('#/c/northwind/home'); return; }
    if (clientMode() && /^\/c\/[^/]+\/(setup|review)(\/|$)|\/v\/\d+\/(push|edit|drafts|factcheck|checks)$|\/i\/[^/]+\/(research|search|feedback)$/.test(r.path)) { toast('That page is for the team only'); location.replace(`#/c/${r.parts[1] || 'northwind'}/home`); return; }
    { const k = r.path.match(/\/i\/([A-Z]+-[A-Z]+-\d+)/); const it0 = k && M.items.find(i => i.key === k[1]); if (clientMode() && it0 && !it0.released) { toast('Not shared with you yet'); location.replace(`#/c/${r.parts[1]}/home`); return; } }
    const sk = document.querySelector('.body'); if (sk && !r.q.get('m') && !r.q.get('drawer') && !r.q.get('dialog') && route.last !== r.path) { sk.innerHTML = '<div class="skel"><div class="skeleton" style="width:40%"></div><div class="skeleton"></div><div class="skeleton" style="width:85%"></div><div class="skeleton" style="width:70%"></div></div>'; route.last = r.path; clearTimeout(route.t); route.t = setTimeout(() => render(parse()), 140); return; }
    route.last = r.path;
    render(r);
  }

  // ---------- render ----------
  function render(r) {
    const p = r.parts;
    let view;
    if (p[0] === 'map') view = mapPage(r);
    else if (p[0] !== 'c') { view = window.ALL.view(r, ctx()); view.sidebar = allSidebar(r.path); }
    else if (p[2] === 'i') view = window.ITEM.view(r, ctx());
    else view = clientLevel(r);
    const ov = window.EXTRA.overlay(r, ctx()); if (ov) Object.assign(view, ov);
    $('#app').innerHTML = frame(view, r);
    if (window.lucide) lucide.createIcons({ attrs: { class: 'lucide' } });
    bindAfterRender();
  }
  function ctx() { return { S, M, I, esc, client, type, item, clientMode, withQ, go, toast, tabs, pagebar, table, chip }; }

  function frame(v, r) {
    const banner = S.viewingAs ? `<div class="banner">${I('eye')} Viewing as ${esc(client(r.parts[1]).name)}. You see what the client sees.<button class="btn x" data-act="exit-view">Exit</button></div>` : '';
    const drawer = v.drawer ? `<div class="scrim" data-act="close-overlay"></div>${v.drawer}` : '';
    const dialog = v.dialog ? `<div class="scrim" data-act="close-overlay"></div><div class="dialog">${v.dialog}</div>` : '';
    return `<div class="app" id="shell">
      <aside class="sidebar">${v.sidebar}</aside>
      <div class="main">${banner}
        <div class="topbar"><button class="hamburger" data-act="nav">${I('menu')}</button><div class="crumbs">${v.crumbs}</div><div class="top-actions" style="display:flex;gap:6px">${v.top || ''}</div></div>
        ${v.pagebar || ''}
        <div class="body">${v.body}</div>
      </div></div>${drawer}${dialog}${guide()}`;
  }

  function guide() {
    return `<div class="guide"><span class="label">Prototype</span>
      <div class="seg"><button class="${S.role === 'team' ? 'on' : ''}" data-act="role" data-v="team">Team (admin)</button><button class="${S.role === 'client' ? 'on' : ''}" data-act="role" data-v="client">Client</button></div>
      <button class="btn" data-act="theme" title="Light or dark">${I(S.theme === 'dark' ? 'sun' : 'moon')}</button>
      <a class="btn" href="#/map">${I('map')} Screens</a></div>`;
  }

  // ---------- shared pieces ----------
  function tabs(list, current) {
    return `<div class="tabs">${list.map(([id, label, href]) => `<a href="${href}" class="${id === current ? 'on' : ''}">${label}</a>`).join('')}</div>`;
  }
  function pagebar(inner, right) { return `<div class="pagebar">${inner || '<div class="tabs"></div>'}${right || ''}</div>`; }
  function chip(t, tone) { return `<span class="chip ${tone || ''}">${esc(t)}</span>`; }
  function table(head, rows) {
    return `<div class="table"><div class="tr th">${head}</div>${rows.join('') || '<div class="empty">Nothing here yet.</div>'}</div>`;
  }
  function navLink(href, icon, label, on, n) {
    return `<a href="${href}" class="${on ? 'on' : ''}">${I(icon)}<span>${label}</span>${n != null ? `<span class="n">${n}</span>` : ''}</a>`;
  }
  function account() {
    const who = clientMode() ? { n: 'Maya Chen', r: 'Client admin', i: 'MC' } : { n: M.me.name, r: M.me.role, i: M.me.initials };
    return `<div class="account"><div class="avatar">${who.i}</div><div><div>${who.n}</div><small>${who.r}</small></div></div>`;
  }
  function switcher(label, sub, code) {
    if (clientMode()) return `<div class="switcher"><span class="badge">${code}</span><span class="t"><b>${esc(label)}</b><small>${esc(sub)}</small></span></div>`;
    return `<button class="switcher" data-act="switcher"><span class="badge">${code}</span><span class="t"><b>${esc(label)}</b><small>${esc(sub)}</small></span>${I('chevrons-up-down')}</button>`;
  }
  function switcherMenu() {
    return `<div class="menu" id="switch-menu" style="top:58px;left:8px;width:232px">
      <a href="#/inbox">${I('layers')} All clients</a><div class="sep"></div>
      ${M.clients.map(c => `<a href="#/c/${c.slug}/home"><span class="mono">${c.code}</span> ${esc(c.name)}</a>`).join('')}</div>`;
  }

  // ---------- level 1: all clients ----------
  function allSidebar(cur) {
    const L = (h, i, l, n) => navLink('#' + h, i, l, cur === h, n);
    return `${switcher('All clients', `${M.clients.length} clients`, 'ALL')}
      <nav class="nav"><div class="group">Work</div>
      ${L('/inbox', 'inbox', 'Inbox', 6)}${L('/clients', 'building-2', 'Clients', M.clients.length)}
      ${L('/work/team-checks', 'list-checks', 'Team checks', 3)}${L('/work/client-review', 'message-square', 'Client review', 2)}
      ${L('/work/open-versions', 'git-branch', 'Open versions', 7)}${L('/work/refresh', 'timer-reset', 'Refresh clock', 2)}
      <div class="group">Manage</div>
      ${L('/manage/content-types', 'shapes', 'Content types')}${L('/manage/writer-keys', 'key-round', 'Writer keys')}
      ${L('/manage/reports', 'bar-chart-3', 'Reports')}${L('/manage/audit', 'scroll-text', 'Audit log')}${L('/manage/trash', 'trash-2', 'Trash')}
      </nav>${account()}`;
  }
  function allClients(r) {
    const path = r.path;
    const sidebar = allSidebar(path);
    const crumb = t => `<b>${t}</b>`;
    const clientFilter = `<select class="input" style="width:auto;padding:6px 10px" data-act="qsel" data-k="client"><option value="">All clients</option>${M.clients.map(c => `<option ${r.q.get('client') === c.code ? 'selected' : ''}>${c.code}</option>`).join('')}</select>`;
    const f = rows => r.q.get('client') ? rows.filter(x => x.client === r.q.get('client')) : rows;
    const keyLink = (key, v, page) => `#/c/${slugOfKey(key)}/i/${key}/${v ? `v/${v}/${page || 'checks'}` : 'overview'}`;
    let body = '', pb = '', crumbs = '';
    switch (path) {
      case '/clients': crumbs = crumb('Clients');
        pb = pagebar(`<div class="tabs"><input class="input search" placeholder="Search clients" value="${esc(r.q.get('q') || '')}" data-act="qinput" data-k="q"></div>`, `<button class="btn primary" data-act="m-open" data-m="add-client">${I('plus')} Add client</button>`);
        body = table(`<span class="w60">Code</span><span class="c">Name</span><span class="w100">CMS</span><span class="w80">Live</span><span class="w100">In production</span><span class="w120">Waiting on client</span><span class="w120">Refresh overdue</span><span class="w80">Record</span>`,
          M.clients.filter(c => !r.q.get('q') || c.name.toLowerCase().includes(r.q.get('q').toLowerCase())).map(c => `<a class="tr link" href="#/c/${c.slug}/home"><span class="w60 mono">${c.code}</span><span class="c" style="font-weight:600">${esc(c.name)}</span><span class="w100">${c.cms}</span><span class="w80">${c.live}</span><span class="w100">${c.production}</span><span class="w120">${c.waiting}</span><span class="w120">${c.overdue ? chip(c.overdue + ' overdue', 'bad') : '0'}</span><span class="w80">${c.record ? 'On' : chip('Off')}</span></a>`));
        break;
      case '/work/team-checks': crumbs = crumb('Team checks');
        pb = pagebar(tabs([['me', 'Waiting on me', withQ(path, r.q, { tab: 'me' })], ['all', 'All waiting', withQ(path, r.q, { tab: 'all' })], ['done', 'Done', withQ(path, r.q, { tab: 'done' })]], r.q.get('tab') || 'me'), clientFilter);
        body = (r.q.get('tab') === 'done') ? table('<span class="c">Version</span>', []) : table(`<span class="w180">Version</span><span class="w60">Client</span><span class="c">Check</span><span class="w60">Round</span><span class="w140">Who may hold it</span><span class="w140">Waiting since</span>`,
          f(M.teamChecks).filter(t => r.q.get('tab') === 'all' || t.holder !== 'Final checker').map(t => `<a class="tr link" href="${keyLink(t.key, t.v)}"><span class="w180 mono">${t.key}-V${t.v}</span><span class="w60 mono">${t.client}</span><span class="c">${t.check}</span><span class="w60">${t.round}</span><span class="w140">${t.holder}</span><span class="w140 muted">${t.since}</span></a>`));
        break;
      case '/work/client-review': crumbs = crumb('Client review');
        const st = r.q.get('tab') || 'waiting';
        const map = { waiting: 'Waiting on client', changes: 'Changes requested', approved: 'Approved' };
        pb = pagebar(tabs([['waiting', 'Waiting on client', withQ(path, r.q, { tab: 'waiting' })], ['changes', 'Changes requested', withQ(path, r.q, { tab: 'changes' })], ['approved', 'Approved', withQ(path, r.q, { tab: 'approved' })]], st), clientFilter);
        body = table(`<span class="w180">Version</span><span class="w60">Client</span><span class="c">State</span><span class="w140">Waited</span>`,
          f(M.clientReview).filter(x => x.state === map[st]).map(x => `<a class="tr link" href="${keyLink(x.key, x.v, 'final')}"><span class="w180 mono">${x.key}-V${x.v}</span><span class="w60 mono">${x.client}</span><span class="c">${x.state}</span><span class="w140">${x.late ? chip(x.waited + ', late', 'warn') : x.waited}</span></a>`));
        break;
      case '/work/open-versions': crumbs = crumb('Open versions');
        pb = pagebar('<div class="tabs"></div>', clientFilter);
        body = table(`<span class="w180">Version</span><span class="c">Title</span><span class="w140">Stage</span>`,
          M.items.filter(i => i.open).map(i => `<a class="tr link" href="#/c/northwind/i/${i.key}/v/${i.open}/brief"><span class="w180 mono">${i.key}-V${i.open}</span><span class="c">${esc(i.title)}</span><span class="w140">${i.stage}</span></a>`));
        break;
      case '/work/refresh': crumbs = crumb('Refresh clock');
        const rt = r.q.get('tab') || 'soon';
        const rm = { soon: 'Due soon', overdue: 'Overdue', prio: 'Needs a priority' };
        pb = pagebar(tabs([['soon', 'Due soon', withQ(path, r.q, { tab: 'soon' })], ['overdue', 'Overdue', withQ(path, r.q, { tab: 'overdue' })], ['prio', 'Needs a priority', withQ(path, r.q, { tab: 'prio' })], ['all', 'All', withQ(path, r.q, { tab: 'all' })]], rt), clientFilter);
        body = table(`<span class="w180">Item</span><span class="w60">Client</span><span class="w80">Priority</span><span class="c">Due</span><span class="w140">State</span>`,
          f(M.refresh).filter(x => rt === 'all' || x.state === rm[rt]).map(x => `<a class="tr link" href="${keyLink(x.key)}"><span class="w180 mono">${x.key}</span><span class="w60 mono">${x.client}</span><span class="w80">${x.priority || '<span class="muted">None</span>'}</span><span class="c">${x.due || '<span class="muted">Set a priority first</span>'}</span><span class="w140">${x.state === 'Overdue' ? chip('Overdue', 'bad') : x.state === 'Due soon' ? chip('Due soon', 'warn') : chip(x.state)}</span></a>`));
        break;
      case '/manage/content-types': crumbs = crumb('Content types');
        pb = pagebar('<div class="tabs"></div>', `<button class="btn primary" data-act="m-open" data-m="new-type">${I('plus')} New content type</button>`);
        body = table(`<span class="c">Type</span><span class="w80">Code</span><span class="w140">Feeds list</span><span class="w120">Clients using</span>`,
          M.types.map(t => `<div class="tr"><span class="c" style="font-weight:600">${t.label}</span><span class="w80 mono">${t.code}</span><span class="w140">${t.label}</span><span class="w120">${M.clients.length}</span></div>`));
        break;
      case '/manage/writer-keys': crumbs = crumb('Writer keys');
        pb = pagebar('<div class="tabs"></div>', `<button class="btn primary" data-act="m-open" data-m="new-writer-key">${I('plus')} New writer key</button>`);
        body = table(`<span class="c">Name</span><span class="w140">Created</span><span class="w140">Last used</span><span class="w32"></span>`,
          M.writerKeys.map(k => `<div class="tr"><span class="c" style="font-weight:600">${k.name}</span><span class="w140 muted">${k.created}</span><span class="w140 muted">${k.lastUsed}</span><span class="w32"><button class="kebab" data-act="rowmenu" data-items="Revoke key">${I('more-horizontal')}</button></span></div>`));
        break;
      case '/manage/reports': crumbs = crumb('Reports');
        body = `<div class="kpis"><div class="kpi"><b>96</b><small>Live pieces</small></div><div class="kpi"><b>14</b><small>In production</small></div><div class="kpi"><b>3</b><small>Waiting on clients</small></div><div class="kpi"><b>4</b><small>Refreshes overdue</small></div></div>` +
          table(`<span class="c">Client</span><span class="w100">Published this month</span><span class="w100">Live</span>`, M.clients.map(c => `<div class="tr"><span class="c">${esc(c.name)}</span><span class="w100">${Math.round(c.live / 6)}</span><span class="w100">${c.live}</span></div>`));
        break;
      case '/manage/audit': crumbs = crumb('Audit log');
        pb = pagebar(`<div class="tabs" style="gap:8px">${clientFilter}<select class="input" style="width:auto;padding:6px 10px"><option>Any person</option><option>Asha Rao</option><option>Dev Malhotra</option></select><select class="input" style="width:auto;padding:6px 10px"><option>Any action</option><option>Published</option><option>Saved connection</option></select><select class="input" style="width:auto;padding:6px 10px"><option>Last 7 days</option><option>Last 30 days</option></select></div>`);
        body = table(`<span class="w140">When (UTC)</span><span class="w120">Person</span><span class="w60">Client</span><span class="w180">Action</span><span class="c">Target</span>`,
          f(M.audit).map(a => `<div class="tr"><span class="w140 muted">${a.when}</span><span class="w120">${a.who}</span><span class="w60 mono">${a.client}</span><span class="w180">${a.action}</span><span class="c">${a.target}</span></div>`));
        break;
      case '/manage/trash': crumbs = crumb('Trash');
        body = table(`<span class="c">Item</span><span class="w140">Deleted</span><span class="w140">Restorable until</span><span class="w32"></span>`,
          [`<div class="tr"><span class="c">Old pricing page draft <span class="mono muted">KSL-SVC-0001</span></span><span class="w140 muted">20/11/2026</span><span class="w140 muted">20/12/2026</span><span class="w32"><button class="kebab" data-act="rowmenu" data-items="Restore|Delete for ever">${I('more-horizontal')}</button></span></div>`]);
        break;
      default: crumbs = crumb('Inbox');
        body = section('Checks waiting on me', M.teamChecks.filter(t => t.holder !== 'Final checker').map(t => `<a class="tr link" href="${keyLink(t.key, t.v)}"><span class="w180 mono">${t.key}-V${t.v}</span><span class="c">${t.check}, round ${t.round}</span><span class="w140 muted">${t.since}</span></a>`)) +
          section('Versions waiting on a client', M.clientReview.filter(x => x.state === 'Waiting on client').map(x => `<a class="tr link" href="${keyLink(x.key, x.v, 'final')}"><span class="w180 mono">${x.key}-V${x.v}</span><span class="c">Waiting ${x.waited}</span><span class="w140">${x.late ? chip('Late', 'warn') : ''}</span></a>`)) +
          section('Refreshes overdue', M.refresh.filter(x => x.state === 'Overdue').map(x => `<a class="tr link" href="${keyLink(x.key)}"><span class="w180 mono">${x.key}</span><span class="c">Due ${x.due}</span><span class="w140">${chip('Overdue', 'bad')}</span></a>`));
    }
    return { sidebar, crumbs, pagebar: pb, body };
  }
  function section(title, rows) { return `<div class="card" style="padding:0;gap:0"><div class="tr" style="font-family:var(--head);font-weight:600">${title}<span class="muted" style="margin-left:auto;font-weight:400">${rows.length}</span></div>${rows.join('') || '<div class="empty">Nothing waiting.</div>'}</div>`; }

  // ---------- level 2: one client ----------
  function clientSidebar(slug, cur) {
    const c = client(slug);
    const L = (h, i, l, n) => navLink(`#/c/${slug}${h}`, i, l, cur.startsWith(h), n);
    const items = M.items.filter(i => !clientMode() || i.released);
    const count = t => items.filter(i => i.type === t).length;
    const content = L('/list/all', 'layers', 'All content', items.length) + M.types.map(t => L(`/list/${t.id}`, t.icon, t.label, count(t.id))).join('');
    if (clientMode()) {
      return `${switcher(c.name, 'Your content', c.code)}<nav class="nav">
        <div class="group">Home</div>${L('/home', 'house', 'Your content')}${L('/waiting', 'hourglass', 'Waiting on you', 1)}
        <div class="group">Content</div>${content}
        <div class="group">People and developers</div>${L('/people/members', 'users', 'Members')}${L('/people/docs', 'book-open', 'Docs')}${L('/people/api-keys', 'key-round', 'API keys')}
        </nav>${account()}`;
    }
    return `${switcher(c.name, 'Client · code ' + c.code, c.code)}<nav class="nav">
      <div class="group">Home</div>${L('/home', 'house', 'Overview')}
      <div class="group">Content</div>${content}
      <div class="group">Review</div>${L('/review/team-checks', 'list-checks', 'Team checks', 2)}${L('/review/client-review', 'message-square', 'Client review', 1)}
      <div class="group">Setup</div>${L('/setup/authors', 'tag', 'Authors and categories')}${L('/setup/connections', 'link', 'Connections')}${L('/setup/settings', 'sliders-horizontal', 'Settings')}
      </nav>${account()}`;
  }
  function clientTop(slug) {
    if (clientMode()) return '';
    return `<button class="btn" data-act="view-as">${I('eye')}<span class="lbl">View as client</span></button><button class="btn" data-act="toast" data-msg="Link copied">${I('link')}<span class="lbl">Share</span></button>`;
  }

  function clientLevel(r) {
    const [, slug, section, a, b] = r.parts;
    const c = client(slug);
    const cur = '/' + [section, a].filter(Boolean).join('/');
    const out = { sidebar: clientSidebar(slug, cur), top: clientTop(slug) };
    const base = `#/c/${slug}`;
    if (section === 'list') return Object.assign(out, listPage(r, c, a));
    if (section === 'review') return Object.assign(out, reviewPage(r, c, a));
    if (section === 'setup' && a === 'authors') return Object.assign(out, authorsPage(r, c, b || 'authors'));
    if (section === 'setup' && a === 'connections' && b === 'fieldset') return Object.assign(out, window.EXTRA.fieldset(r, c, ctx()));
    if (section === 'setup' && a === 'connections') return Object.assign(out, window.SETUP.connections(r, c, b || 'cms', ctx()));
    if (section === 'setup' && a === 'settings') return Object.assign(out, window.SETUP.settings(r, c, b || 'general', ctx()));
    if (section === 'people') return Object.assign(out, peoplePage(r, c, a));
    if (section === 'waiting') return Object.assign(out, window.EXTRA.waiting(c, ctx()));
    if (section === 'waiting-old') return Object.assign(out, { crumbs: '<b>Waiting on you</b>', body: table(`<span class="w180">Version</span><span class="c">Title</span><span class="w140">Waiting since</span>`, [`<a class="tr link" href="${base}/i/NWD-ART-0011/v/1/final"><span class="w180 mono">NWD-ART-0011-V1</span><span class="c">Revenue orchestration platforms, explained</span><span class="w140 muted">28/11/2026</span></a>`]) });
    return Object.assign(out, homePage(r, c));
  }

  function homePage(r, c) {
    const items = M.items.filter(i => !clientMode() || i.released);
    const crumbs = `<b>${clientMode() ? 'Your content' : 'Overview'}</b>`;
    const kp = clientMode()
      ? `<div class="kpis"><div class="kpi"><b>${items.filter(i => i.live).length}</b><small>Live</small></div><div class="kpi"><b>1</b><small>Waiting on you</small></div><div class="kpi"><b>${items.filter(i => i.open).length}</b><small>Being written</small></div></div>`
      : `<div class="kpis"><div class="kpi"><b>${c.live}</b><small>Live pieces</small></div><div class="kpi"><b>${c.production}</b><small>In production</small></div><div class="kpi"><b>${c.waiting}</b><small>Waiting on client</small></div><div class="kpi"><b>${c.overdue}</b><small>Refreshes overdue</small></div></div>`;
    const rows = items.slice(0, 5).map(i => itemRow(c, i));
    { const ph = window.POLISH.home(c, ctx(), items); if (ph) return { crumbs, body: ph }; }
    return { crumbs, body: kp + `<div class="card" style="padding:0;gap:0"><div class="tr" style="font-family:var(--head);font-weight:600">Recent activity</div>${rows.join('')}</div>` };
  }

  function itemRow(c, i) {
    const v = i.open || i.live;
    return `<a class="tr link item-row" href="#/c/${c.slug}/i/${i.key}/overview"><span class="c"><span class="mono muted">${i.key}</span><div class="t">${esc(i.title)}</div><div class="meta">${chip(i.funnel, i.funnel === 'BOFU' ? 'ok' : i.funnel === 'MOFU' ? 'info' : '')}${chip(i.priority, i.priority === 'P1' ? 'bad' : i.priority === 'P2' ? 'warn' : '')}<span>${i.live ? 'Live V' + i.live : 'Not live'}${i.open ? ` · V${i.open} at ${i.stage}` : ''}</span></div></span><span class="w220 clock ${i.clockTone}" style="text-align:right">${i.clock}</span></a>`;
  }

  function listPage(r, c, typeId) {
    const all = typeId === 'all';
    const t = all ? { id: 'all', label: 'All content' } : (type(typeId) || M.types[0]);
    const path = r.path, q = r.q;
    const tab = q.get('tab') || 'all';
    const vOf = i => Math.max(i.live, i.open, 1);
    const sel = k => (q.get(k) || '').split(',').filter(Boolean);
    const stageGroup = i => i.stageNo >= 10 ? 'live' : i.stageNo === 9 ? 'client' : i.stageNo >= 6 ? 'checks' : 'writing';
    let base = M.items.filter(i => (all || i.type === t.id) && (!clientMode() || i.released));
    const counts = { all: base.length, progress: base.filter(i => i.open).length, live: base.filter(i => i.live).length, refresh: base.filter(i => i.clockTone === 'bad').length };
    let items = base;
    if (tab === 'progress') items = items.filter(i => i.open); if (tab === 'live') items = items.filter(i => i.live); if (tab === 'refresh') items = items.filter(i => i.clockTone === 'bad');
    const F = { ty: sel('ty'), v: sel('v'), p: sel('p'), f: sel('f'), s: sel('s') };
    if (F.ty.length) items = items.filter(i => F.ty.includes(i.type));
    if (F.v.length) items = items.filter(i => F.v.includes(vOf(i) >= 3 ? '3' : String(vOf(i))));
    if (F.p.length) items = items.filter(i => F.p.includes(i.priority));
    if (F.f.length) items = items.filter(i => F.f.includes(i.funnel));
    if (F.s.length) items = items.filter(i => F.s.includes(stageGroup(i)));
    const qs = (q.get('q') || '').toLowerCase();
    if (qs) items = items.filter(i => (i.title + i.key).toLowerCase().includes(qs));
    const sort = q.get('sort') || 'priority';
    const prio = { P1: 1, P2: 2, P3: 3 };
    items = items.slice().sort(sort === 'version' ? (a, b) => vOf(b) - vOf(a) : sort === 'title' ? (a, b) => a.title.localeCompare(b.title) : (a, b) => (prio[a.priority] || 9) - (prio[b.priority] || 9));
    const toggle = (k, val) => { const cur = sel(k); const n = cur.includes(val) ? cur.filter(x => x !== val) : cur.concat(val); return withQ(path, q, { [k]: n.join(',') || null }); };
    const cnt = (k, val, fn) => base.filter(fn).length;
    const group = (label, k, opts) => {
      const cur = sel(k);
      const names = opts.filter(o => cur.includes(o[0])).map(o => o[1]);
      const summary = names.length === 0 ? 'Any' : names.length <= 2 ? names.join(', ') : `${names.length} selected`;
      return `<details class="msel ${cur.length ? 'has' : ''}" data-k="${k}"><summary><span class="mlabel">${label}</span><span class="mval">${summary}</span>${I('chevron-down')}</summary>
        <div class="mpanel"><div class="mhead"><b>${label}</b><button class="mlink" data-act="msel-all">Select all</button></div>
        ${opts.map(([val, l, fn]) => `<label class="mopt"><input type="checkbox" value="${val}" ${cur.includes(val) ? 'checked' : ''}><span class="mbox">${I('check')}</span><span class="c">${l}</span><span class="mcount">${cnt(k, val, fn)}</span></label>`).join('')}
        <div class="mfoot"><button class="btn" data-act="msel-clear">Clear</button><button class="btn primary" data-act="msel-apply">Apply</button></div></div></details>`;
    };
    const active = Object.values(F).reduce((a, x) => a + x.length, 0);
    const filterRow = `<div class="filterrow">
      ${all ? group('Type', 'ty', M.types.map(x => [x.id, x.label, i => i.type === x.id])) : ''}
      ${group('Version', 'v', [['1', 'V1', i => vOf(i) === 1], ['2', 'V2', i => vOf(i) === 2], ['3', 'V3+', i => vOf(i) >= 3]])}
      ${group('Priority', 'p', [['P1', 'P1', i => i.priority === 'P1'], ['P2', 'P2', i => i.priority === 'P2'], ['P3', 'P3', i => i.priority === 'P3']])}
      ${group('Funnel', 'f', [['TOFU', 'TOFU', i => i.funnel === 'TOFU'], ['MOFU', 'MOFU', i => i.funnel === 'MOFU'], ['BOFU', 'BOFU', i => i.funnel === 'BOFU']])}
      ${group('Stage', 's', [['writing', 'Writing', i => stageGroup(i) === 'writing'], ['checks', 'In checks', i => stageGroup(i) === 'checks'], ['client', 'With client', i => stageGroup(i) === 'client'], ['live', 'Live', i => stageGroup(i) === 'live']])}
      ${active ? `<a class="fclear" href="${withQ(path, q, { ty: null, v: null, p: null, f: null, s: null })}">${I('x')} Clear all</a>` : ''}
      <span style="flex:1"></span>
      <select class="input select-sm" data-act="qsel" data-k="sort">${[['priority', 'Sort: priority'], ['version', 'Sort: latest version'], ['title', 'Sort: title']].map(([v, l]) => `<option value="${v}" ${sort === v ? 'selected' : ''}>${l}</option>`).join('')}</select></div>
      ${active ? `<div class="activechips">${Object.entries(F).flatMap(([k, vals]) => vals.map(val => `<a class="achip" href="${toggle(k, val)}">${{ ty: 'Type', v: 'Version', p: 'Priority', f: 'Funnel', s: 'Stage' }[k]}: <b>${k === 'v' ? (val === '3' ? 'V3+' : 'V' + val) : k === 'ty' ? type(val).label : k === 's' ? { writing: 'Writing', checks: 'In checks', client: 'With client', live: 'Live' }[val] : val}</b>${I('x')}</a>`)).join('')}</div>` : ''}`;
    const pb = `<div class="pagebar listbar">${tabs([['all', `All ${counts.all}`, withQ(path, q, { tab: 'all' })], ['progress', `In progress ${counts.progress}`, withQ(path, q, { tab: 'progress' })], ['live', `Live ${counts.live}`, withQ(path, q, { tab: 'live' })], ['refresh', `Refresh due ${counts.refresh}`, withQ(path, q, { tab: 'refresh' })]], tab)}
      <input class="input search" placeholder="Search titles or keys" value="${esc(q.get('q') || '')}" data-act="qinput" data-k="q"><button class="btn fbtn" data-act="ftoggle">${I('sliders-horizontal')} Filters${active ? ` <span class="tabn">${active}</span>` : ''}</button>${clientMode() || all ? '' : `<a class="btn primary" href="${withQ(path, q, { drawer: 'register' })}">${I('plus')} Register</a>`}${filterRow}</div>`;
    const row = i => { const n = vOf(i); return `<div class="tr link item-row vrow" data-go="#/c/${c.slug}/i/${i.key}/overview">
      ${all ? `<span class="ticon">${I(type(i.type).icon)}</span>` : ''}
      <span class="c"><span class="mono muted">${i.key}</span><div class="t">${esc(i.title)}</div><div class="meta">${chip(i.funnel, i.funnel === 'BOFU' ? 'ok' : i.funnel === 'MOFU' ? 'info' : '')}${chip(i.priority, i.priority === 'P1' ? 'bad' : i.priority === 'P2' ? 'warn' : '')}${all ? `<span>${type(i.type).label}</span>` : ''}<span>${i.open ? `V${i.open} at ${i.stage}` : 'No open version'}</span></div></span>
      <span class="vchips">${Array.from({ length: n }, (_, k) => k + 1).filter(k => !clientMode() || k <= Math.max(i.live, 1)).map(k => `<a href="#/c/${c.slug}/i/${i.key}/v/${k}/${k === i.open ? 'brief' : 'final'}" class="vchip ${k === i.live ? 'live' : k === i.open ? 'open' : ''}" title="${k === i.live ? 'Live' : k === i.open ? 'Open: ' + i.stage : 'Superseded'}">V${k}</a>`).join('')}</span>
      <span class="w180 clock ${i.clockTone}" style="text-align:right">${i.clock}</span></div>`; };
    const out = { crumbs: `<b>${t.label}</b>`, pagebar: pb, body: `<div class="listmeta"><b>${items.length}</b> of ${base.length} ${all ? 'items' : t.label.toLowerCase()}<span class="vlegend"><span class="vchip live">V</span>Live<span class="vchip open">V</span>Open<span class="vchip">V</span>Superseded</span></div><div class="table">${items.map(row).join('') || `<div class="emptyx">${I('search-x')}<b>No items match these filters</b><a class="btn" href="${withQ(path, q, { ty: null, v: null, p: null, f: null, s: null, q: null, tab: null })}">Clear filters</a></div>`}</div>` };
    if (q.get('drawer') === 'register' && !all) out.drawer = registerDrawer(r, t);
    return out;
  }

  function registerDrawer(r, t) {
    const close = withQ(r.path, r.q, { drawer: null });
    return `<div class="drawer"><div class="dh"><h2>Register keyword</h2><a href="${close}">${I('x')}</a></div><div class="db">
      <div class="field"><label>Primary keyword</label><input class="input" value="call recording software"></div>
      <div class="field"><label>Target URL</label><input class="input" id="reg-url" value="https://northwind.example/blog/call-recording-software" data-act="slugfill"></div>
      <div class="field"><label>Slug</label><input class="input mono" id="reg-slug" value="call-recording-software"></div>
      <div class="row2"><div class="field"><label>Content type</label><select class="input">${M.types.map(x => `<option ${x.id === t.id ? 'selected' : ''}>${x.label}</option>`).join('')}</select></div>
      <div class="field"><label>Funnel</label><select class="input"><option>BOFU</option><option>MOFU</option><option>TOFU</option></select></div>
      <div class="field" style="min-width:100px"><label>Priority</label><select class="input"><option>P1</option><option selected>P2</option><option>P3</option></select></div></div>
      <div id="reg-check"></div>
      <div style="display:flex;gap:8px;justify-content:flex-end"><button class="btn" data-act="reg-check">Check</button><button class="btn primary" data-act="toast" data-msg="Registered as NWD-ART-0013. V1 opened at Research." data-go="${close}">Register</button></div>
    </div></div>`;
  }

  function reviewPage(r, c, which) {
    const _o = reviewPageOld(r, c, which); _o.body = window.POLISH.review(which, c, ctx()); return _o;
  }
  function reviewPageOld(r, c, which) {
    if (which === 'client-review') return { crumbs: '<b>Client review</b>', pagebar: pagebar(tabs([['w', 'Waiting on client', '#' + r.path], ['c', 'Changes requested', '#' + r.path], ['a', 'Approved', '#' + r.path]], 'w')), body: table(`<span class="w180">Version</span><span class="c">Title</span><span class="w140">Waited</span>`, [`<a class="tr link" href="#/c/${c.slug}/i/NWD-ART-0011/v/1/final"><span class="w180 mono">NWD-ART-0011-V1</span><span class="c">Revenue orchestration platforms, explained</span><span class="w140">3 days</span></a>`]) };
    return { crumbs: '<b>Team checks</b>', pagebar: pagebar(tabs([['me', 'Waiting on me', '#' + r.path], ['all', 'All waiting', '#' + r.path], ['done', 'Done', '#' + r.path]], 'me')), body: table(`<span class="w180">Version</span><span class="c">Check</span><span class="w60">Round</span><span class="w140">Who may hold it</span><span class="w140">Waiting since</span>`, M.teamChecks.filter(t => t.client === c.code).map(t => `<a class="tr link" href="#/c/${c.slug}/i/${t.key}/v/${t.v}/checks"><span class="w180 mono">${t.key}-V${t.v}</span><span class="c">${t.check}</span><span class="w60">${t.round}</span><span class="w140">${t.holder}</span><span class="w140 muted">${t.since}</span></a>`)) };
  }

  function authorsPage(r, c, sub) {
    const base = `#/c/${c.slug}/setup/authors`;
    const pb = pagebar(tabs([['authors', 'Authors', base + '/authors'], ['categories', 'Categories', base + '/categories'], ['subcategories', 'Subcategories', base + '/subcategories']], sub), `<button class="btn primary" data-act="m-open" data-m="${sub === 'authors' ? 'add-author' : 'add-category'}">${I('plus')} Add</button>`);
    let body;
    if (sub === 'categories') body = table('<span class="c">Category</span><span class="w120">Subcategories</span><span class="w32"></span>', M.categories.map(k => `<div class="tr"><span class="c">${k.name}</span><span class="w120">${k.subs.length}</span><span class="w32"><button class="kebab" data-act="rowmenu" data-items="Rename|Delete">${I('more-horizontal')}</button></span></div>`));
    else if (sub === 'subcategories') body = table('<span class="c">Subcategory</span><span class="w180">Category</span>', M.categories.flatMap(k => k.subs.map(s => `<div class="tr"><span class="c">${s}</span><span class="w180">${k.name}</span></div>`)));
    else body = table('<span class="c">Name</span><span class="w180">Role</span><span class="w100">Articles</span><span class="w32"></span>', M.authors.map(a => `<div class="tr"><span class="c" style="font-weight:600">${a.name}</span><span class="w180">${a.role}</span><span class="w100">${a.articles}</span><span class="w32"><button class="kebab" data-act="rowmenu" data-items="Edit|Delete">${I('more-horizontal')}</button></span></div>`));
    return { crumbs: '<b>Authors and categories</b>', pagebar: pb, body };
  }

  function peoplePage(r, c, sub) {
    const titles = { members: 'Members', docs: 'Docs', 'api-keys': 'API keys' };
    let body = '';
    if (sub === 'members') body = table('<span class="c">Email</span><span class="w100">Role</span><span class="w100">Status</span>', M.people.map(p => `<div class="tr"><span class="c">${p.email}</span><span class="w100">${p.role}</span><span class="w100">${p.status === 'Pending' ? chip('Pending', 'warn') : p.status}</span></div>`));
    else if (sub === 'docs') body = `<div class="card"><h3>Read API</h3><div>Pull your published content as JSON. Every request needs a key from API keys.</div><pre class="mono input ro" style="white-space:pre-wrap">GET https://api.maxint.example/v1/items?type=articles
Authorization: Bearer mx_live_...</pre></div>`;
    else body = window.SETUP.keysTable(ctx(), r);
    { const pp = window.POLISH.people(sub, c, ctx()); if (pp) body = pp; }
    return { crumbs: `<b>${titles[sub] || 'Members'}</b>`, body };
  }

  // ---------- map of screens ----------
  function mapPage() {
    const g = (title, links) => `<div class="card"><h3>${title}</h3><div style="display:flex;flex-direction:column;gap:6px">${links.map(([h, l]) => `<a href="#${h}" style="color:var(--info)">${l}</a>`).join('')}</div></div>`;
    const s = '/c/northwind';
    const body = `<div class="row2">
      ${g('All clients (team)', [['/inbox', 'Inbox'], ['/clients', 'Clients'], ['/work/team-checks', 'Team checks'], ['/work/client-review', 'Client review'], ['/work/open-versions', 'Open versions'], ['/work/refresh', 'Refresh clock'], ['/manage/content-types', 'Manage: Content types'], ['/manage/writer-keys', 'Manage: Writer keys'], ['/manage/reports', 'Manage: Reports'], ['/manage/audit', 'Manage: Audit log'], ['/manage/trash', 'Manage: Trash']])}
      ${g('One client', [[s + '/home', 'Overview'], [s + '/list/articles', 'Articles'], [s + '/list/articles?drawer=register', 'Register keyword drawer'], [s + '/list/service-pages', 'Service pages'], [s + '/list/linkedin', 'LinkedIn Pulse'], [s + '/list/medium', 'Medium'], [s + '/review/team-checks', 'Team checks'], [s + '/review/client-review', 'Client review'], [s + '/setup/authors/authors', 'Authors and categories']])}
      ${g('Connections', [[s + '/setup/connections/cms', 'CMS destination'], [s + '/setup/connections/cms?drawer=webflow', 'Webflow drawer'], [s + '/setup/connections/cms?drawer=wordpress', 'WordPress drawer'], [s + '/setup/connections/cms?drawer=sanity', 'Sanity drawer'], [s + '/setup/connections/types', 'Content types and fields'], [s + '/setup/connections/types?drawer=svc', 'Service pages type drawer'], [s + '/setup/connections/gsc', 'Search Console'], [s + '/setup/connections/social', 'LinkedIn and Medium'], [s + '/setup/connections/keys', 'Read API keys']])}
      ${g('Settings', ['general', 'people', 'brand', 'release', 'refresh', 'visibility', 'standing', 'comments', 'ids'].map(x => [s + '/setup/settings/' + x, window.SETUP.SETTINGS_LABELS[x]]))}
      ${g('One item (NWD-ART-0007)', [[s + '/i/NWD-ART-0007/overview', 'Overview'], [s + '/i/NWD-ART-0007/research', 'Research bank'], [s + '/i/NWD-ART-0007/questions', 'Questions'], [s + '/i/NWD-ART-0007/search', 'Search results'], [s + '/i/NWD-ART-0007/performance', 'Performance'], [s + '/i/NWD-ART-0007/feedback', 'Feedback and lessons'], [s + '/i/NWD-ART-0007/v/2/brief', 'V2 Brief'], [s + '/i/NWD-ART-0007/v/2/outline', 'V2 Outline'], [s + '/i/NWD-ART-0007/v/2/drafts', 'V2 Drafts and reviews'], [s + '/i/NWD-ART-0007/v/2/factcheck', 'V2 Fact check'], [s + '/i/NWD-ART-0007/v/2/final', 'V2 Final article (Push, Publish, Open preview)'], [s + '/i/NWD-ART-0007/v/2/assets', 'V2 Assets'], [s + '/i/NWD-ART-0007/v/2/checks', 'V2 Team checks'], [s + '/i/NWD-ART-0007/v/2/edit', 'V2 Edit']])}
      ${g('New in this round', [['/clients?m=add-client', 'Add client'], ['/manage/content-types?m=new-type', 'New content type'], ['/manage/writer-keys?m=new-writer-key', 'New writer key'], [s + '/setup/connections/types?m=add-ctype', 'Add a type for this client'], [s + '/setup/connections/cms?m=add-provider', 'Add a custom provider'], [s + '/setup/authors/authors?m=add-author', 'Add author'], [s + '/setup/authors/categories?m=add-category', 'Add category'], [s + '/list/articles?m=filters', 'List filters'], [s + '/setup/connections/fieldset', 'Sanity field set setup'], [s + '/setup/settings/release?m=record-off', 'Switch the record off'], [s + '/setup/settings/general?m=trash-client&what=Northwind%20Analytics', 'Move client to trash'], ['/manage/writer-keys?m=confirm&what=Revoke%20key', 'Confirm: Revoke key'], ['/work/refresh?m=set-priority&what=KSL-ART-0006', 'Set priority'], ['/work/refresh?m=next-version&what=NWD-ART-0009', 'Start next version'], ['/work/client-review?m=remind&what=Dr.%20Ines%20Ruiz', 'Remind client'], [s + '/i/NWD-ART-0007/v/2/final?m=comments', 'Comments'], [s + '/waiting', 'Waiting on you (switch to Client)']])}
      ${g('Edit fields by type', [[s + '/i/NWD-ART-0007/v/2/edit', 'Article'], [s + '/i/NWD-SVC-0003/v/1/edit', 'Service page'], [s + '/i/NWD-LIP-0004/v/1/edit', 'LinkedIn Pulse'], [s + '/i/NWD-MED-0002/v/1/edit', 'Medium']])}
      ${g('Old addresses (each one redirects)', ['/admin', '/admin/orgs', '/admin/reviews', '/admin/setup/northwind/general', '/admin/setup/northwind/people', '/admin/setup/northwind/connections', '/admin/setup/northwind/publishing', '/admin/setup/northwind/brand', '/admin/setup/northwind/taxonomies', '/admin/setup/northwind/comments', '/admin/orgs/northwind/settings', '/admin/orgs/northwind/blogs', '/northwind/blogs', '/team/items/NWD-ART-0009'].map(x => [x, x]))}
      </div>`;
    return { sidebar: S.role === 'client' ? clientSidebar('northwind', '') : allSidebar(''), crumbs: '<b>Screens</b>', body: `<div class="muted">Every screen in the redesign. Made-up clients and data. Use the switch at the bottom right for Team (admin) or Client, and for light or dark.</div>` + body };
  }

  // ---------- events ----------
  function bindAfterRender() {
    document.querySelectorAll('[data-act="qinput"]').forEach(el => {
      el.addEventListener('keydown', e => { if (e.key === 'Enter') { const r = parse(); go(withQ(r.path, r.q, { [el.dataset.k]: el.value }).slice(1)); } });
    });
    document.querySelectorAll('[data-act="qsel"]').forEach(el => el.addEventListener('change', () => { const r = parse(); go(withQ(r.path, r.q, { [el.dataset.k]: el.value }).slice(1)); }));
    const url = $('#reg-url');
    if (url) url.addEventListener('input', () => { const seg = url.value.replace(/\/+$/, '').split('/').pop(); $('#reg-slug').value = seg; });
  }

  document.addEventListener('click', e => {
    const t = e.target.closest('[data-act]');
    const menu = $('#switch-menu'), rm = $('#row-menu');
    if (menu && !e.target.closest('#switch-menu') && (!t || t.dataset.act !== 'switcher')) menu.remove();
    if (rm && !e.target.closest('#row-menu') && (!t || t.dataset.act !== 'rowmenu')) rm.remove();
    document.querySelectorAll('details.msel[open]').forEach(d => { if (!d.contains(e.target)) d.removeAttribute('open'); });
    if (!t) { const rowgo = e.target.closest('[data-go]'); if (rowgo && !e.target.closest('a,button')) { location.hash = rowgo.dataset.go; return; } if (e.target.closest('.nav a')) $('#shell')?.classList.remove('navopen'); return; }
    const a = t.dataset.act, r = parse();
    if (a === 'switcher') { if (!menu) $('.sidebar').insertAdjacentHTML('beforeend', switcherMenu()); if (window.lucide) lucide.createIcons(); }
    else if (a === 'nav') $('#shell').classList.toggle('navopen');
    else if (a === 'ftoggle') document.querySelector('.filterrow').classList.toggle('open');
    else if (a === 'msel-all' || a === 'msel-clear') { e.preventDefault(); t.closest('.mpanel').querySelectorAll('input').forEach(x => { x.checked = a === 'msel-all'; }); }
    else if (a === 'msel-apply') { e.preventDefault(); const d = t.closest('details'); const vals = [...d.querySelectorAll('input:checked')].map(x => x.value); go(withQ(r.path, r.q, { [d.dataset.k]: vals.join(',') || null }).slice(1)); }
    else if (a === 'role') { S.role = t.dataset.v; S.viewingAs = false; save('role', S.role); location.hash = S.role === 'client' ? '#/c/northwind/home' : '#/inbox'; route(); }
    else if (a === 'theme') { S.theme = S.theme === 'dark' ? 'light' : 'dark'; save('theme', S.theme); document.documentElement.dataset.theme = S.theme; route(); }
    else if (a === 'view-as') { S.viewingAs = true; go(`/c/${r.parts[1]}/home`); route(); }
    else if (a === 'exit-view') { S.viewingAs = false; route(); }
    else if (a === 'close-overlay') { const n = new URLSearchParams(r.q); n.delete('drawer'); n.delete('dialog'); go(r.path + (n.toString() ? '?' + n : '')); }
    else if (a === 'toast') { toast(t.dataset.msg); if (t.dataset.go) location.hash = t.dataset.go; }
    else if (a === 'rowmenu') {
      rm && rm.remove();
      const box = t.getBoundingClientRect();
      document.body.insertAdjacentHTML('beforeend', `<div class="menu" id="row-menu" style="position:fixed;top:${box.bottom + 4}px;left:${Math.min(box.right - 180, innerWidth - 196)}px;min-width:180px">${t.dataset.items.split('|').map(x => `<button class="${/Revoke|Delete|Remove/.test(x) ? 'danger' : ''}" data-act="m-open" data-m="${x === 'Edit' ? 'add-author' : x === 'Rename' && location.hash.includes('/authors') ? 'add-category' : 'confirm'}" data-what="${x === 'Edit' ? 'Priya Natarajan' : x === 'Rename' && location.hash.includes('/authors') ? 'Sales analytics' : x}">${x}</button>`).join('')}</div>`);
    }
    else if (a === 'reg-check') $('#reg-check').innerHTML = `<div class="card" style="padding:12px 14px;gap:6px"><b>Check passed</b><div class="muted">No other item targets this keyword or URL. Search volume 1,900 a month.</div></div>`;
    else if (window.EXTRA.onClick(a, t, r, ctx()) || window.SETUP.onClick(a, t, r, ctx()) || window.ITEM.onClick(a, t, r, ctx()) || window.PUSH.onClick(a, t, r, ctx())) route();
  });

  let toastTimer;
  function toast(msg) {
    document.querySelectorAll('.toast').forEach(x => x.remove());
    const [t1, ...rest] = String(msg).split('. '); document.body.insertAdjacentHTML('beforeend', `<div class="toast"><span class="tico">${/fail|cannot|only|not shared/i.test(msg) ? '!' : '✓'}</span><span><b>${esc(t1.replace(/\.$/, ''))}</b>${rest.length ? `<small>${esc(rest.join('. '))}</small>` : ''}</span></div>`);
    clearTimeout(toastTimer); toastTimer = setTimeout(() => document.querySelectorAll('.toast').forEach(x => x.remove()), 2600);
  }

  window.addEventListener('hashchange', route);
  window.addEventListener('DOMContentLoaded', route);
})();
