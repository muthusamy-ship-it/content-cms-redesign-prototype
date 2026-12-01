// Mock data for the Content CMS redesign prototype. Every name here is made up.
window.MOCK = {
  me: { name: 'Asha Rao', role: 'Super-admin', initials: 'AR' },
  clients: [
    { slug: 'northwind', code: 'NWD', name: 'Northwind Analytics', cms: 'Webflow', live: 42, production: 6, waiting: 2, overdue: 1, record: true, accent: '#2563EB', site: 'https://northwind.example' },
    { slug: 'brightpath', code: 'BPH', name: 'Brightpath Health', cms: 'Sanity', live: 18, production: 3, waiting: 1, overdue: 0, record: true, accent: '#0F766E', site: 'https://brightpath.example' },
    { slug: 'kestrel', code: 'KSL', name: 'Kestrel Logistics', cms: 'WordPress', live: 27, production: 4, waiting: 0, overdue: 3, record: true, accent: '#B45309', site: 'https://kestrel.example' },
    { slug: 'larkspur', code: 'LRK', name: 'Larkspur Finance', cms: 'Astro', live: 9, production: 1, waiting: 0, overdue: 0, record: false, accent: '#7C3AED', site: 'https://larkspur.example' },
  ],
  types: [
    { id: 'articles', label: 'Articles', code: 'ART', icon: 'file-text', cms: 'Webflow' },
    { id: 'service-pages', label: 'Service pages', code: 'SVC', icon: 'layout-panel-left', cms: 'Sanity' },
    { id: 'linkedin', label: 'LinkedIn Pulse', code: 'LIP', icon: 'linkedin', cms: 'By hand' },
    { id: 'medium', label: 'Medium', code: 'MED', icon: 'pen-line', cms: 'Package' },
  ],
  items: [
    { key: 'NWD-ART-0007', type: 'articles', title: 'Gong alternatives for mid-market sales teams', funnel: 'BOFU', priority: 'P1', live: 1, open: 2, stage: 'Second check', stageNo: 7, clock: '10 days 23 hours left', clockTone: 'ok', url: '/blog/gong-alternatives', keyword: 'gong alternatives', released: true },
    { key: 'NWD-ART-0009', type: 'articles', title: 'Gong vs Chorus: which call recorder fits you', funnel: 'BOFU', priority: 'P1', live: 2, open: 3, stage: 'Draft 2', stageNo: 4, clock: 'Overdue by 10 days', clockTone: 'bad', url: '/blog/gong-vs-chorus', keyword: 'gong vs chorus', released: true },
    { key: 'NWD-ART-0011', type: 'articles', title: 'Revenue orchestration platforms, explained', funnel: 'MOFU', priority: 'P2', live: 0, open: 1, stage: 'Waiting on client', stageNo: 9, clock: 'Starts when V1 is published', clockTone: 'muted', url: '/blog/revenue-orchestration', keyword: 'revenue orchestration platform', released: true },
    { key: 'NWD-ART-0012', type: 'articles', title: 'How to forecast pipeline with call data', funnel: 'TOFU', priority: 'P3', live: 0, open: 1, stage: 'Research', stageNo: 1, clock: 'Starts when V1 is published', clockTone: 'muted', url: '/blog/forecast-pipeline', keyword: 'pipeline forecasting', released: false },
    { key: 'NWD-ART-0003', type: 'articles', title: 'Call recording laws by US state', funnel: 'TOFU', priority: 'P2', live: 3, open: 0, stage: 'Live', stageNo: 10, clock: '52 days left', clockTone: 'ok', url: '/blog/call-recording-laws', keyword: 'call recording laws', released: true },
    { key: 'NWD-ART-0005', type: 'articles', title: 'Sales coaching software, compared', funnel: 'BOFU', priority: 'P1', live: 2, open: 0, stage: 'Live', stageNo: 10, clock: '18 days left', clockTone: 'ok', url: '/blog/sales-coaching-software', keyword: 'sales coaching software', released: true },
    { key: 'NWD-ART-0014', type: 'articles', title: 'How to run a deal review that works', funnel: 'MOFU', priority: 'P1', live: 0, open: 1, stage: 'Draft 1', stageNo: 4, clock: 'Starts when V1 is published', clockTone: 'muted', url: '/blog/deal-review', keyword: 'deal review', released: false },
    { key: 'NWD-SVC-0001', type: 'service-pages', title: 'Revenue intelligence platform', funnel: 'BOFU', priority: 'P1', live: 2, open: 3, stage: 'Brief', stageNo: 2, clock: '9 days left', clockTone: 'ok', url: '/platform', keyword: 'revenue intelligence platform', released: true },
    { key: 'NWD-LIP-0006', type: 'linkedin', title: 'Three questions I ask in every pipeline review', funnel: 'TOFU', priority: 'P2', live: 0, open: 1, stage: 'Final check', stageNo: 8, clock: 'No scheduled refresh', clockTone: 'muted', url: 'linkedin.com/pulse/pipeline-review', keyword: 'pipeline review', released: false },
    { key: 'NWD-MED-0004', type: 'medium', title: 'Why reps stop updating the CRM', funnel: 'TOFU', priority: 'P3', live: 2, open: 0, stage: 'Live', stageNo: 10, clock: 'Follows its source article', clockTone: 'muted', url: 'medium.com/@northwind/crm-updates', keyword: 'crm adoption', released: true },
    { key: 'NWD-SVC-0002', type: 'service-pages', title: 'Conversation intelligence for sales', funnel: 'BOFU', priority: 'P1', live: 1, open: 0, stage: 'Live', stageNo: 10, clock: '41 days left', clockTone: 'ok', url: '/solutions/conversation-intelligence', keyword: 'conversation intelligence', released: true },
    { key: 'NWD-SVC-0003', type: 'service-pages', title: 'Deal inspection', funnel: 'BOFU', priority: 'P2', live: 0, open: 1, stage: 'Final check', stageNo: 8, clock: 'Starts when V1 is published', clockTone: 'muted', url: '/solutions/deal-inspection', keyword: 'deal inspection software', released: true },
    { key: 'NWD-LIP-0004', type: 'linkedin', title: 'Why your forecast misses by 20 percent', funnel: 'TOFU', priority: 'P3', live: 1, open: 0, stage: 'Live', stageNo: 10, clock: 'No scheduled refresh', clockTone: 'muted', url: 'linkedin.com/pulse/forecast-misses', keyword: 'forecast accuracy', released: true },
    { key: 'NWD-MED-0002', type: 'medium', title: 'What 10,000 sales calls taught us about objections', funnel: 'TOFU', priority: 'P2', live: 1, open: 0, stage: 'Live', stageNo: 10, clock: 'Follows its source article', clockTone: 'muted', url: 'medium.com/@northwind/objections', keyword: 'sales objections', released: true },
  ],
  stages: ['Research', 'Brief', 'Outline', 'Draft 1', 'Draft 2', 'First check', 'Second check', 'Final check', 'Waiting on client', 'Live'],
  teamChecks: [
    { key: 'NWD-ART-0007', v: 2, client: 'NWD', check: 'Second check', round: 1, holder: 'Editors', since: '30/11/2026 09:10' },
    { key: 'BPH-ART-0014', v: 1, client: 'BPH', check: 'Fact check', round: 2, holder: 'Asha Rao', since: '29/11/2026 16:42' },
    { key: 'KSL-SVC-0003', v: 1, client: 'KSL', check: 'Final check', round: 1, holder: 'Final checker', since: '01/12/2026 08:05' },
  ],
  clientReview: [
    { key: 'NWD-ART-0011', v: 1, client: 'NWD', state: 'Waiting on client', waited: '3 days', late: false },
    { key: 'BPH-SVC-0001', v: 2, client: 'BPH', state: 'Waiting on client', waited: '9 days', late: true },
    { key: 'NWD-ART-0009', v: 2, client: 'NWD', state: 'Changes requested', waited: '1 day', late: false },
    { key: 'KSL-ART-0020', v: 1, client: 'KSL', state: 'Approved', waited: 'Done 28/11/2026', late: false },
  ],
  refresh: [
    { key: 'NWD-ART-0009', client: 'NWD', priority: 'P1', due: '21/11/2026', state: 'Overdue' },
    { key: 'KSL-ART-0004', client: 'KSL', priority: 'P2', due: '05/12/2026', state: 'Due soon' },
    { key: 'KSL-ART-0006', client: 'KSL', priority: '', due: '', state: 'Needs a priority' },
  ],
  authors: [
    { name: 'Priya Natarajan', role: 'Head of Revenue', articles: 14 },
    { name: 'Tom Ellery', role: 'Sales Enablement Lead', articles: 9 },
  ],
  categories: [
    { name: 'Sales analytics', subs: ['Forecasting', 'Pipeline'] },
    { name: 'Comparisons', subs: ['Call recorders'] },
  ],
  audit: [
    { when: '01/12/2026 10:42', who: 'Asha Rao', client: 'NWD', action: 'Saved connection', target: 'Webflow connection' },
    { when: '01/12/2026 09:15', who: 'Asha Rao', client: 'BPH', action: 'Changed client visibility', target: 'Draft: Team only' },
    { when: '30/11/2026 18:03', who: 'Dev Malhotra', client: 'KSL', action: 'Published', target: 'KSL-ART-0020 V1' },
  ],
  writerKeys: [
    { name: 'Writer laptop, Dev', created: '02/10/2026', lastUsed: '01/12/2026' },
    { name: 'Research runner', created: '14/09/2026', lastUsed: '30/11/2026' },
  ],
  apiKeys: [
    { name: 'Production', created: '12/11/2026', lastUsed: '30/11/2026', expires: '12/11/2027', status: 'Active' },
    { name: 'Staging', created: '08/09/2026', lastUsed: '28/11/2026', expires: '07/12/2026', status: 'Expires soon' },
    { name: 'Old site', created: '02/03/2026', lastUsed: '14/08/2026', expires: 'Never', status: 'Revoked' },
  ],
  people: [
    { email: 'maya@northwind.example', role: 'Admin', status: 'Member' },
    { email: 'ravi@northwind.example', role: 'Member', status: 'Member' },
    { email: 'lena@northwind.example', role: 'Admin', status: 'Pending' },
  ],
  fileTypes: [
    ['Research answers', 'Client'], ['Research session log', 'Team only', true], ['Intent brief', 'Client'], ['Search results snapshot', 'Client'],
    ['Title and meta options', 'Client'], ['Outline and outline check', 'Client'], ['Draft', 'Client'], ['Review report and scorecard', 'Client'],
    ['Fact check', 'Client'], ['Lint report', 'Team only'], ['Final draft and question bank', 'Client'], ['Schema and metadata', 'Client'],
    ['Final output', 'Client'], ['Format check', 'Team only'], ['Run log', 'Team only', true],
  ],
  standing: [
    { text: 'Never call Gong a "competitor"; say "alternative"', from: 'NWD-ART-0007 V2', added: '18/11/2026', status: 'Active' },
    { text: 'Pricing figures need a source dated this quarter', from: 'NWD-ART-0009 V3', added: '24/11/2026', status: 'Active' },
    { text: 'Use "revenue orchestration" in the first heading', from: 'NWD-ART-0011 V1', added: '02/11/2026', status: 'Retired' },
  ],
};
