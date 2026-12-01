// Push review page: every field is checked against the CMS before Push unlocks,
// with a live preview of how it lands. Then pushing, then pushed. Articles and service pages.
(function () {
  const ST = {}; // vlabel -> { author, mode, state: 'review' | 'pushing' | 'done', step }

  const FIELDS = {
    articles: [
      { group: 'Content', name: 'Title', to: 'name', req: true, val: t => t.title },
      { group: 'Content', name: 'Body', to: 'post-body', req: true, val: () => '1,840 words · 6 headings · 3 images' },
      { group: 'Content', name: 'Summary', to: 'post-summary', req: false, val: () => 'Seven call recorders compared on price and accuracy.' },
      { group: 'SEO', name: 'Meta title', to: 'seo-title', req: true, val: () => 'Gong alternatives for mid-market sales teams (2026)', note: '56 of 60 characters' },
      { group: 'SEO', name: 'Meta description', to: 'meta-description', req: true, val: () => 'Seven call recorders compared on price, accuracy and CRM sync.', note: '148 of 160 characters' },
      { group: 'SEO', name: 'Slug', to: 'slug', req: true, val: t => t.url.split('/').pop(), mono: true, note: 'Free on the site' },
      { group: 'Media', name: 'Main image', to: 'main-image', req: false, img: true, val: () => 'hero-sales-call.webp · 1600 × 900 · alt text set' },
      { group: 'Media', name: 'Open Graph image', to: 'og-image', req: false, img: true, val: () => 'og-gong-alternatives.png · 1200 × 630' },
      { group: 'People and topics', name: 'Author', to: null, req: true, author: true },
      { group: 'People and topics', name: 'Category', to: 'category', req: true, val: () => 'Comparisons' },
      { group: 'People and topics', name: 'FAQs', to: 'faq-items', req: false, val: () => '2 questions' },
      { group: 'People and topics', name: 'Schema', to: 'schema-json', req: false, val: () => 'Article, FAQPage', mono: true },
    ],
    'service-pages': [
      { group: 'Hero', name: 'Hero heading', to: 'hero.heading', req: true, val: t => t.title },
      { group: 'Hero', name: 'Hero subheading', to: 'hero.subheading', req: true, val: () => 'Every call, searchable in seconds.' },
      { group: 'Hero', name: 'Hero image', to: 'hero.image', req: false, img: true, val: () => 'deal-inspection-hero.webp · 1600 × 1000' },
      { group: 'Sections', name: 'Feature blocks', to: 'features[]', req: true, val: () => '3 blocks · title, text, icon' },
      { group: 'Sections', name: 'Customer logos', to: 'logos[]', req: false, val: () => '5 logos' },
      { group: 'Sections', name: 'Call to action', to: 'cta', req: true, val: () => 'Book a demo → /demo' },
      { group: 'SEO', name: 'SEO title', to: 'seo.title', req: true, val: () => 'Deal inspection software | Northwind', note: '38 of 60 characters' },
      { group: 'SEO', name: 'SEO description', to: 'seo.description', req: true, val: () => 'Inspect every deal with evidence from real calls.', note: '50 of 160 characters' },
      { group: 'SEO', name: 'Slug', to: 'slug.current', req: true, val: t => t.url.split('/').pop(), mono: true, note: 'Free on the site' },
    ],
  };

  function page(r, c, it, v, X, vlabel, isLive) {
    const { I, chip, esc, S } = X;
    const dest = it.type === 'service-pages' ? 'Sanity' : 'Webflow';
    const target = it.type === 'service-pages' ? 'Document type: servicePage' : 'Collection: Blog posts';
    const st = ST[vlabel] || (ST[vlabel] = { author: it.type === 'service-pages' ? 'n/a' : null, mode: 'draft', state: 'review', step: 0 });
    const back = `#/c/${c.slug}/i/${it.key}/v/${v}/final`;
    const crumbs = `<a href="#/c/${c.slug}/list/${it.type}">${X.type(it.type).label}</a><span class="sep">/</span><a class="mono" href="${back}">${vlabel}</a><span class="sep">/</span><b>Push to ${dest}</b>`;

    if (!isLive) return { crumbs, body: `<div class="pushlock card">${I('lock')}<h3>Publish this version first</h3><span class="muted">Push unlocks once ${vlabel} is published in Maxint.</span><a class="btn primary" href="${back}?dialog=publish">Publish ${vlabel}</a></div>` };

    const fields = FIELDS[it.type];
    const rows = fields.map(f => {
      const ready = f.author ? !!st.author : true;
      return { f, ready };
    });
    const total = rows.length, readyN = rows.filter(x => x.ready).length, blocked = total - readyN;
    const allReady = blocked === 0;
    const step = st.state === 'done' ? 4 : allReady ? 2 : 1;
    const stepper = `<div class="stepper">${['Check fields', 'Preview', `Push to ${dest}`].map((l, i) => `<span class="${i + 1 < step ? 'd' : i + 1 === step ? 'n' : ''}"><i>${i + 1 < step ? I('check') : i + 1}</i>${l}</span>`).join('<b></b>')}</div>`;
    const pb = `<div class="pagebar">${stepper}</div>`;

    if (st.state === 'done') {
      const live = it.type === 'service-pages' ? `${c.site}${it.url}` : `${c.site}${it.url}`;
      return { crumbs, pagebar: pb, body: `<div class="pushdone">
        <div class="okmark">${I('check')}</div>
        <h2>${vlabel} is on ${dest}</h2>
        <p class="muted">${st.mode === 'draft' ? `Saved as a draft in ${dest}. Publish it there when you are ready, or push again as Published.` : `Published on ${dest}. The page is live on the client's site.`}</p>
        <div class="table donegrid">${[[`${dest} item`, it.type === 'service-pages' ? 'servicePage · 7f3a9c21' : '66a1f0c2e4b8a9001d3c7e51', true], ['Address', live.replace('https://', ''), true], ['Pushed', '01/12/2026 11:04 UTC by Asha Rao'], ['Fields sent', `${total} of ${total}`], ['State on ' + dest, st.mode === 'draft' ? 'Draft' : 'Published']].map(([a, b, m]) => `<div class="tr"><span class="w180 muted">${a}</span><span class="c ${m ? 'mono' : ''}">${b}</span></div>`).join('')}</div>
        <div class="donebtns"><button class="btn primary" data-act="toast" data-msg="Opens the item in ${dest}">${I('external-link')} Open in ${dest}</button><button class="btn" data-act="preview" data-key="${it.key}" data-v="${v}" data-slug="${c.slug}">${I('eye')} View page</button><a class="btn" href="${back}">Back to ${vlabel}</a></div>
        <div class="pushlog"><b>Push history</b>${[['01/12/2026 11:04', `Pushed ${vlabel} as ${st.mode === 'draft' ? 'a draft' : 'published'}`, 'Asha Rao'], ['18/10/2026 09:30', `Pushed ${it.key}-V1 as published`, 'Dev Malhotra']].map(([w, t, p]) => `<div><span class="mono muted">${w}</span><span>${t}</span><span class="muted">${p}</span></div>`).join('')}</div>
      </div>` };
    }

    let group = '';
    const list = rows.map(({ f, ready }) => {
      const head = f.group !== group ? `<div class="fgroup">${(group = f.group)}</div>` : '';
      let valCell;
      if (f.author) valCell = st.author ? `<span class="val">Priya Natarajan</span><span class="to mono">${I('arrow-right')} ${st.author}</span>` : `<span class="val">Priya Natarajan</span><span class="pick">Send to ${['author', 'written-by'].map(x => `<button class="btn sm" data-act="pushpick" data-k="${vlabel}" data-v="${x}">${x}</button>`).join('')}</span>`;
      else valCell = `<span class="val ${f.mono ? 'mono' : ''}">${f.img ? `<span class="thumb"></span>` : ''}${esc(f.val(it))}</span><span class="to mono">${I('arrow-right')} ${f.to}</span>`;
      return `${head}<div class="frow ${ready ? '' : 'need'}"><span class="fstat">${ready ? I('circle-check') : I('circle-alert')}</span><span class="fname">${f.name}${f.req ? '' : ' <span class="opt">optional</span>'}</span><span class="fval">${valCell}</span><span class="fnote">${ready ? (f.note || '') : 'Choose a field'}</span></div>`;
    }).join('');

    const pushing = st.state === 'pushing';
    const body = `<div class="pushgrid">
      <div class="pushleft">
        <div class="card pushhead"><div class="dest"><span class="dlogo">${dest[0]}</span><span><b>${c.name} · ${dest}</b><small>${target} · connected</small></span></div>
          <div class="ring" style="--p:${Math.round(readyN / total * 100)}"><span>${readyN}/${total}</span></div>
          <div class="sum"><b>${allReady ? 'Every field is ready' : `${blocked} field needs a choice`}</b><small>${allReady ? 'Check the preview, then push.' : 'Push unlocks when every required field is ready.'}</small></div></div>
        <div class="card flist">${list}</div>
      </div>
      <div class="pushright">
        <div class="browser"><div class="bbar"><i></i><i></i><i></i><span class="mono">${(c.site + it.url).replace('https://', '')}</span></div><iframe src="preview.html?embed=1&slug=${c.slug}&key=${it.key}&v=${v}&type=${it.type}" title="Preview"></iframe></div>
      </div></div>
      <div class="pushbar"><div class="pbleft">${allReady ? `${I('circle-check')}<span>All ${total} fields checked</span>` : `${I('circle-alert')}<span>${blocked} of ${total} fields need attention</span>`}</div>
        <div class="seg"><button class="${st.mode === 'draft' ? 'on' : ''}" data-act="pushmode" data-k="${vlabel}" data-v="draft">Draft on ${dest}</button><button class="${st.mode === 'published' ? 'on' : ''}" data-act="pushmode" data-k="${vlabel}" data-v="published">Published on ${dest}</button></div>
        <a class="btn" href="${back}">Cancel</a>
        <button class="btn primary" ${allReady && !pushing ? '' : 'disabled'} data-act="dopush" data-k="${vlabel}" data-dest="${dest}">${pushing ? `${I('loader-circle')} Pushing…` : `${I('upload')} Push to ${dest}`}</button></div>
      ${pushing ? `<div class="pushprog">${['Sending fields', 'Uploading images', `Saving in ${dest}`].map((l, i) => `<span class="${i < st.step ? 'd' : i === st.step ? 'n' : ''}">${i < st.step ? I('check') : ''}${l}</span>`).join('')}</div>` : ''}`;
    return { crumbs, pagebar: pb, body };
  }

  function onClick(a, t, r, X) {
    const st = ST[t.dataset.k];
    if (a === 'pushpick') { st.author = t.dataset.v; X.toast(`Author will go to ${t.dataset.v}`); return true; }
    if (a === 'pushmode') { st.mode = t.dataset.v; return true; }
    if (a === 'dopush') {
      st.state = 'pushing'; st.step = 0;
      const tick = () => { st.step++; if (st.step >= 3) { st.state = 'done'; X.S.pushed[t.dataset.k] = true; } window.dispatchEvent(new HashChangeEvent('hashchange')); if (st.state === 'pushing') setTimeout(tick, 700); };
      setTimeout(tick, 700);
      return true;
    }
    return false;
  }

  window.PUSH = { page, onClick };
})();
