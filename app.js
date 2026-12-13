/* edukula company website. Edit the COMPANY block to update legal facts; nothing else needs to change. */
(function () {
  'use strict';

  // ---------- Company facts (fill in as registrations are issued; empty = "To be announced") ----------
  const COMPANY = {
    legalName: 'JAADRUV TRISTONE LLP',
    product: 'edukula',
    entityType: 'Limited Liability Partnership (LLP), India',
    llpin: 'ADC-8003',                       // LLP Identification Number from the Certificate of Incorporation
    incorporated: '30 September 2026',                // e.g. "2026"
    registeredOffice: 'Raichur, Karnataka, India',   // full address once ready
    dpiit: '',                       // DPIIT Startup India recognition number
    startupKarnataka: '',            // Startup Karnataka registration ID
    gst: '',                         // GSTIN
    email: 'Jaak2999@gmail.com',                       // e.g. hello@edukula.in
    phone: '',                       // e.g. +91 ...
    hours: 'Monday to Saturday, 10 am to 6 pm IST',
    team: [
      { name: 'Akhil R Uppalapati', role: 'Founder & Chief Executive Officer', line: 'Vision. Leadership. Transformation.',
        short: 'A purpose-driven entrepreneur with a vision to redefine the intersection of technology, education and human potential. He leads the company\'s strategic direction, corporate development, innovation and long-term growth.',
        bio: [
          'Akhil R Uppalapati is a purpose-driven entrepreneur with a vision to redefine the intersection of technology, education and human potential.',
          'As the Founder and Chief Executive Officer of JAADRUV TRISTONE LLP, he leads the company\'s strategic direction, corporate development, innovation and long-term growth. His entrepreneurial philosophy is centred on identifying emerging opportunities, challenging conventional approaches and transforming ambitious ideas into meaningful solutions.',
          'Through edukula, he envisions a unified AI-powered ecosystem that transforms how individuals learn, innovate and advance professionally.',
          'His leadership approach combines strategic foresight, entrepreneurial ambition and a commitment to creating lasting value. He believes that the true measure of innovation lies not only in technological advancement but also in the opportunities it creates for humanity.',
          'With a global outlook and a purpose-led vision, Akhil aspires to build an enduring organisation that inspires innovation, empowers individuals and contributes to the future of intelligent technology.'
        ],
        quote: 'Leadership is not merely about building a successful enterprise; it is about creating a future that others can believe in.' },
      { name: 'Jagadish Chowdary P Namala', role: 'Co-Founder & Chief Technology Officer', line: 'Intelligence. Innovation. Engineering.',
        short: 'A technology-driven entrepreneur with a vision to transform complex challenges into intelligent, scalable and impactful digital solutions. He leads technology strategy, artificial intelligence, product architecture and engineering.',
        bio: [
          'Jagadish Chowdary P Namala is a technology-driven entrepreneur with a vision to transform complex challenges into intelligent, scalable and impactful digital solutions.',
          'As the Co-Founder and Chief Technology Officer of JAADRUV TRISTONE LLP, he focuses on the company\'s technological strategy, artificial intelligence, product architecture, engineering development and research-driven innovation.',
          'Through edukula, he works towards building an advanced technological ecosystem that seamlessly integrates artificial intelligence, intelligent automation and personalised digital experiences.',
          'His approach to technology is founded on analytical thinking, creative problem-solving, engineering precision and continuous innovation. He believes that powerful technology should be sophisticated in its capabilities yet simple and accessible in its application.',
          'With a commitment to technological excellence, scalability and future-ready innovation, Jagadish aspires to build intelligent systems that transcend conventional limitations and contribute to meaningful digital transformation.'
        ],
        quote: 'The true power of technology lies in transforming the impossible into the achievable.' }
    ]
  };
  const TBA = '<span class="badge">To be announced</span>';
  const v = s => s ? esc(s) : TBA;
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  // ---------- Theme: white by default; the toggle switches to night (black) and saves the choice ----------
  const root = document.documentElement;
  const themeBtn = document.getElementById('themeBtn');
  const SUN = '<svg class="icon" viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';
  const MOON = '<svg class="icon" viewBox="0 0 24 24"><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z"/></svg>';
  const store = {
    get(k) { try { return localStorage.getItem('edukula.' + k); } catch (e) { return null; } },
    set(k, val) { try { if (val === null) localStorage.removeItem('edukula.' + k); else localStorage.setItem('edukula.' + k, val); } catch (e) { /* storage blocked */ } }
  };
  function byClock() { return 'light'; }  // default is always white
  function applyTheme(t) {
    root.setAttribute('data-theme', t);
    themeBtn.innerHTML = t === 'light' ? MOON : SUN;
    themeBtn.setAttribute('aria-label', t === 'light' ? 'Switch to night (black)' : 'Switch to day (white)');
  }
  applyTheme(store.get('theme') || byClock());
  themeBtn.addEventListener('click', () => {
    const next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
    store.set('theme', next); applyTheme(next);
    say(next === 'light' ? 'Day mode: white background' : 'Night mode: black background');
  });
  document.getElementById('themeReset').addEventListener('click', () => { store.set('theme', null); applyTheme(byClock()); say('Back to the white theme'); });

  // ---------- Toast ----------
  const toast = document.getElementById('toast'); let toastTimer;
  function say(msg) { toast.textContent = msg; toast.classList.add('show'); clearTimeout(toastTimer); toastTimer = setTimeout(() => toast.classList.remove('show'), 2200); }

  // ---------- Router on location.hash ----------
  const pages = [...document.querySelectorAll('.page')];
  const nav = document.getElementById('nav');
  const menuBtn = document.getElementById('menuBtn');
  function show() {
    const name = (location.hash || '#home').slice(1);
    const page = pages.find(p => p.dataset.page === name) || pages[0];
    pages.forEach(p => p.classList.toggle('active', p === page));
    nav.querySelectorAll('a').forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + page.dataset.page));
    nav.classList.remove('open'); menuBtn.setAttribute('aria-expanded', 'false');
    window.scrollTo({ top: 0, behavior: 'instant' in window ? 'instant' : 'auto' });
    if (page.dataset.page === 'courses') loadCatalog();
    document.title = page.dataset.page === 'home' ? 'edukula' : 'edukula';
  }
  window.addEventListener('hashchange', show);
  menuBtn.addEventListener('click', () => { const open = nav.classList.toggle('open'); menuBtn.setAttribute('aria-expanded', String(open)); });

  // ---------- Company facts tables ----------
  function factsRows(full) {
    const rows = [
      ['Legal name', esc(COMPANY.legalName)],
      ['Product', esc(COMPANY.product)],
      ['Entity', esc(COMPANY.entityType)],
      ['Registered office', esc(COMPANY.registeredOffice)],
      ['LLPIN', v(COMPANY.llpin)],
      ['Date of incorporation', v(COMPANY.incorporated)],
      ['DPIIT Startup India recognition', v(COMPANY.dpiit)],
      ['Startup Karnataka registration', v(COMPANY.startupKarnataka)]
    ];
    if (full) rows.push(['GSTIN', v(COMPANY.gst)]);
    return rows.map(([k, val]) => `<tr><th>${k}</th><td>${val}</td></tr>`).join('');
  }
  document.getElementById('companyFactsHome').innerHTML = factsRows(false);
  document.getElementById('companyFacts').innerHTML = factsRows(true);
  document.getElementById('contactFacts').innerHTML = [
    ['Email', COMPANY.email ? `<a href="mailto:${esc(COMPANY.email)}">${esc(COMPANY.email)}</a>` : TBA],
    ['Phone', v(COMPANY.phone)],
    ['Hours', esc(COMPANY.hours)],
    ['Office', esc(COMPANY.registeredOffice)]
  ].map(([k, val]) => `<tr><th>${k}</th><td>${val}</td></tr>`).join('');
  const person = (m, full) => `<div class="card soft"><span class="num">${esc(m.line.toUpperCase())}</span><h3>${esc(m.name)}</h3><p><b>${esc(m.role)}</b></p>${full ? m.bio.map(p => `<p>${esc(p)}</p>`).join('') : `<p>${esc(m.short)}</p>`}<p><i>\u201C${esc(m.quote)}\u201D</i></p></div>`;
  document.getElementById('teamBlock').innerHTML = COMPANY.team.map(m => person(m, true)).join('');
  const teamHome = document.getElementById('teamHome');
  if (teamHome) teamHome.innerHTML = COMPANY.team.map(m => person(m, false)).join('');

  // ---------- Contact form and school waitlist ----------
  // Messages are stored in our Supabase database (table "enquiries") when window.EDUKULA_CONFIG
  // (config.js) has the project URL and publishable key. Without it, the form falls back to mail.
  const CFG = window.EDUKULA_CONFIG || {};
  const form = document.getElementById('contactForm');
  const whoSel = form.querySelector('[name="who"]');
  // Links such as "Register your school" carry data-who to pre-select the sender type.
  document.addEventListener('click', e => {
    const a = e.target.closest('a[data-who]');
    if (a) { whoSel.value = a.dataset.who; form.dataset.kind = a.dataset.kind || 'contact'; }
  });
  async function saveEnquiry(rec) {
    if (!CFG.supabaseUrl || !CFG.supabaseKey) throw new Error('no-config');
    const r = await fetch(CFG.supabaseUrl.replace(/\/$/, '') + '/rest/v1/enquiries', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', apikey: CFG.supabaseKey, Authorization: 'Bearer ' + CFG.supabaseKey, Prefer: 'return=minimal' },
      body: JSON.stringify(rec)
    });
    if (!r.ok) throw new Error('http-' + r.status);
  }
  form.addEventListener('submit', async e => {
    e.preventDefault();
    const f = new FormData(e.target);
    const note = document.getElementById('formNote');
    const btn = form.querySelector('button[type="submit"]');
    const who = f.get('who'), name = (f.get('name') || '').trim(), reach = (f.get('reach') || '').trim(), msg = (f.get('msg') || '').trim();
    const kind = who === 'School' ? 'school_waitlist' : (form.dataset.kind || 'contact');
    const body = `I am a ${who}.\nName: ${name}\nReach me at: ${reach}\n\n${msg}`;
    btn.disabled = true; btn.textContent = 'Sending…';
    try {
      await saveEnquiry({ kind, who, name, reach, message: msg, page: location.hash || '#home', user_agent: navigator.userAgent.slice(0, 200) });
      note.innerHTML = kind === 'school_waitlist'
        ? `Thank you, ${esc(name)}. Your school is on the pilot list. We will write to you at <b>${esc(reach)}</b> before pilots open.`
        : `Thank you, ${esc(name)}. We have your message and will reply to <b>${esc(reach)}</b> within two working days.`;
      form.dataset.kind = 'contact';
    } catch (err) {
      if (COMPANY.email) {
        note.innerHTML = `Please send this to <b>${esc(COMPANY.email)}</b>; your mail app should open.<br><br><pre style="white-space:pre-wrap;margin:0">${esc(body)}</pre>`;
        location.href = `mailto:${COMPANY.email}?subject=${encodeURIComponent('edukula enquiry from ' + name)}&body=${encodeURIComponent(body)}`;
      } else {
        note.innerHTML = `Sorry, the message could not be sent right now. Please try again in a minute.`;
      }
    }
    btn.disabled = false; btn.textContent = 'Send';
    note.hidden = false; if (!note.textContent.startsWith('Sorry')) e.target.reset();
  });

  // ---------- Syllabus browser (data/catalog.json, loaded on first visit) ----------
  let CAT = null, META = null, loading = false;
  const BOARD_ORDER = ['CBSE', 'ICSE', 'ISC', 'Karnataka State', 'Karnataka PUC', 'Maharashtra', 'Tamil Nadu', 'Andhra Pradesh', 'Telangana', 'Kerala', 'Uttar Pradesh', 'West Bengal', 'JEE Main', 'JEE Advanced', 'NEET-UG'];
  const LIVE = { 'cbse-05-the-world-around-us-01': 1, 'cbse-06-science-08': 1, 'cbse-07-science-07': 1, 'cbse-09-science-13': 1, 'cbse-10-science-10': 1, 'cisce-icse-08-biology-01': 1, 'cisce-icse-08-biology-06': 1, 'cisce-icse-05-science-03': 1, 'cisce-icse-10-biology-07': 1, 'cisce-icse-10-biology-09': 1, 'cisce-icse-07-biology-06': 1 };
  const $ = id => document.getElementById(id);
  const sel = { board: $('selBoard'), cls: $('selClass'), stream: $('selStream'), subject: $('selSubject') };
  const boardTags = document.getElementById('boardTags');
  boardTags.innerHTML = BOARD_ORDER.map(b => `<span class="tag">${esc(b)}</span>`).join('');

  function loadCatalog() {
    if (CAT || loading) return; loading = true;
    fetch('data/catalog.json').then(r => r.json()).then(j => {
      CAT = j.catalog; META = j.meta; loading = false; initBrowser();
    }).catch(() => { loading = false; $('listTitle').textContent = 'The syllabus could not be loaded. Please reload the page.'; });
  }
  const sortBoards = keys => keys.sort((a, b) => (BOARD_ORDER.indexOf(a) + 1 || 99) - (BOARD_ORDER.indexOf(b) + 1 || 99));
  const sortNum = keys => keys.sort((a, b) => (parseInt(a, 10) || 0) - (parseInt(b, 10) || 0) || a.localeCompare(b));
  function fill(select, items, labelFn) {
    const cur = select.value;
    select.innerHTML = items.map(k => `<option value="${esc(k)}">${esc(labelFn ? labelFn(k) : k)}</option>`).join('');
    if (items.includes(cur)) select.value = cur;
    select.disabled = items.length <= 1;
  }
  function initBrowser() {
    fill(sel.board, sortBoards(Object.keys(CAT)), k => (META.boards && META.boards[k]) || k);
    sel.board.disabled = false;
    sel.board.addEventListener('change', () => { onBoard(); });
    sel.cls.addEventListener('change', () => { onClass(); });
    sel.stream.addEventListener('change', () => { onStream(); });
    sel.subject.addEventListener('change', render);
    onBoard();
  }
  function onBoard() {
    const classes = sortNum(Object.keys(CAT[sel.board.value]));
    fill(sel.cls, classes, k => /^\d+$/.test(k) ? 'Class ' + k : k);
    sel.cls.disabled = false;
    onClass();
  }
  function onClass() {
    const subjects = CAT[sel.board.value][sel.cls.value];
    const streams = [...new Set(Object.values(subjects).map(s => s.s || ''))];
    const list = streams.filter(Boolean).length ? ['All'].concat(streams.filter(Boolean)) : ['All'];
    fill(sel.stream, list);
    onStream();
  }
  function onStream() {
    const subjects = CAT[sel.board.value][sel.cls.value];
    const st = sel.stream.value;
    const names = Object.keys(subjects).filter(n => st === 'All' || !st || (subjects[n].s || '') === st || !subjects[n].s).sort();
    fill(sel.subject, names); sel.subject.disabled = false;
    render();
  }
  function render() {
    const subj = CAT[sel.board.value][sel.cls.value][sel.subject.value];
    const box = $('chapters');
    if (!subj) { box.innerHTML = ''; return; }
    const bname = (META.boards && META.boards[sel.board.value]) || sel.board.value;
    $('listTitle').textContent = `${bname} · ${/^\d+$/.test(sel.cls.value) ? 'Class ' + sel.cls.value : sel.cls.value} · ${sel.subject.value}`;
    $('listCount').textContent = `${subj.c.length} chapters · ${META.year || '2026-27'}${subj.b && subj.b.length ? ' · ' + subj.b.join(', ') : ''}`;
    box.innerHTML = subj.c.map(ch => {
      const [num, title, unit, topics, opt, schoolOnly, id] = ch;
      const live = LIVE[id];
      const meta = [];
      if (unit) meta.push(esc(unit));
      if (opt) meta.push('Optional');
      if (schoolOnly) meta.push('School assessment only');
      return `<div class="chapter"><div class="cn">${esc(num)}</div><div><h4>${esc(title)} ${live ? '<span class="badge live dot" style="margin-left:6px">Pilot lesson live</span>' : '<span class="badge soon" style="margin-left:6px">Lesson coming soon</span>'}</h4>${topics ? `<p>${esc(topics)}</p>` : ''}${meta.length ? `<div class="meta">${meta.map(m => `<span>${m}</span>`).join('')}</div>` : ''}</div></div>`;
    }).join('');
  }

  show();
})();
