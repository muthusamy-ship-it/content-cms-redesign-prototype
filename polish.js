// Visual pass: richer versions of screens that were plain text or bare tables. Made-up data only.
(function () {
  const ring = (pct, label, tone) => `<div class="bigring ${tone || ''}" style="--p:${pct}"><span><b>${label}</b></span></div>`;
  const stat = (n, l, tone) => `<div class="mini ${tone || ''}"><b>${n}</b><small>${l}</small></div>`;

  // ---------- item pages ----------
  function item(page, sub, it, v, X, c) {
    const { I, chip, esc, clientMode } = X;
    if (page === 'outline' && (!sub || sub === 'final')) {
      const H = [['What to look for in a call recorder', 220, ['Transcription accuracy', 'CRM sync', 'Finding the moment a deal turned']], ['Seven Gong alternatives, compared', 900, ['Tool by tool: price, best at, watch out for']], ['Pricing at 10, 50 and 200 seats', 260, ['One table, sourced 11/2026']], ['Which one to pick by team size', 280, ['Under 20 seats', '20 to 100 seats', 'Over 100 seats']], ['Questions people ask', 180, ['Is Gong worth it for small teams?', 'What are free Gong alternatives?']]];
      const tot = H.reduce((a, h) => a + h[1], 0);
      return `<div class="row2" style="align-items:stretch"><div class="card" style="flex:2;min-width:320px"><div class="head"><h3>Outline V${v}</h3>${chip('Approved 27/11/2026', 'ok')}</div>
        <div class="outline"><div class="oh1">${I('heading-1')}<span>${esc(it.title)}</span></div>${H.map(([h, w, subs], i) => `<div class="oh2"><span class="onum">${i + 1}</span><div class="c"><b>${h}</b>${subs.map(s => `<div class="oh3">${I('corner-down-right')} ${s}</div>`).join('')}</div><span class="owords">${w} words</span></div>`).join('')}</div></div>
        <div class="card" style="flex:1;min-width:240px"><h3>Shape</h3>${ring(100, tot.toLocaleString(), 'ok')}<div class="muted" style="text-align:center;margin-top:-4px">planned words</div>${H.map(([h, w]) => `<div class="barrow"><span class="bname" style="width:120px;font-size:12px">${h.split(' ').slice(0, 3).join(' ')}</span><span class="bar"><i style="width:${w / 9}%;background:var(--info)"></i></span></div>`).join('')}<div class="kv"><span>Matches search intent</span><b>${chip('Yes', 'ok')}</b></div><div class="kv"><span>Questions covered</span><b>2 of 3</b></div></div></div>`;
    }
    if (page === 'outline' && sub === 'check') return `<div class="card"><div class="head"><h3>Outline check</h3>${chip('Passed 9 of 10', 'ok')}</div>${[['Covers the main keyword in H1', 1], ['Answers the top 3 questions', 0], ['Has a comparison table', 1], ['Pricing section is sourced', 1], ['Pick by team size', 1]].map(([t, ok]) => `<div class="checkrow ${ok ? '' : 'warn'}">${I(ok ? 'circle-check' : 'circle-alert')}<span class="c">${t}</span>${ok ? '' : '<span class="muted">Add "Does Chorus still exist?"</span>'}</div>`).join('')}</div>`;
    if (page === 'factcheck') {
      const C = [['Gong starts at $1,200 per seat a year', 'Fixed', 'warn', 'Was $1,000. Vendor page changed on 11/2026.', 'gong.example/pricing'], ['Chorus was bought by ZoomInfo in 2021', 'True', 'ok', 'Matches the press release.', 'zoominfo.example/press'], ['4,000 teams use Gong', 'True', 'ok', 'Stated on the vendor home page.', 'gong.example'], ['Tool 4 has a free tier', 'Removed', 'bad', 'Free tier ended 09/2026. Claim cut.', 'tool4.example/pricing'], ['Transcription is 95 percent accurate', 'True', 'ok', 'Independent test, 40 calls.', 'Our test notes']];
      return `<div class="stats">${stat(C.length, 'Claims checked')}${stat(C.filter(x => x[2] === 'ok').length, 'True', 'ok')}${stat(1, 'Fixed', 'warn')}${stat(1, 'Removed', 'bad')}</div>
        <div class="claims">${C.map(([t, r, tone, note, src]) => `<div class="card claim ${tone}"><div class="head"><span class="ticon ${tone === 'ok' ? '' : tone}">${I(tone === 'ok' ? 'shield-check' : tone === 'warn' ? 'pencil' : 'scissors')}</span><b class="c">${t}</b>${chip(r, tone)}</div><div class="muted">${note}</div><div class="src mono">${I('link')} ${src}</div></div>`).join('')}</div>`;
    }
    if (page === 'research' && (!sub || sub === 'answers')) {
      const A = [['Which call recorders integrate with Salesforce?', 'Six of the seven sync calls and notes to Salesforce. Two need a paid add-on.', 6, 'V1'], ['What does Gong cost for 50 seats?', 'About $60,000 a year plus a platform fee, from the vendor page and two buyer reports.', 3, 'V2'], ['How accurate is automatic transcription?', '90 to 96 percent on clear calls. Accents and crosstalk drop it by 5 to 10 points.', 4, 'V2']];
      return `<div class="answers">${A.map(([q, a, n, f]) => `<div class="card answer"><div class="head"><span class="ticon">${I('message-circle-question')}</span><b class="c">${q}</b><span class="chip mono">${f}</span></div><div>${a}</div><div class="favs">${Array.from({ length: n }, (_, i) => `<i style="background:hsl(${i * 55 + 200} 60% 60%)"></i>`).join('')}<span class="muted">${n} sources</span></div></div>`).join('')}</div>`;
    }
    if (page === 'questions' && (!sub || sub === 'all')) {
      const Q = [['Is Gong worth it for small teams?', 'Section 3', 1900], ['What are free Gong alternatives?', 'Section 5', 1300], ['Does Chorus still exist?', '', 880], ['How much does Gong cost?', 'Section 2', 3600]];
      return `<div class="row2" style="align-items:stretch"><div class="card" style="flex:0 0 220px;align-items:center;justify-content:center">${ring(75, '3/4', 'ok')}<b>Questions answered</b><span class="muted">From search and AI answers</span></div>
        <div class="table" style="flex:1;min-width:300px"><div class="tr th"><span class="c">Question</span><span class="w100">Asked / month</span><span class="w140">Answered in</span></div>${Q.map(([q, s, n]) => `<div class="tr"><span class="c" style="display:flex;gap:8px;align-items:center">${I(s ? 'circle-check' : 'circle-dashed')}${q}</span><span class="w100">${n.toLocaleString()}</span><span class="w140">${s ? chip(s, 'ok') : chip('Not answered', 'warn')}</span></div>`).join('')}</div></div>`;
    }
    if (page === 'checks' && (!sub || sub === 'checks')) {
      const S = [['First check', 'Editors', 'Passed', 'ok', 'Priya N · 28/11/2026 15:10', 'Clear structure. Two citations added.'], ['Second check', 'Editors', 'Waiting', 'info', 'Since 30/11/2026 09:10', 'Waiting on any editor.'], ['Final check', 'Final checker', 'Not started', '', 'After the second check', '']];
      return `<div class="timeline">${S.map(([n, who, st, tone, when, note], i) => `<div class="tl ${tone}"><span class="tldot">${tone === 'ok' ? I('check') : i + 1}</span><div class="card"><div class="head"><b class="c">${n}</b>${chip(st, tone)}</div><div class="muted">${who} · ${when}</div>${note ? `<div>${note}</div>` : ''}${tone === 'info' && !clientMode() ? '<div style="display:flex;gap:8px"><button class="btn primary" data-act="toast" data-msg="You hold the second check now">Take this check</button><button class="btn" data-act="m-open" data-m="comments">Comments</button></div>' : ''}</div></div>`).join('')}</div>`;
    }
    if (page === 'checks' && sub === 'files') {
      const F = X.M.fileTypes.slice(0, 8);
      return `<div class="filegrid">${F.map(([n]) => `<div class="card file"><span class="ticon">${I(n.includes('log') ? 'scroll-text' : n.includes('report') || n.includes('check') ? 'clipboard-check' : 'file-text')}</span><div class="c"><b>${n}</b><span class="sub">Filed 29/11/2026 · Draft 2 stage</span></div>${X.S.vis[n] === 'Client' ? chip('Client', 'info') : chip('Team only')}</div>`).join('')}</div>`;
    }
    if (page === 'assets') {
      const A = [['Pricing comparison chart', 'In the article', 'ok', 62, '#2563EB'], ['Hero: sales call', 'In the article', 'ok', 48, '#0F766E'], ['Feature matrix', 'Proposed', '', 55, '#B45309'], ['Team using laptops (stock)', 'Rejected', 'bad', 31, '#7C3AED']].filter(a => clientMode() ? a[1] === 'In the article' : (!sub || sub === 'all' || (sub === 'in' && a[1] === 'In the article') || (sub === 'proposed' && a[1] === 'Proposed') || (sub === 'rejected' && a[1] === 'Rejected')));
      return `<div class="assetgrid">${A.map(([n, st, tone, alt, col]) => `<div class="card asset"><div class="aimg" style="background:linear-gradient(135deg, color-mix(in srgb, ${col} 35%, #fff), color-mix(in srgb, ${col} 8%, #fff))">${I(n.includes('chart') ? 'bar-chart-3' : n.includes('matrix') ? 'table-2' : 'image')}</div><div class="head"><b class="c">${n}</b>${chip(st, tone)}</div><div class="kv"><span>Alt text</span><b>${alt} characters</b></div><div class="kv"><span>Size</span><b>1600 × 900 · webp</b></div>${!clientMode() && st === 'Proposed' ? '<div style="display:flex;gap:6px"><button class="btn primary" data-act="toast" data-msg="Added to the article">Use it</button><button class="btn" data-act="toast" data-msg="Rejected">Reject</button></div>' : ''}</div>`).join('') || '<div class="emptyx"><b>No assets here</b></div>'}</div>`;
    }
    if (page === 'performance') return `<div class="card perf"><div class="head"><h3>Search performance</h3>${chip('Coming soon')}</div><div class="ghostchart">${[30, 42, 38, 55, 61, 58, 72, 80, 77, 90, 96, 104].map(h => `<i style="height:${h}%"></i>`).join('')}</div><div class="stats">${stat('·', 'Clicks')}${stat('·', 'Impressions')}${stat('·', 'Average position')}${stat('·', 'Cited by AI')}</div><div class="muted" style="text-align:center">Fills in once Search Console is connected for this client.</div></div>`;
    return null;
  }

  // ---------- Final article sub-tabs ----------
  function final(sub, it, v, X, c) {
    const { I, chip, esc } = X;
    const site = c.site.replace('https://', '');
    if (sub === 'metadata') return `<div class="row2" style="align-items:flex-start"><div class="card" style="flex:1;min-width:320px"><h3>Search result preview</h3><div class="serp"><div class="surl"><span class="fav" style="background:${c.accent}"></span>${site} › blog</div><div class="stitle">Gong alternatives for mid-market sales teams (2026)</div><div class="sdesc">Seven call recorders compared on price, accuracy and CRM sync, with a pick for every team size.</div></div>
      <div class="kv"><span>Meta title</span><b>56 of 60 ${chip('Good', 'ok')}</b></div><div class="kv"><span>Meta description</span><b>148 of 160 ${chip('Good', 'ok')}</b></div><div class="kv"><span>Slug</span><b class="mono">${it.url}</b></div><div class="kv"><span>Author</span><b>Priya Natarajan</b></div><div class="kv"><span>Category</span><b>Comparisons</b></div></div>
      <div class="card" style="flex:1;min-width:300px"><h3>Social share preview</h3><div class="ogcard"><div class="ogimg" style="background:linear-gradient(135deg, color-mix(in srgb, ${c.accent} 40%, #fff), #f4f4f5)"></div><div class="ogtxt"><small>${site}</small><b>${esc(it.title)}</b><span>Seven call recorders compared on price, accuracy and CRM sync.</span></div></div></div></div>`;
    if (sub === 'schema') return `<div class="card"><div class="head"><h3>Structured data</h3>${chip('Valid', 'ok')}${chip('Article', 'info')}${chip('FAQPage', 'info')}<button class="btn" data-act="toast" data-msg="Schema copied">${I('copy')} Copy</button></div><pre class="code">${esc(`{
  "@context": "https://schema.org",
  "@type": "Article",
  "headline": "${it.title}",
  "author": { "@type": "Person", "name": "Priya Natarajan" },
  "datePublished": "2026-12-01",
  "publisher": { "@type": "Organization", "name": "${c.name}" }
}`)}</pre></div>`;
    if (sub === 'coverage') return item('questions', 'all', it, v, X, c);
    if (sub === 'indexing') return `<div class="card perf"><div class="head"><h3>Indexing</h3>${chip('Coming soon')}</div><div class="idxsteps">${[['Published', 'done'], ['Sitemap updated', 'done'], ['Requested indexing', ''], ['Indexed by Google', ''], ['Cited by AI answers', '']].map(([l, s], i) => `<div class="${s}"><span>${s ? I('check') : i + 1}</span>${l}</div>`).join('')}</div><div class="muted" style="text-align:center">Live status appears once Search Console is connected.</div></div>`;
    if (sub === 'fields') return `<div class="fieldcards">${[['Hero heading', it.title, 'type'], ['Hero subheading', 'Every call, searchable in seconds.', 'type'], ['Feature blocks', 'Search every call · Coach from real moments · Forecast from evidence', 'layout-grid'], ['Customer logos', 'ACME, Globex, Initech, Umbrella, Hooli', 'badge-check'], ['Call to action', 'Book a demo → /demo', 'mouse-pointer-click'], ['SEO title', 'Deal inspection software | Northwind', 'search']].map(([l, val, ic]) => `<div class="card fc"><span class="ticon">${I(ic)}</span><div class="c"><small class="muted">${l}</small><b>${esc(val)}</b></div></div>`).join('')}</div>`;
    if (sub === 'package') return `<div class="row2" style="align-items:flex-start"><div class="card" style="flex:1;min-width:300px"><div class="head"><span class="ticon">${I('package')}</span><h3>medium-package.zip</h3>${chip('Ready', 'ok')}</div>${[['story.md', '1,420 words'], ['cover.png', '1400 × 788'], ['chart-objections.png', '1200 × 800'], ['canonical.txt', `${c.site}/blog/objections`]].map(([f, d]) => `<div class="kv"><span class="mono">${f}</span><b>${d}</b></div>`).join('')}<div><button class="btn primary" data-act="toast" data-msg="Downloaded medium-package.zip">${I('download')} Download package</button></div></div>
      <div class="card" style="flex:1;min-width:260px"><h3>Before you post</h3>${['Import story.md with Medium’s import tool', 'Check the canonical URL points to the client site', 'Add the 3 tags', 'Paste the live Medium URL back here'].map((t, i) => `<div class="checkrow">${I('circle-check')}<span class="c">${t}</span></div>`).join('')}</div></div>`;
    return null;
  }

  // ---------- edit ----------
  function edit(sub, it, X) {
    const { I, esc } = X;
    if (sub !== 'content' && sub !== 'post') return null;
    const words = sub === 'post' ? 640 : 1840;
    return `<div class="editwrap"><div class="card editor"><input class="input title" value="${esc(it.title)}"><div class="tbar">${['undo-2', 'redo-2', '|', 'heading-2', 'heading-3', 'bold', 'italic', 'link', '|', 'list', 'list-ordered', 'quote', 'image', 'table'].map(x => x === '|' ? '<i class="sep"></i>' : `<button class="kebab" title="${x}">${I(x)}</button>`).join('')}</div>
      <div class="doc" contenteditable="true"><p>Gong is a call recorder that 4,000 revenue teams use. It is also expensive, and many teams under 50 seats pay for features they never open.</p><h2>What to look for in a call recorder</h2><p>Transcription accuracy, CRM sync, and how fast a manager can find the moment a deal turned. Everything else is a nice extra.</p><h2>Seven Gong alternatives, compared</h2><p>Each tool below was tested on the same 40 recorded sales calls.</p></div></div>
      <div class="editside"><div class="card"><h3>This draft</h3><div class="stats two">${stat(words.toLocaleString(), 'Words')}${stat('8 min', 'Read time')}</div>${ring(86, '86', 'ok')}<div class="muted" style="text-align:center;margin-top:-4px">Review score</div></div>
      <div class="card"><h3>Checks</h3>${[['Keyword in first 100 words', 1], ['Every heading under 70 characters', 1], ['Images have alt text', 1], ['Pricing source cited', 0]].map(([t, ok]) => `<div class="checkrow ${ok ? '' : 'warn'}">${I(ok ? 'circle-check' : 'circle-alert')}<span class="c">${t}</span></div>`).join('')}</div></div></div>`;
  }

  // ---------- client level ----------
  function home(c, X, items) {
    const { I, chip, esc, clientMode } = X;
    if (!clientMode()) return null;
    const live = items.filter(i => i.live), open = items.filter(i => i.open);
    return `<div class="welcome" style="--a:${c.accent}"><div><small>Welcome back, Maya</small><h2>Your content at a glance</h2><span>1 piece is waiting for your review.</span></div><a class="btn primary" href="#/c/${c.slug}/waiting">${I('hourglass')} Review now</a></div>
      <div class="stats">${stat(live.length, 'Live pieces', 'ok')}${stat(open.length, 'Being written')}${stat(1, 'Waiting on you', 'warn')}${stat('12.4k', 'Visits this month')}</div>
      <div class="row2" style="align-items:flex-start"><div class="card" style="flex:2;min-width:320px;padding:0;gap:0"><div class="tr" style="font-family:var(--head);font-weight:600">Recently live</div>${live.slice(0, 4).map(i => `<a class="tr link" href="#/c/${c.slug}/i/${i.key}/overview"><span class="ticon">${I(X.type(i.type).icon)}</span><span class="c"><span class="ttl">${esc(i.title)}</span><span class="sub">${X.type(i.type).label} · V${i.live}</span></span>${chip('Live', 'ok')}</a>`).join('')}</div>
      <div class="card" style="flex:1;min-width:260px"><h3>Coming up</h3>${open.slice(0, 3).map(i => `<div class="hrow"><span class="ticon">${I('pen-line')}</span><span class="c"><span class="ttl">${esc(i.title)}</span><span class="sub">${i.stage}</span></span></div>`).join('')}</div></div>`;
  }

  function people(sub, c, X) {
    const { I, chip } = X;
    if (sub === 'members') return `<div class="memgrid">${X.M.people.map((p, i) => `<div class="card mem"><span class="avatar" style="width:44px;height:44px;font-size:14px;background:hsl(${i * 70 + 200} 60% 90%);color:hsl(${i * 70 + 200} 50% 35%)">${p.email[0].toUpperCase()}${p.email.split('@')[0][1].toUpperCase()}</span><div class="c"><b>${p.email.split('@')[0].replace(/^./, x => x.toUpperCase())}</b><span class="sub">${p.email}</span></div>${p.status === 'Pending' ? chip('Invited', 'warn') : chip(p.role, p.role === 'Admin' ? 'info' : '')}</div>`).join('')}</div>`;
    if (sub === 'docs') return `<div class="row2" style="align-items:flex-start"><div class="card" style="flex:0 0 220px"><h3>Read API</h3>${['Overview', 'List items', 'Get one item', 'Webhooks', 'Errors'].map((t, i) => `<div class="hrow ${i === 1 ? 'on' : ''}">${t}</div>`).join('')}</div>
      <div class="card" style="flex:1;min-width:320px"><div class="head"><span class="chip ok mono">GET</span><b class="mono c">/v1/items</b></div><div>Every published item for your company, newest first.</div><div class="kv"><span class="mono">type</span><b>articles, service-pages, linkedin, medium</b></div><div class="kv"><span class="mono">updated_since</span><b>2026-11-01</b></div>
      <pre class="code">curl https://api.maxint.example/v1/items?type=articles \\
  -H "Authorization: Bearer mx_live_..."</pre><pre class="code">{ "items": [ { "key": "NWD-ART-0007", "version": 1,
    "title": "Gong alternatives for mid-market sales teams",
    "url": "${c.site}/blog/gong-alternatives" } ] }</pre></div></div>`;
    return null;
  }

  function setup(sub, c, X) {
    const { I, chip } = X;
    if (sub === 'gsc') return `<div class="hero-soon"><div class="hs-icon">${I('search')}</div><div class="c"><div class="head" style="display:flex;gap:8px;align-items:center"><h3 style="margin:0">Google Search Console</h3>${chip('Coming soon')}</div><span class="muted">Clicks, impressions and position on every item, and Indexing on Final article.</span></div></div>
      <div class="row2">${[['Property', 'sc-domain:northwind.example', 'globe'], ['Last sync', 'Not connected', 'refresh-cw'], ['Items tracked', 'All live items', 'file-text']].map(([l, v, ic]) => `<div class="card fc soon" style="flex:1;min-width:220px"><span class="ticon">${I(ic)}</span><div class="c"><small class="muted">${l}</small><b>${v}</b></div></div>`).join('')}</div>`;
    if (sub === 'social') return `<div class="row2">${[['LinkedIn Pulse', 'linkedin', '#0A66C2', 'Posted by hand', ['Copy post and cover from the item', 'Paste the live URL back'], '9 posts live'], ['Medium', 'pen-line', '#111111', 'Package download', ['Download the package with canonical URL', 'Import on Medium, paste the live URL back'], '2 stories live']].map(([n, ic, col, how, steps, count]) => `<div class="card" style="flex:1;min-width:300px"><div class="head"><span class="ticon" style="background:${col};color:#fff">${I(ic)}</span><h3>${n}</h3>${chip(count, 'ok')}</div><div class="kv"><span>How it goes out today</span><b>${how}</b></div>${steps.map((s, i) => `<div class="checkrow"><span class="onum">${i + 1}</span><span class="c">${s}</span></div>`).join('')}<div class="kv"><span>Direct posting</span><b>${chip('Coming soon')}</b></div></div>`).join('')}</div>`;
    return null;
  }

  function review(which, c, X) {
    const { I, chip } = X;
    if (which === 'client-review') return `<div class="table"><div class="tr th"><span class="c">Item</span><span class="w140">Reviewer</span><span class="w220">Waited (reply expected in 5 days)</span><span class="w120"></span></div>${[['NWD-ART-0011', 1, 'Revenue orchestration platforms, explained', 'Maya Chen', 3], ['NWD-SVC-0003', 1, 'Deal inspection', 'Maya Chen', 6]].map(([k, v, t, by, d]) => `<a class="tr link" href="#/c/${c.slug}/i/${k}/v/${v}/final"><span class="c"><span class="ttl">${t}</span><span class="sub mono">${k}-V${v}</span></span><span class="w140">${by}</span><span class="w220"><span class="meter ${d > 5 ? 'late' : ''}"><i style="width:${Math.min(100, d * 20)}%"></i></span><span class="sub">${d} days${d > 5 ? ', late' : ''}</span></span><span class="w120" style="text-align:right"><button class="btn" data-act="m-open" data-m="remind" data-what="${by}">Remind</button></span></a>`).join('')}</div>`;
    return `<div class="table"><div class="tr th"><span class="c">Item</span><span class="w140">Check</span><span class="w140">Who may hold it</span><span class="w100">Waiting</span><span class="w120"></span></div>${[['NWD-ART-0007', 2, 'Gong alternatives for mid-market sales teams', 'Second check', 'Editors', '1d 2h'], ['NWD-SVC-0003', 1, 'Deal inspection', 'Final check', 'Final checker', '3h']].map(([k, v, t, ch, h, w]) => `<a class="tr link" href="#/c/${c.slug}/i/${k}/v/${v}/checks"><span class="c"><span class="ttl">${t}</span><span class="sub mono">${k}-V${v}</span></span><span class="w140">${ch}</span><span class="w140" style="display:flex;gap:6px;align-items:center"><span class="avatar sm">${h.split(' ').map(x => x[0]).join('')}</span>${h}</span><span class="w100">${w.includes('d') ? chip(w, 'warn') : `<span class="muted">${w}</span>`}</span><span class="w120" style="text-align:right"><span class="btn">Open check</span></span></a>`).join('')}</div>`;
  }

  window.POLISH = { item, final, edit, home, people, setup, review };
})();
