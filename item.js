// One item: phase 6's item sidebar (Across all versions, This version), Edit by type, Push, Publish, Open preview.
(function () {
  const ACROSS = [['overview', 'Overview', 'layout-dashboard'], ['research', 'Research bank', 'library'], ['questions', 'Questions', 'circle-help'], ['search', 'Search results', 'search'], ['performance', 'Performance', 'line-chart'], ['feedback', 'Feedback and lessons', 'lightbulb']];
  const THIS = [['brief', 'Brief', 'target', 1], ['outline', 'Outline', 'list-tree', 2], ['drafts', 'Drafts and reviews', 'file-pen-line', 4], ['factcheck', 'Fact check', 'shield-check', 6], ['final', 'Final article', 'file-check-2', 8], ['assets', 'Assets', 'image', 3], ['checks', 'Team checks', 'list-checks', 0]];
  const CLIENT_ACROSS = ['overview', 'questions', 'performance'];
  const CLIENT_THIS = ['brief', 'outline', 'final', 'assets'];

  function versionsOf(it) { return Math.max(it.live, it.open, 1); }

  function sidebar(c, it, v, page, X) {
    const { I, clientMode } = X;
    const cm = clientMode();
    const base = `#/c/${c.slug}/i/${it.key}`;
    const n = versionsOf(it);
    const across = ACROSS.filter(a => !cm || CLIENT_ACROSS.includes(a[0]));
    const mine = THIS.filter(a => !cm || CLIENT_THIS.includes(a[0]));
    const isOpenV = v === it.open;
    const dot = st => { if (!isOpenV) return 'done'; if (it.stageNo >= st + 1) return 'done'; if (it.stageNo === st || (st === 0 && it.stageNo >= 6)) return 'now'; return 'none'; };
    const list = M => M.map(([id, l, ic, st]) => `<a href="${base}/v/${v}/${id}" class="${page === id ? 'on' : ''}">${I(ic)}<span>${l}</span><span class="dot ${dot(st)}"></span></a>`).join('');
    return `<a class="backlink" href="#/c/${c.slug}/list/${it.type}">${I('arrow-left')} ${X.type(it.type).label}</a>
      <div class="itemnav"><div class="key"><b>${it.key}</b><small>${X.esc(it.title)}</small></div></div>
      <nav class="nav"><div class="group">Across all versions</div>${across.map(([id, l, ic]) => `<a href="${base}/${id}" class="${page === id ? 'on' : ''}">${I(ic)}<span>${l}</span></a>`).join('')}
      <div class="group">This version</div>
      <div class="verpick">${Array.from({ length: n }, (_, i) => i + 1).filter(k => !cm || k <= Math.max(it.live, it.released ? it.open : 0)).map(k => `<a href="${base}/v/${k}/${page && THIS.some(t => t[0] === page) ? page : 'brief'}" class="${k === v ? 'on' : ''}" title="${k === it.live ? 'Live' : k === it.open ? 'Open' : 'Superseded'}">V${k}${k === it.live ? ' live' : ''}</a>`).join('')}</div>
      ${list(mine)}</nav>${accountMini(X)}`;
  }
  function accountMini(X) { return `<div class="account"><div class="avatar">${X.clientMode() ? 'MC' : 'AR'}</div><div><div>${X.clientMode() ? 'Maya Chen' : 'Asha Rao'}</div><small>${X.clientMode() ? 'Client admin' : 'Super-admin'}</small></div></div>`; }

  function view(r, X) {
    const { I, esc, client, item, tabs, pagebar, chip, withQ, S, clientMode } = X;
    const [, slug, , key, a, b, c2] = r.parts;
    const c = client(slug);
    const it = item(key) || X.M.items[0];
    const isV = a === 'v';
    const v = isV ? Number(b) : (it.open || it.live || 1);
    const page = isV ? (c2 || 'brief') : (a || 'overview');
    const base = `#/c/${c.slug}/i/${it.key}`;
    const vlabel = `${it.key}-V${v}`;
    const state = S.published[vlabel] ? 'Live' : v === it.live ? 'Live' : v === it.open ? it.stage : 'Superseded';
    const crumbs = `<a href="#/c/${c.slug}/list/${it.type}">${X.type(it.type).label}</a><span class="sep">/</span><span class="mono">${it.key}</span>${isV ? `<span class="sep">/</span><b>V${v}</b> ${chip(state, state === 'Live' ? 'ok' : state === 'Superseded' ? '' : 'info')}` : `<span class="sep">/</span><b>${ACROSS.find(x => x[0] === page)[1]}</b>`}`;
    const fin = `${base}/v/${v}/final`;
    const pushLabel = { articles: 'Push to Webflow', 'service-pages': 'Push to Sanity', linkedin: 'Post to LinkedIn', medium: 'Medium package' }[it.type];
    const pushIcon = { articles: 'upload', 'service-pages': 'upload', linkedin: 'send', medium: 'package' }[it.type];
    const isLive = S.published[vlabel] || v === it.live;
    const pushHref = ['articles', 'service-pages'].includes(it.type) ? `${base}/v/${v}/push` : `${fin}?drawer=push`;
    const pushBtn = isLive ? `<a class="btn" href="${pushHref}">${I(pushIcon)}<span class="lbl">${pushLabel}</span></a>` : `<span class="btn locked" title="Publish this version first. Push unlocks once it is published.">${I('lock')}<span class="lbl">${pushLabel}</span></span>`;
    const teamActions = clientMode() ? '' : `<button class="btn" data-act="view-as">${I('eye')}<span class="lbl">View as client</span></button>${pushBtn}${isLive ? chip('Published', 'ok') : `<a class="btn primary" href="${fin}?dialog=publish">${I('rocket')}<span class="lbl">Publish</span></a>`}`;
    const top = `<button class="btn" data-act="preview" data-key="${it.key}" data-v="${v}" data-slug="${c.slug}">${I('external-link')}<span class="lbl">Open preview</span></button>${teamActions}`;
    const out = { sidebar: sidebar(c, it, v, page, X), crumbs, top };
    const P = (t, cur, right) => pagebar(tabs(t.map(([id, l]) => [id, l, withQ(r.path, r.q, { t: id })]), cur), right);
    const sub = r.q.get('t');

    switch (page) {
      case 'overview': {
        const s = sub || 'summary';
        out.pagebar = P([['summary', 'Summary'], ['history', 'Version history'], ['activity', 'Activity'], ['compare', 'Compare versions']], s);
        if (s === 'history') out.body = X.table('<span class="w140">Version</span><span class="c">State</span><span class="w140">Opened</span><span class="w140">Published</span>', Array.from({ length: versionsOf(it) }, (_, i) => i + 1).reverse().map(k => `<a class="tr link" href="${base}/v/${k}/brief"><span class="w140 mono">${it.key}-V${k}</span><span class="c">${k === it.live ? chip('Live', 'ok') : k === it.open ? chip(it.stage, 'info') : chip('Superseded')}</span><span class="w140 muted">${['04/08/2026', '02/10/2026', '20/11/2026'][k - 1] || '-'}</span><span class="w140 muted">${k <= it.live ? ['21/08/2026', '18/10/2026'][k - 1] : 'Not yet'}</span></a>`));
        else if (s === 'activity') out.body = `<div class="card"><h3>V${v} stages</h3><div class="stages">${X.M.stages.map((st, i) => `<span class="${i + 1 < it.stageNo ? 'done' : i + 1 === it.stageNo ? 'now' : ''}">${st}</span>`).join('')}</div></div>` + X.table('<span class="w140">When (UTC)</span><span class="c">What happened</span><span class="w140">Who</span>', [['30/11/2026 09:10', 'Draft 2 passed review with 86', 'Editors'], ['29/11/2026 15:22', 'Fact check: 2 claims fixed', 'Asha Rao'], ['27/11/2026 11:00', 'Outline approved', 'Asha Rao']].map(([w, t, p]) => `<div class="tr"><span class="w140 muted">${w}</span><span class="c">${t}</span><span class="w140">${p}</span></div>`));
        else if (s === 'compare') out.body = `<div class="pagebar" style="border:0;background:none;padding:0;min-height:0;position:static"><select class="input" style="width:auto">${[1, 2].map(k => `<option>${it.key}-V${k}</option>`).join('')}</select><span class="muted">compared with</span><select class="input" style="width:auto"><option>${it.key}-V${versionsOf(it)}</option></select></div><div class="row2"><div class="card" style="flex:1;min-width:280px"><h3>V1</h3><div class="article" style="font-size:14px;line-height:22px">Gong is a call recorder <del style="color:var(--bad)">used by most sales teams</del>.</div><div class="muted">Review score 78 · Position 9 · 4 citations</div></div><div class="card" style="flex:1;min-width:280px"><h3>V${versionsOf(it)}</h3><div class="article" style="font-size:14px;line-height:22px">Gong is a call recorder <ins style="color:var(--ok)">that 4,000 revenue teams use</ins>.</div><div class="muted">Review score 86 · Position 4 · 7 citations</div></div></div>`;
        else out.body = `<div class="kpis"><div class="kpi"><b>${it.live ? 'V' + it.live : 'None'}</b><small>Live version</small></div><div class="kpi"><b>${it.open ? 'V' + it.open : 'None'}</b><small>Open version</small></div><div class="kpi"><b>${it.priority}</b><small>Priority · ${it.funnel}</small></div><div class="kpi"><b style="font-size:18px;line-height:36px" class="clock ${it.clockTone}">${it.clock}</b><small>Refresh clock</small></div></div>
          <div class="card"><h3>At a glance</h3><div class="row2"><div class="field"><label>Primary keyword</label><span>${it.keyword}</span></div><div class="field"><label>Target URL</label><span class="mono">${it.url}</span></div><div class="field"><label>Content type</label><span>${X.type(it.type).label}</span></div></div>
          ${it.open ? `<div class="stages">${X.M.stages.map((st, i) => `<span class="${i + 1 < it.stageNo ? 'done' : i + 1 === it.stageNo ? 'now' : ''}">${st}</span>`).join('')}</div>` : ''}</div>`;
        break;
      }
      case 'research': out.pagebar = P([['answers', 'Answers'], ['sources', 'Sources']], sub || 'answers'); out.body = X.table('<span class="c">Question</span><span class="w100">Sources</span><span class="w100">From</span>', [['Which call recorders integrate with Salesforce?', 6, 'V1'], ['What does Gong cost for 50 seats?', 3, 'V2'], ['How accurate is automatic transcription?', 4, 'V2']].map(([q, s, f]) => `<div class="tr"><span class="c">${q}</span><span class="w100">${s}</span><span class="w100 mono">${f}</span></div>`)); break;
      case 'questions': out.pagebar = P([['all', 'All'], ['answered', 'Answered'], ['open', 'Not answered']], sub || 'all', clientMode() ? '' : `<button class="btn soon">${I('plus')} Add question (Coming soon)</button>`); out.body = X.table('<span class="c">Question</span><span class="w140">Answered in</span>', [['Is Gong worth it for small teams?', 'Section 3'], ['What are free Gong alternatives?', 'Section 5'], ['Does Chorus still exist?', 'Not answered']].map(([q, s]) => `<div class="tr"><span class="c">${q}</span><span class="w140 ${s === 'Not answered' ? 'muted' : ''}">${s}</span></div>`)); break;
      case 'search': out.pagebar = P([['top', 'Top results'], ['ai', 'AI answers']], sub || 'top'); out.body = X.table('<span class="w60">Rank</span><span class="c">Result</span><span class="w100">Words</span>', [['1', 'g2.com: Best Gong alternatives 2026', '3,100'], ['2', 'northwind.example: Gong alternatives (ours, V1)', '2,400'], ['3', 'chorus.example: Chorus vs Gong', '1,800']].map(([a, b, w]) => `<div class="tr"><span class="w60">${a}</span><span class="c">${b}</span><span class="w100">${w}</span></div>`)); break;
      case 'performance': out.pagebar = P([['search', 'Search'], ['ai', 'AI visibility'], ['byv', 'By version']], sub || 'search', `<select class="input" style="width:auto;padding:6px 10px"><option>3 months</option><option>28 days</option><option>12 months</option></select>`); out.body = `<div class="card"><div class="head"><h3>Search performance</h3>${chip('Coming soon')}</div><div class="empty">Clicks, impressions and position appear here once Search Console is connected.</div></div>`; break;
      case 'feedback': out.pagebar = P([['all', 'All'], ['lessons', 'Lessons']], sub || 'all'); out.body = X.table('<span class="c">Feedback</span><span class="w100">Version</span><span class="w180"></span>', [['Never call Gong a "competitor"', 'V2'], ['Lead with the pricing table', 'V1']].map(([f, vv]) => `<div class="tr"><span class="c">${f}</span><span class="w100 mono">${vv}</span><span class="w180">${clientMode() ? '' : '<button class="btn" data-act="m-open" data-m="confirm" data-what="Make standing check">Make standing check</button>'}</span></div>`)); break;
      case 'brief': out.pagebar = P([['intent', 'Intent'], ['top', 'Top results'], ['titles', 'Titles and meta']].concat(v > 1 ? [['changes', 'Changes from last version']] : []), sub || 'intent'); out.body = `<div class="row2"><div class="card" style="flex:2;min-width:300px"><h3>Intent</h3><div style="white-space:pre-wrap;line-height:20px">Readers are sales leaders at 50 to 500 person companies who already know Gong and want a cheaper or simpler call recorder.
They need a shortlist with prices, the one feature each tool does best, and a clear pick by team size.</div></div><div class="card" style="flex:1;min-width:220px"><h3>At a glance</h3><div>Funnel: ${it.funnel}</div><div>Type: ${X.type(it.type).label}</div><div>Keyword: ${it.keyword}</div><div class="mono">${it.url}</div><div>Treatment: ${v > 1 ? 'Revamp' : 'New'}</div></div></div>`; break;
      case 'outline': out.body = `<div class="card"><h3>Outline V${v}</h3><ol style="margin:0;padding-left:18px;line-height:24px"><li>What to look for in a call recorder</li><li>Seven Gong alternatives, compared</li><li>Pricing at 10, 50 and 200 seats</li><li>Which one to pick by team size</li><li>Questions people ask</li></ol></div>`; out.pagebar = P([['final', 'Final outline'], ['check', 'Outline check']], sub || 'final'); break;
      case 'drafts': out.pagebar = P([['d2', 'Draft 2'], ['d1', 'Draft 1'], ['reviews', 'Reviews']], sub || 'd2'); out.body = X.table('<span class="c">Draft</span><span class="w100">Review score</span><span class="w140">Result</span>', [['Draft 2', '86', chip('Passed', 'ok')], ['Draft 1', '71', chip('Sent back', 'warn')]].map(([d, s, rr]) => `<div class="tr"><span class="c">${d}</span><span class="w100">${s}</span><span class="w140">${rr}</span></div>`)); break;
      case 'factcheck': out.body = X.table('<span class="c">Claim</span><span class="w140">Result</span><span class="w140">Source</span>', [['Gong starts at $1,200 per seat a year', chip('Fixed', 'warn'), 'Vendor page, 11/2026'], ['Chorus was bought by ZoomInfo in 2021', chip('True', 'ok'), 'Press release'], ['4,000 teams use Gong', chip('True', 'ok'), 'Vendor page']].map(([a, b, s]) => `<div class="tr"><span class="c">${a}</span><span class="w140">${b}</span><span class="w140 muted">${s}</span></div>`)); break;
      case 'assets': out.pagebar = P(clientMode() ? [['in', 'In the article']] : [['all', 'All'], ['in', 'In the article'], ['proposed', 'Proposed'], ['rejected', 'Rejected']], sub || (clientMode() ? 'in' : 'all')); out.body = `<div class="row2">${['Pricing comparison chart', 'Hero: sales call', 'Feature matrix'].map((n, i) => `<div class="card" style="flex:0 0 220px;padding:12px;gap:8px"><div style="height:110px;border-radius:8px;background:linear-gradient(135deg,var(--info-bg),var(--hover))"></div><b>${n}</b><div class="muted" style="font-size:12px">Alt text ${[62, 48, 55][i]} characters</div>${i === 2 ? chip('Proposed') : chip('In the article', 'ok')}</div>`).join('')}</div>`; break;
      case 'checks': out.pagebar = P([['checks', 'Checks'], ['files', 'Files']], sub || 'checks'); out.body = sub === 'files' ? X.table('<span class="c">File</span><span class="w140">Visibility</span><span class="w140">Filed</span>', X.M.fileTypes.slice(0, 6).map(([n, d]) => `<div class="tr"><span class="c">${n}</span><span class="w140">${S.vis[n] === 'Client' ? 'Visible to the client' : 'Team only'}</span><span class="w140 muted">29/11/2026</span></div>`)) : X.table('<span class="c">Check</span><span class="w60">Round</span><span class="w140">Who may hold it</span><span class="w140">State</span>', [['First check', 1, 'Editors', chip('Passed', 'ok')], ['Second check', 1, 'Editors', chip('Waiting', 'info')], ['Final check', 0, 'Final checker', chip('Not started')]].map(([a, b, cc, d]) => `<div class="tr"><span class="c">${a}</span><span class="w60">${b}</span><span class="w140">${cc}</span><span class="w140">${d}</span></div>`)); break;
      case 'edit': return Object.assign(out, editPage(r, c, it, v, X));
      case 'push': return Object.assign(out, window.PUSH.page(r, c, it, v, X, vlabel, isLive));
      default: return Object.assign(out, finalPage(r, c, it, v, X, vlabel, state));
    }
    { const pol = window.POLISH.item(page, sub, it, v, X, c); if (pol) out.body = pol; }
    { const alt = window.EXTRA.subBody(page, sub, it, v, X); if (alt) out.body = alt; }
    if (clientMode() && ['brief', 'outline', 'final', 'assets'].includes(page)) out.body = `<div>${chip('Checked by your team', 'ok')}</div>` + out.body;
    return out;
  }

  function finalTabs(type) {
    return { articles: [['article', 'Article'], ['full', 'Full preview'], ['metadata', 'Metadata'], ['schema', 'Schema'], ['coverage', 'Question coverage'], ['indexing', 'Indexing']], 'service-pages': [['preview', 'Preview'], ['full', 'Full preview'], ['fields', 'Fields'], ['metadata', 'Metadata'], ['schema', 'Schema'], ['indexing', 'Indexing']], linkedin: [['preview', 'Preview'], ['full', 'Full preview'], ['metadata', 'Metadata'], ['indexing', 'Indexing']], medium: [['preview', 'Preview'], ['full', 'Full preview'], ['package', 'Package'], ['indexing', 'Indexing']] }[type];
  }

  function finalPage(r, c, it, v, X, vlabel, state) {
    const { I, chip, withQ, S, clientMode, pagebar, tabs } = X;
    const t = finalTabs(it.type);
    const sub = r.q.get('t') || t[0][0];
    const live = state === 'Live';
    const cm = clientMode();
    const right = cm ? (it.key === 'NWD-ART-0011' ? `<a class="btn" href="${withQ(r.path, r.q, { m: 'comments' })}">${I('message-square')} Comments</a><a class="btn" href="${withQ(r.path, r.q, { m: 'request-changes' })}">Request changes</a><a class="btn primary" href="${withQ(r.path, r.q, { m: 'approve' })}">Approve</a>` : '')
      : `<a class="btn" href="${withQ(r.path, r.q, { m: 'comments' })}">${I('message-square')} Comments <span class="tabn">${window.EXTRA.threads().filter(t => t.open).length}</span></a><a class="btn" href="#/c/${c.slug}/i/${it.key}/v/${v}/edit">${I('pencil')} Edit</a>`;
    const out = { pagebar: pagebar(tabs(t.map(([id, l]) => [id, l, withQ(r.path, r.q, { t: id })]), sub), right) };
    const article = `<div class="article"><h1>${X.esc(it.title)}</h1><p>Gong is a call recorder that 4,000 revenue teams use. It is also expensive, and many teams under 50 seats pay for features they never open.</p>${cm ? '' : '<div class="comment"><b>Maya (client):</b> Can we name the pricing source here?</div>'}<h2>What to look for in a call recorder</h2><p>Transcription accuracy, CRM sync, and how fast a manager can find the moment a deal turned.</p><h2>Seven Gong alternatives, compared</h2><p>Each tool below was tested on the same 40 calls.</p></div>`;
    switch (sub) {
      case 'full': {
        const w = r.q.get('w') || 'desktop';
        const src = `preview.html?embed=1&slug=${c.slug}&key=${it.key}&v=${v}&type=${it.type}`;
        const where = { articles: `${c.site.replace('https://', '')}${it.url}`, 'service-pages': `${c.site.replace('https://', '')}${it.url}`, linkedin: it.url, medium: it.url }[it.type];
        out.body = `<div class="fpbar"><span class="seg"><a class="${w === 'desktop' ? 'on' : ''}" href="${withQ(r.path, r.q, { w: 'desktop' })}">${I('monitor')} Desktop</a><a class="${w === 'phone' ? 'on' : ''}" href="${withQ(r.path, r.q, { w: 'phone' })}">${I('smartphone')} Phone</a></span><span class="fpurl mono">${I('lock')} ${where}</span><button class="btn" data-act="preview" data-key="${it.key}" data-v="${v}" data-slug="${c.slug}">${I('external-link')} Open in new tab</button></div>
          <div class="fpstage ${w}"><iframe src="${src}" title="Full preview of ${vlabel}"></iframe></div>`;
        break;
      }
      case 'metadata': out.body = `<div class="card" style="max-width:760px"><div class="row2"><div class="field"><label>Meta title</label><span>Gong alternatives for mid-market sales teams (2026)</span></div></div><div class="field"><label>Meta description</label><span>Seven call recorders compared on price, accuracy and CRM sync, with a pick for every team size.</span></div><div class="row2"><div class="field"><label>Slug</label><span class="mono">${it.url}</span></div><div class="field"><label>Author</label><span>Priya Natarajan</span></div><div class="field"><label>Category</label><span>Comparisons</span></div></div></div>`; break;
      case 'schema': out.body = `<pre class="card mono" style="white-space:pre-wrap;margin:0">{ "@type": "Article", "headline": "${X.esc(it.title)}", "author": "Priya Natarajan" }</pre>`; break;
      case 'coverage': out.body = X.table('<span class="c">Question</span><span class="w140">Covered</span>', [['Is Gong worth it for small teams?', chip('Yes', 'ok')], ['Does Chorus still exist?', chip('No', 'warn')]].map(([a, b]) => `<div class="tr"><span class="c">${a}</span><span class="w140">${b}</span></div>`)); break;
      case 'indexing': out.body = `<div class="card" style="max-width:760px"><div class="head"><h3>Indexing</h3>${chip('Coming soon')}</div><div class="muted">${live ? 'Published. Indexing status from Search Console appears here.' : 'Shows after the version is published.'}</div></div>`; break;
      case 'fields': out.body = `<div class="card" style="max-width:760px">${[['Hero heading', 'Conversation intelligence for sales'], ['Hero subheading', 'Every call, searchable in seconds'], ['Feature blocks', '3 blocks'], ['Call to action', 'Book a demo']].map(([a, b]) => `<div class="field"><label>${a}</label><span>${b}</span></div>`).join('')}</div>`; break;
      case 'package': out.body = `<div class="card" style="max-width:760px"><div class="field"><label>Canonical URL</label><span class="mono">https://northwind.example/blog/objections</span></div><div><button class="btn" data-act="toast" data-msg="Downloaded medium-package.zip">${I('download')} Download package</button></div></div>`; break;
      case 'preview': out.body = it.type === 'linkedin' ? `<div class="card" style="max-width:560px"><div style="display:flex;gap:10px;align-items:center"><div class="avatar">PN</div><div><b>Priya Natarajan</b><div class="muted">Head of Revenue at Northwind</div></div></div><b style="font-size:16px">${X.esc(it.title)}</b><div>Most forecasts miss because they rely on rep opinion, not call evidence...</div><div><button class="btn" data-act="toast" data-msg="Copied for LinkedIn">${I('copy')} Copy for LinkedIn</button></div></div>` : article; break;
      default: out.body = article;
    }
    { const pol = window.POLISH.final(sub, it, v, X, c); if (pol) out.body = pol; }
    if (cm) out.body = `<div>${chip('Checked by your team', 'ok')}</div>` + out.body;
    if (r.q.get('drawer') === 'push' && (S.published[vlabel] || v === it.live)) {
      const close = withQ(r.path, r.q, { drawer: null });
      const D = (title, inner) => `<div class="drawer"><div class="dh"><h2>${title}</h2><a href="${close}">${I('x')}</a></div><div class="db">${inner}</div></div>`;
      const checks = list => `<div class="table">${list.map(([a, b, tone]) => `<div class="tr"><span class="c">${a}</span>${chip(b, tone)}</div>`).join('')}</div>`;
      if (it.type === 'linkedin') out.drawer = D(`Post ${vlabel} to LinkedIn`, `${checks([['Headline', '62 characters', 'ok'], ['Cover image', 'Ready', 'ok'], ['Author', 'Priya Natarajan', 'ok']])}
        <div class="field"><label>How it goes out</label><span>Posted by hand from Priya's LinkedIn account. Direct posting: Coming soon.</span></div>
        <div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn" data-act="toast" data-msg="Post text and headline copied">${I('copy')} Copy post</button><button class="btn" data-act="toast" data-msg="Cover image downloaded">${I('download')} Download cover</button></div>
        <div class="field"><label>Live LinkedIn URL</label><input class="input" placeholder="https://www.linkedin.com/pulse/..."></div>
        <div style="display:flex;justify-content:flex-end"><button class="btn primary" data-act="push" data-v="${vlabel}" data-msg="Marked as posted. The live URL is saved on the item.">Mark as posted</button></div>`);
      else if (it.type === 'medium') out.drawer = D(`Medium package for ${vlabel}`, `${checks([['Canonical URL', 'Points to the source article', 'ok'], ['Images', '2 ready', 'ok'], ['Tags', '3 of 5', 'ok']])}
        <div class="field"><label>Canonical URL</label><span class="mono">${c.site}/blog/objections</span></div>
        <div style="display:flex;gap:8px"><button class="btn" data-act="toast" data-msg="Downloaded medium-package.zip">${I('download')} Download package</button></div>
        <div class="field"><label>Live Medium URL</label><input class="input" placeholder="https://medium.com/@..."></div>
        <div style="display:flex;justify-content:flex-end"><button class="btn primary" data-act="push" data-v="${vlabel}" data-msg="Marked as posted. The live URL is saved on the item.">Mark as posted</button></div>`);
      else {
        const dest = it.type === 'service-pages' ? 'Sanity' : 'Webflow';
        out.drawer = D(`Push ${vlabel} to ${dest}`, `${checks([['Connection', 'Connected', 'ok'], ['Field map', it.type === 'service-pages' ? 'Field set saved' : '11 of 12 mapped', it.type === 'service-pages' ? 'ok' : 'warn'], ['Images', '3 ready', 'ok'], ['Slug free on the site', 'Yes', 'ok']])}
        <div class="field"><label>Push as</label><div class="seg"><button class="on">Draft on ${dest}</button><button>Published on ${dest}</button></div></div>
        ${S.pushed[vlabel] ? `<div class="card" style="padding:12px 14px;gap:4px"><b>Pushed as a draft</b><a style="color:var(--info)" data-act="toast" data-msg="Opens the ${dest} editor">Open in ${dest}</a></div>` : ''}
        <div style="display:flex;justify-content:flex-end;gap:8px"><a class="btn" href="#/c/${c.slug}/setup/connections/types">Fix field map</a><button class="btn primary" data-act="push" data-v="${vlabel}">Push</button></div>`);
      }
    }
    if (r.q.get('dialog') === 'publish') out.dialog = `<h2>Publish ${vlabel}?</h2><div>It goes live at <span class="mono">${it.url}</span> and the client sees it in Your content.${it.live ? ` V${it.live} becomes Superseded.` : ''}</div><div style="display:flex;justify-content:flex-end;gap:8px"><a class="btn" href="${withQ(r.path, r.q, { dialog: null })}">Cancel</a><button class="btn primary" data-act="publish" data-v="${vlabel}">Publish</button></div>`;
    return out;
  }

  function editPage(r, c, it, v, X) {
    const { I, withQ, pagebar, tabs, esc } = X;
    const sets = { articles: [['content', 'Content'], ['metadata', 'Metadata'], ['images', 'Images'], ['faqs', 'FAQs'], ['import', 'Import'], ['history', 'History']], 'service-pages': [['fields', 'Fields'], ['metadata', 'Metadata'], ['images', 'Images'], ['history', 'History']], linkedin: [['post', 'Post'], ['metadata', 'Metadata'], ['history', 'History']], medium: [['post', 'Post'], ['package', 'Package'], ['history', 'History']] }[it.type];
    const sub = r.q.get('t') || sets[0][0];
    const f = (l, val, o = {}) => `<div class="field"><label>${l}</label>${o.area ? `<textarea class="input" style="min-height:${o.h || 80}px">${val}</textarea>` : `<input class="input ${o.mono ? 'mono' : ''}" value="${val}">`}</div>`;
    let body;
    switch (sub) {
      case 'content': body = `<div class="card">${f('Title', esc(it.title))}<div class="field"><label>Body</label><div class="input" style="display:flex;gap:6px;border-bottom-left-radius:0;border-bottom-right-radius:0">${['bold', 'italic', 'heading-2', 'list', 'link', 'image'].map(x => `<button class="kebab">${I(x)}</button>`).join('')}</div><textarea class="input" style="min-height:320px;border-top:0;border-top-left-radius:0;border-top-right-radius:0;margin-top:-6px">Gong is a call recorder that 4,000 revenue teams use. It is also expensive...

## What to look for in a call recorder
Transcription accuracy, CRM sync...</textarea></div></div>`; break;
      case 'metadata': body = `<div class="card">${f('Meta title', 'Gong alternatives for mid-market sales teams (2026)')}${f('Meta description', 'Seven call recorders compared on price, accuracy and CRM sync.', { area: true })}<div class="row2">${f('Slug', it.url, { mono: true })}<div class="field"><label>Author</label><select class="input"><option>Priya Natarajan</option><option>Tom Ellery</option></select></div><div class="field"><label>Category</label><select class="input"><option>Comparisons</option><option>Sales analytics</option></select></div></div></div>`; break;
      case 'images': body = `<div class="card"><div class="row2"><div style="flex:0 0 200px;height:120px;border-radius:8px;background:linear-gradient(135deg,var(--info-bg),var(--hover))"></div><div style="flex:1;display:flex;flex-direction:column;gap:10px">${f('Main image alt text', 'Sales manager reviewing a call transcript')}<div><button class="btn" data-act="toast" data-msg="Choose an image (file picker)">${I('upload')} Replace image</button></div></div></div></div>`; break;
      case 'faqs': body = `<div class="card">${[['Is Gong worth it for small teams?', 'For under 20 seats, usually not...'], ['What are free Gong alternatives?', 'Two tools offer free tiers...']].map(([q, a]) => `<div class="row2">${f('Question', q)}${f('Answer', a)}</div>`).join('')}<div><button class="btn">${I('plus')} Add FAQ</button></div></div>`; break;
      case 'import': body = `<div class="card"><h3>Import from a file or URL</h3><div class="row2"><input class="input" placeholder="https://docs.example/draft or drop a .docx"><button class="btn" data-act="toast" data-msg="Imported 1,840 words into Content. Check it before saving.">Import</button></div></div>`; break;
      case 'history': body = X.table('<span class="w140">Saved (UTC)</span><span class="c">By</span><span class="w100"></span>', [['01/12/2026 10:12', 'Asha Rao'], ['30/11/2026 17:40', 'Dev Malhotra']].map(([w, b]) => `<div class="tr"><span class="w140 muted">${w}</span><span class="c">${b}</span><span class="w100"><button class="btn" data-act="m-open" data-m="confirm" data-what="Restore">Restore</button></span></div>`)); break;
      case 'fields': body = `<div class="card">${f('Hero heading', 'Conversation intelligence for sales')}${f('Hero subheading', 'Every call, searchable in seconds')}${[1, 2, 3].map(k => `<div class="row2">${f('Feature ' + k + ' title', ['Search every call', 'Coach from real moments', 'Forecast from evidence'][k - 1])}${f('Feature ' + k + ' text', 'One line about this feature.')}</div>`).join('')}${f('Call to action', 'Book a demo')}</div>`; break;
      case 'post': body = `<div class="card">${f('Headline', esc(it.title))}${f('Post', 'Most forecasts miss because they rely on rep opinion, not call evidence...', { area: true, h: 240 })}${it.type === 'medium' ? f('Canonical URL', 'https://northwind.example/blog/objections', { mono: true }) : f('Cover image alt text', 'A sales forecast chart')}</div>`; break;
      case 'package': body = `<div class="card">${f('Canonical URL', 'https://northwind.example/blog/objections', { mono: true })}${f('Tags', 'sales, objections, calls')}</div>`; break;
    }
    { const pe = window.POLISH.edit(sub, it, X); if (pe) body = pe; }
    return { crumbs: `<a href="#/c/${c.slug}/list/${it.type}">${X.type(it.type).label}</a><span class="sep">/</span><span class="mono">${it.key}</span><span class="sep">/</span><b>Edit V${v}</b>`, pagebar: pagebar(tabs(sets.map(([id, l]) => [id, l, withQ(r.path, r.q, { t: id })]), sub), `<a class="btn" href="#/c/${c.slug}/i/${it.key}/v/${v}/final">Cancel</a><button class="btn primary" data-act="toast" data-msg="Saved V${v}" data-go="#/c/${c.slug}/i/${it.key}/v/${v}/final">Save</button>`), body };
  }

  function onClick(a, t, r, X) {
    if (a === 'preview') { window.open(`preview.html?slug=${t.dataset.slug}&key=${t.dataset.key}&v=${t.dataset.v}&theme=${X.S.theme}`, '_blank'); return false; }
    if (a === 'push') { X.S.pushed[t.dataset.v] = true; X.toast(t.dataset.msg || 'Pushed as a draft'); return true; }
    if (a === 'publish') { X.S.published[t.dataset.v] = true; X.toast(`${t.dataset.v} is published. Push is now unlocked.`); const n = new URLSearchParams(r.q); n.delete('dialog'); location.hash = r.path + (n.toString() ? '?' + n : ''); return false; }
    return false;
  }

  window.ITEM = { view, onClick };
})();
