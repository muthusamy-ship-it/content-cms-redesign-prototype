// Client setup: Connections and Settings sub-tabs. Connection fields are word for word from today's app.
(function () {
  const LABELS = { general: 'General', people: 'People', brand: 'Brand', release: 'Release gate', refresh: 'Refresh policy', visibility: 'Client visibility', standing: 'Standing checks', comments: 'Comments and email', ids: 'IDs' };
  const CONN = { cms: 'CMS destination', types: 'Content types and fields', gsc: 'Search Console', social: 'LinkedIn and Medium', keys: 'Read API keys' };
  const field = (label, value, o = {}) => `<div class="field" ${o.w ? `style="flex:0 0 ${o.w}px;min-width:0"` : ''}><label>${label}</label>${o.area ? `<textarea class="input ${o.mono ? 'mono' : ''}">${value}</textarea>` : `<input class="input ${o.ro ? 'ro' : ''} ${o.mono ? 'mono' : ''}" ${o.ph ? `placeholder="${o.ph}"` : ''} value="${value}" ${o.ro ? 'readonly' : ''}>`}</div>`;

  function connections(r, c, sub, X) {
    const { I, tabs, pagebar, S, M, chip, withQ } = X;
    const base = `#/c/${c.slug}/setup/connections`;
    const right = sub === 'keys' ? `<a class="btn primary" href="${withQ(r.path, r.q, { dialog: 'newkey' })}">${I('plus')} New API key</a>` : '';
    const pb = pagebar(tabs(Object.entries(CONN).map(([k, l]) => [k, l, `${base}/${k}`]), sub), right);
    const out = { crumbs: '<b>Connections</b>', pagebar: pb };
    if (sub === 'types') {
      out.body = `<div class="row2"><div class="table" style="flex:0 0 340px">
        <div class="tr th"><span class="c">Content type</span><span class="w80">Goes to</span><span class="w60">Items</span></div>
        ${[['Blog', 'Webflow', 124, 'blog'], ['Service pages', 'Sanity', 3, 'svc'], ['LinkedIn Pulse', 'By hand', 9, ''], ['Medium', 'Package', 2, '']].map(([n, d, k, id]) => `<a class="tr link" href="${id ? withQ(r.path, r.q, { drawer: id === 'svc' ? 'svc' : null, type: id }) : '#' + r.path}" style="${(r.q.get('type') || 'blog') === id ? 'background:var(--hover);font-weight:600' : ''}"><span class="c">${n}</span><span class="w80 ${d.startsWith('By') || d === 'Package' ? 'muted' : ''}">${d}</span><span class="w60">${k}</span></a>`).join('')}
        <div class="tr"><a style="color:var(--info)" data-act="toast" data-msg="Add a type for this client: drawer">Add a type for this client</a></div></div>
        <div class="card" style="flex:1;min-width:320px"><div class="head"><h3>Blog · fields sent to Webflow</h3><span class="muted">Collection: Blog posts · 11 of 12 mapped</span></div>
        <div class="table"><div class="tr th"><span class="c">Maxint field</span><span class="c">Webflow field</span><span class="w80">Required</span></div>
        ${[['Title', 'name', 'Yes'], ['Body', 'post-body', 'Yes'], ['Meta description', 'meta-description', 'No'], ['Main image', 'main-image', 'No']].map(([a, b, q]) => `<div class="tr"><span class="c">${a}</span><span class="c mono">${b}</span><span class="w80 muted">${q}</span></div>`).join('')}
        <div class="tr"><span class="c">Author</span><span class="c"><select class="input" style="width:auto;padding:4px 8px;border-color:var(--bad);color:var(--bad)"><option>Choose a field</option><option>author</option><option>written-by</option></select></span><span class="w80 muted">Yes</span></div></div>
        <div style="display:flex;gap:8px;justify-content:flex-end"><button class="btn" data-act="toast" data-msg="Webflow fields reloaded">Reload Webflow fields</button><button class="btn primary" data-act="toast" data-msg="Map saved">Save map</button></div></div></div>`;
      if (r.q.get('drawer') === 'svc') out.drawer = drawer('Service pages: Sanity', '', `
        <label style="display:flex;gap:10px;align-items:center"><button class="switch on" data-act="flip"></button><b>Client approval before push</b></label>
        <div class="field"><label>Sanity document type</label><div style="display:flex;gap:8px"><input class="input mono" value="servicePage"><button class="btn" data-act="toast" data-msg="Found: servicePage, landingPage, blog">List document types</button></div></div>
        <div class="row2">${field('Title field', 'title', { mono: true })}${field('Slug field', 'slug', { mono: true })}</div>
        <div class="head" style="display:flex;align-items:center;padding-top:14px;border-top:1px solid var(--line)"><b style="flex:1">Field set</b>${chip('Saved', 'ok')}</div>
        <div class="table">${[['Sources', 'Studio schema file · Example page JSON'], ['Analysis', '14 fields · 0 to fix'], ['Preview', 'Design frame'], ['Review and save', 'Saved 28/11/2026']].map(([a, b]) => `<div class="tr"><span class="c">${a}</span><span class="muted">${b}</span></div>`).join('')}</div>
        <div style="display:flex;gap:8px;justify-content:flex-end"><button class="btn" data-act="toast" data-msg="Field set setup opens full width">Open field set setup</button><button class="btn primary" data-act="toast" data-msg="Saved">Save</button></div>`, X, r);
      return out;
    }
    if (sub === 'gsc') { out.body = `<div class="card" style="max-width:716px"><div class="head"><h3>Google Search Console</h3>${chip('Coming soon')}</div><div class="soon">${field('Property', 'sc-domain:northwind.example', { ro: true, mono: true })}</div><div class="muted">Feeds each item's Performance page and Indexing on Final article.</div></div>`; return out; }
    if (sub === 'social') { out.body = `<div class="card" style="max-width:716px"><h3>How each one is published</h3>${[['LinkedIn Pulse', "Posted by hand from the item's Preview"], ['Medium', 'Package download with canonical URL, as today']].map(([a, b]) => `<div class="tr" style="border:1px solid var(--line);border-radius:10px"><span class="c"><b>${a}</b><div class="muted" style="font-size:12px">${b}</div></span>${chip('Direct posting: Coming soon')}</div>`).join('')}</div>`; return out; }
    if (sub === 'keys') {
      out.body = keysTable(X, r);
      if (r.q.get('dialog') === 'newkey') out.dialog = `<h2>New API key</h2>${field('Name', '', { ph: 'Production' })}<div class="field"><label>Expires</label><select class="input"><option>30 days</option><option>90 days</option><option selected>1 year</option><option>Never</option></select></div><div style="display:flex;gap:8px;justify-content:flex-end"><a class="btn" href="${withQ(r.path, r.q, { dialog: null })}">Cancel</a><a class="btn primary" href="${withQ(r.path, r.q, { dialog: 'copykey' })}">Create key</a></div>`;
      if (r.q.get('dialog') === 'copykey') out.dialog = `<h2>Production</h2><b style="color:var(--warn)">Copy it now. It is not shown again.</b><div style="display:flex;gap:8px;align-items:center" class="input ro"><span class="mono" style="flex:1">mx_live_7Qe2…b91F</span><button class="kebab" data-act="toast" data-msg="Key copied">${I('copy')}</button></div><div style="display:flex;justify-content:flex-end"><a class="btn primary" href="${withQ(r.path, r.q, { dialog: null })}">I've saved it</a></div>`;
      return out;
    }
    // CMS destination
    const dests = ['Webflow', 'WordPress', 'Sanity', 'Astro', 'Code-First CMS'];
    out.body = `<div class="row2"><div class="card" style="flex:0 0 420px;max-width:100%"><h3>Default destination</h3><div class="radio-list">
      ${dests.map(d => `<label><input type="radio" name="dest" ${S.defaultDest === d ? 'checked' : ''} data-act="dest" data-v="${d}"> ${d}</label>`).join('')}<label style="color:var(--info)" data-act="toast" data-msg="Add a custom provider: drawer">Add a custom provider</label></div>
      <div style="display:flex;justify-content:flex-end"><button class="btn primary" data-act="toast" data-msg="Default destination saved: ${S.defaultDest}">Save default destination</button></div></div>
      <div class="card" style="flex:1;min-width:300px"><h3>Connections</h3>
      ${[['Webflow', 'webflow', 'Token stored · site 64f1… · collection 650a…'], ['WordPress', 'wordpress', 'Application Password or Maxint Connector'], ['Sanity', 'sanity', 'Project, dataset and write token']].map(([n, id, d]) => `<div class="tr" style="border:1px solid var(--line);border-radius:10px"><span class="c"><b>${n}</b><div class="muted ${id === 'webflow' ? 'mono' : ''}" style="font-size:12px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${d}</div></span>${S.conn[n] === 'Connected' ? chip('Connected', 'ok') : chip('Not set')}<a class="btn" href="${withQ(r.path, r.q, { drawer: id })}">${S.conn[n] === 'Connected' ? 'Edit' : 'Set up'}</a></div>`).join('')}
      </div></div>`;
    const d = r.q.get('drawer');
    if (d === 'webflow') out.drawer = drawer('Webflow', chip(S.conn.Webflow, S.conn.Webflow === 'Connected' ? 'ok' : ''), `
      <div class="field"><label>Webflow API token</label><input class="input" placeholder="Leave blank to keep the stored token"><small style="color:var(--ok)">Token stored</small></div>
      ${field('Site ID', '64f1c2a9e8b7d1001a2b3c4d', { mono: true })}${field('Collection ID', '650a9f0e1d2c3b4a5e6f7a8b', { mono: true })}
      <div style="display:flex;gap:8px;align-items:center"><button class="btn primary" data-act="conn-save" data-v="Webflow">Save connection</button><span class="muted">Saved 12:40 UTC</span></div>
      <div style="border-top:1px solid var(--line);padding-top:14px;display:flex;align-items:center"><b style="flex:1">Field map</b><button class="btn" data-act="toast" data-msg="Loaded 12 Webflow fields">Load Webflow fields &amp; map</button></div>
      <div class="muted">11 of 12 fields mapped · edit in <a style="color:var(--info)" href="#/c/${c.slug}/setup/connections/types">Content types and fields</a></div>`, X, r);
    if (d === 'wordpress') out.drawer = drawer('WordPress', chip(S.conn.WordPress, S.conn.WordPress === 'Connected' ? 'ok' : ''), `
      <div class="field"><label>WordPress transport</label><div class="seg"><button class="on">Application Password</button><button>Maxint Connector (plugin)</button></div></div>
      ${field('Site URL', '', { ph: 'https://client-site.com' })}${field('Username', '', { ph: 'maxint_integration' })}${field('Application Password', '', { ph: 'Paste token' })}${field('Post type (rest_base)', 'posts', { mono: true })}
      <div style="display:flex;gap:8px"><button class="btn primary" data-act="conn-save" data-v="WordPress">Save connection</button><button class="btn" ${S.conn.WordPress === 'Connected' ? '' : 'disabled'} data-act="toast" data-msg="Connection checks passed: reach site, auth, post type">Test connection</button></div>
      <div class="card" style="padding:12px 14px;gap:4px;background:var(--hover)"><b>Connection checks</b><span class="muted">${S.conn.WordPress === 'Connected' ? 'Ready to test.' : 'Save the connection before testing.'}</span></div>
      <div style="border-top:1px solid var(--line);padding-top:14px;display:flex;flex-direction:column;gap:8px"><b>Maxint Connector</b><div>${chip('Not paired')}</div><div><button class="btn" data-act="toast" data-msg="One-time pairing token created">Generate pairing token</button></div></div>`, X, r);
    if (d === 'sanity') out.drawer = drawer('Sanity', chip(S.conn.Sanity, S.conn.Sanity === 'Connected' ? 'ok' : ''), `
      ${field('Project ID', '', { ph: 'abcdefgh', mono: true })}${field('Dataset', '', { ph: 'production', mono: true })}${field('API version', '', { ph: 'YYYY-MM-DD', mono: true })}${field('Sanity write token', '', { ph: 'Paste token' })}
      <div class="field"><label>Target document type</label><div style="display:flex;gap:8px"><input class="input mono" placeholder="blog"><button class="btn" data-act="toast" data-msg="Found: blog, servicePage">List document types</button></div></div>
      <div><button class="btn primary" data-act="conn-save" data-v="Sanity">Verify and save connection</button></div>`, X, r);
    return out;
  }

  function drawer(title, badge, inner, X, r) {
    return `<div class="drawer"><div class="dh"><h2>${title}</h2>${badge}<a href="${X.withQ(r.path, r.q, { drawer: null })}">${X.I('x')}</a></div><div class="db">${inner}</div></div>`;
  }

  function keysTable(X, r) {
    const { S, chip, I } = X;
    return `<div class="table"><div class="tr th"><span class="c">Name</span><span class="w120">Created</span><span class="w120">Last used</span><span class="w120">Expires</span><span class="w120">Status</span><span class="w32"></span></div>
      ${S.keys.map(k => `<div class="tr" ${k.status === 'Revoked' ? 'style="color:var(--muted)"' : ''}><span class="c" style="font-weight:600">${k.name}</span><span class="w120 muted">${k.created}</span><span class="w120 muted">${k.lastUsed}</span><span class="w120 muted">${k.expires}</span><span class="w120">${k.status === 'Expires soon' ? chip(k.status, 'warn') : k.status === 'Revoked' ? chip(k.status, 'line') : chip(k.status)}</span><span class="w32">${k.status === 'Revoked' ? '' : `<button class="kebab" data-act="rowmenu" data-items="Revoke key">${I('more-horizontal')}</button>`}</span></div>`).join('')}</div>`;
  }

  function settings(r, c, sub, X) {
    const { I, tabs, pagebar, S, M, chip, withQ } = X;
    const base = `#/c/${c.slug}/setup/settings`;
    const noSave = ['people', 'standing', 'comments', 'ids'].includes(sub);
    const pb = pagebar(tabs(Object.entries(LABELS).map(([k, l]) => [k, l, `${base}/${k}`]), sub), noSave ? '' : `<button class="btn primary" data-act="toast" data-msg="${LABELS[sub]} saved">Save</button>`);
    const card = (inner, w) => `<div class="card" style="max-width:${w || 760}px">${inner}</div>`;
    const sw = (on, label) => `<label style="display:flex;gap:10px;align-items:center"><button class="switch ${on ? 'on' : ''}" data-act="flip"></button>${label}</label>`;
    let body;
    switch (sub) {
      case 'people': body = `<div class="row2"><div class="card" style="flex:1;min-width:320px"><h3>Team and invites</h3><div class="row2" style="align-items:flex-end">${field('Email', '', { ph: 'admin@clientcompany.com' })}<div class="field" style="flex:0 0 130px;min-width:0"><label>Role</label><select class="input"><option>Admin</option><option>Member</option></select></div><button class="btn primary" data-act="toast" data-msg="Invitation sent">${I('send')} Send invite</button></div>
        <div class="table"><div class="tr th"><span class="c">Email</span><span class="w80">Role</span><span class="w80">Status</span><span class="w32"></span></div>${M.people.map(p => `<div class="tr"><span class="c">${p.email}</span><span class="w80">${p.role}</span><span class="w80">${p.status === 'Pending' ? chip('Pending', 'warn') : '<span class="muted">Member</span>'}</span><span class="w32">${p.status === 'Pending' ? `<button class="kebab" data-act="rowmenu" data-items="Revoke invitation">${I('more-horizontal')}</button>` : ''}</span></div>`).join('')}</div></div>
        <div class="card" style="flex:0 0 380px;max-width:100%"><h3>Sign-up domains</h3><div style="display:flex;gap:8px"><input class="input" placeholder="clientcompany.com"><button class="btn" data-act="toast" data-msg="Domain added">Add domain</button></div><div class="table"><div class="tr"><span class="c mono">northwind.example</span><button class="kebab" data-act="rowmenu" data-items="Remove domain">${I('more-horizontal')}</button></div></div></div></div>`; break;
      case 'brand': body = `<div class="row2"><div class="card" style="flex:0 0 420px;max-width:100%"><h3>Colours and website</h3><div class="field"><label>Brand accent colour</label><div class="input" style="display:flex;gap:10px;align-items:center"><span style="width:18px;height:18px;border-radius:5px;background:${c.accent}"></span><span class="mono">${c.accent}</span></div></div>${field('Website URL', c.site)}${field('Napkin style ID', '', { ph: 'CDQPRVJD2RSCC', mono: true })}</div>
        <div class="card" style="flex:1;min-width:320px"><div class="head"><h3>Blog CTA</h3>${sw(true, 'Active')}</div>${field('CTA HTML', '&lt;h3&gt;See Northwind in action&lt;/h3&gt;\n&lt;a href="/demo"&gt;Book a demo&lt;/a&gt;', { area: true, mono: true })}<div class="field"><label>Preview</label><div class="card" style="background:var(--canvas);padding:16px;gap:10px"><b style="font-family:var(--head);font-size:15px">See Northwind in action</b><div><span class="btn" style="background:${c.accent};color:#fff;border-color:${c.accent}">Book a demo</span></div></div></div></div></div>`; break;
      case 'release': body = card(`<div class="head"><h3>Release gate</h3>${chip('Record on', 'ok')}<button class="btn" data-act="toast" data-msg="Switch the record off? Shows what changes first">Switch off</button></div><div class="row2">${field('Final checker email', 'final-check@maximuslabs.example')}${field('Review pass mark', '80', { w: 200 })}</div>${sw(true, 'White label')}${field('Extra terms to keep out, one per line', 'Maximus Labs\nMaxInt\nClaude', { area: true })}`); break;
      case 'refresh': body = card(`<div class="head"><h3>Refresh clock</h3>${sw(true, 'On')}</div><div class="table"><div class="tr th"><span class="w180">Priority or type</span><span class="w140">Cadence in days</span><span class="c">Opens days early</span></div>
        ${[['P1', 30, 7], ['P2', 90, 14], ['P3', 180, 14]].map(([p, a, b]) => `<div class="tr"><span class="w180">${p}</span><span class="w140"><input class="input" style="width:90px;padding:5px 10px" value="${a}"></span><span class="c"><input class="input" style="width:90px;padding:5px 10px" value="${b}"></span></div>`).join('')}
        <div class="tr"><span class="w180">LinkedIn Pulse rule</span><span class="c"><select class="input" style="width:auto;padding:5px 10px"><option>No refresh schedule</option><option>By priority</option></select></span></div></div>`); break;
      case 'visibility': body = `<div class="table" style="max-width:760px"><div class="tr th"><span class="c">File type</span><span class="w100">Default</span><span class="w180">For new files</span></div>
        ${M.fileTypes.map(([n, d, locked]) => `<div class="tr" style="padding:7px 16px"><span class="c">${n}</span><span class="w100 muted">${d}</span><span class="w180">${locked ? `<span class="muted" style="display:flex;gap:6px;align-items:center">${I('lock')} Always team only</span>` : `<span class="seg"><button class="${S.vis[n] === 'Client' ? 'on' : ''}" data-act="vis" data-n="${n}" data-v="Client">Client</button><button class="${S.vis[n] === 'Team only' ? 'on' : ''}" data-act="vis" data-n="${n}" data-v="Team only">Team only</button></span>`}</span></div>`).join('')}</div>`; break;
      case 'standing': body = `<div class="table" style="max-width:900px"><div class="tr th"><span class="c">Check</span><span class="w140">From</span><span class="w100">Added</span><span class="w80">Status</span><span class="w32"></span></div>${M.standing.map(s => `<div class="tr" ${s.status === 'Retired' ? 'style="color:var(--muted)"' : ''}><span class="c">${s.text}</span><span class="w140 mono muted">${s.from}</span><span class="w100 muted">${s.added}</span><span class="w80">${s.status}</span><span class="w32">${s.status === 'Active' ? `<button class="kebab" data-act="rowmenu" data-items="Retire">${I('more-horizontal')}</button>` : ''}</span></div>`).join('')}</div>`; break;
      case 'comments': body = `<div style="display:flex;flex-direction:column;gap:14px;max-width:760px"><div class="card"><div class="head"><h3>Daily email</h3>${chip('Sending is off')}${sw(true, 'On')}</div></div><div class="card"><h3>Comments</h3><div class="field" style="max-width:320px"><label>Claude on new threads</label><select class="input"><option>Suggest changes</option><option>Off</option></select></div></div></div>`; break;
      case 'ids': body = card(`<div class="head"><h3 style="flex:0">Key format</h3><span class="mono">${c.code}-&lt;TYPE&gt;-&lt;NNNN&gt;</span></div><div class="table"><div class="tr th"><span class="w100">Type code</span><span class="c">Content type</span><span class="w140">Next key</span></div>${M.types.map((t, i) => `<div class="tr"><span class="w100 mono">${t.code}</span><span class="c">${t.label}</span><span class="w140 mono">${c.code}-${t.code}-${String([13, 4, 10, 3][i]).padStart(4, '0')}</span></div>`).join('')}</div>`); break;
      default: body = `<div class="card" style="padding:12px 16px;flex-direction:row;flex-wrap:wrap;gap:14px"><b>Setup 3 of 5 done</b><span style="color:var(--ok)">Client created</span><span style="color:var(--ok)">Code set</span><span style="color:var(--ok)">Brand set</span><a style="color:var(--warn)" href="${base}/people">Admin not invited</a><a style="color:var(--warn)" href="#/c/${c.slug}/setup/authors/categories">Categories missing</a></div>` +
        card(`<div class="row2">${field('Display name', c.name)}${field('Slug', c.slug + ' · locked', { ro: true, mono: true })}</div><div class="row2">${field('Client code', c.code + ' · set 01/12/2026', { ro: true, mono: true })}${field('Next key', c.code + '-ART-0013', { ro: true, mono: true })}</div><div class="row2">${field('Clerk organization ID', 'org_2pQ7…Lx4M', { ro: true, mono: true })}${field('Created', '14/10/2026', { ro: true })}</div>
        <div style="display:flex;align-items:center;gap:10px;border-top:1px solid var(--line);padding-top:14px"><span style="flex:1"><b style="color:var(--bad)">Move client to trash</b></span><button class="btn danger" data-act="toast" data-msg="Confirm dialog: restorable from Trash for 30 days">Move to trash</button></div>`);
    }
    return { crumbs: '<b>Settings</b>', pagebar: pb, body };
  }

  function onClick(a, t, r, X) {
    const { S } = X;
    if (a === 'dest') { S.defaultDest = t.dataset.v; return false; }
    if (a === 'conn-save') { S.conn[t.dataset.v] = 'Connected'; X.toast(`${t.dataset.v} connection saved`); return true; }
    if (a === 'vis') { S.vis[t.dataset.n] = t.dataset.v; return true; }
    if (a === 'flip') { t.classList.toggle('on'); return false; }
    return false;
  }

  window.SETUP = { connections, settings, keysTable, onClick, SETTINGS_LABELS: LABELS };
})();
