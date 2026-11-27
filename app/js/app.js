// Parcours — main application (hash router + pages)
(function () {
  const view = document.getElementById('view');
  const nav = document.getElementById('nav');
  const navToggle = document.getElementById('navToggle');
  const S = () => Store.state;
  const { esc, speakBtn } = Ex;
  const { guides = {}, scenes = {}, listening: guideStories = [], conversation: guideConversations = [] } = window.FRANCOPHONE || {};
  const LEVELS = Store.LEVELS;
  const LEVEL_NAMES = { A1: 'Débutant', A2: 'Élémentaire', B1: 'Intermédiaire', B2: 'Intermédiaire avancé', C1: 'Avancé' };
  const DAILY = { 20: 'Casual · ~10 min', 50: 'Regular · ~20 min', 100: 'Serious · ~40 min', 150: 'Intense · 1 h' };
  const SKILL_LABELS = { vocab: 'Vocabulaire', grammar: 'Grammar', writing: 'Writing', listening: 'Listening', speaking: 'Speaking' };
  const stripHTML = s => String(s).replace(/<[^>]+>/g, '');

  // ---------- helpers ----------
  function toast(msg) {
    const t = document.getElementById('toast');
    t.innerHTML = msg; t.classList.add('show');
    clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove('show'), 2600);
  }
  // Order classes by the one-year programme (content/syllabus.js); classes not in it go last
  const ORDER = (window.SYLLABUS || []).flatMap(w => w.classes.map(c => c[0]));
  const ordIdx = id => { const i = ORDER.indexOf(id); return i < 0 ? 1e6 : i; };
  COURSE.sort((a, b) => ordIdx(a.id) - ordIdx(b.id) || a.id.localeCompare(b.id));
  const weekOf = id => (window.SYLLABUS || []).find(w => w.classes.some(c => c[0] === id));
  const lessonById = id => COURSE.find(l => l.id === id);
  const levelIdx = l => LEVELS.indexOf(l);
  const userLevel = () => S().profile?.level || 'A1';
  const pct = (a, b) => (b ? Math.round((100 * a) / b) : 0);
  const bar = (p, cls = '') => `<div class="bar ${cls}"><i style="width:${Math.min(100, p)}%"></i></div>`;
  const pill = l => `<span class="pill ${l}">${l}</span>`;
  const todayXP = () => S().activity[Store.today()] || 0;
  const goal = () => S().profile?.dailyGoal || 50;
  const byLevelFirst = list => [...list].sort((a, b) => Math.abs(levelIdx(a.level) - levelIdx(userLevel())) - Math.abs(levelIdx(b.level) - levelIdx(userLevel())) || levelIdx(a.level) - levelIdx(b.level));

  function nextLesson() {
    const L = S().lessons, ui = levelIdx(userLevel());
    return COURSE.find(l => !L[l.id]?.completed && levelIdx(l.level) >= ui) || COURSE.find(l => !L[l.id]?.completed);
  }
  function weakTopics() {
    return Object.entries(S().topics)
      .map(([tag, t]) => ({ tag, total: t.right + t.wrong, acc: t.right / Math.max(1, t.right + t.wrong) }))
      .filter(t => t.total >= 3 && t.acc < 0.75).sort((a, b) => a.acc - b.acc);
  }
  function topicName(tag) {
    if (tag.startsWith('conj-')) return 'Conjugation: ' + (Conj.TENSES[tag.slice(5)]?.label || tag);
    const l = COURSE.find(l => l.tags.includes(tag));
    return l ? l.title : tag;
  }
  function pendingHomework() {
    return COURSE.filter(l => S().lessons[l.id]?.completed && S().homework[l.id]?.status !== 'done');
  }
  function addCard(id, front, back, deck, ex) {
    if (S().cards[id]) return false;
    S().cards[id] = SRS.newCard(id, front, back, deck, ex);
    return true;
  }
  function recordAnswer(ex, ok, tag, source) {
    Store.trackTopic(ex.tag || tag, ok);
    if (!ok && ['fill', 'tr', 'mcq'].includes(ex.t)) {
      Store.logMistake({ ex, source });
      const ans = ex.t === 'mcq' ? ex.o[ex.a] : Array.isArray(ex.a) ? ex.a[0] : ex.a;
      const id = 'm:' + stripHTML(ex.q).slice(0, 60);
      addCard(id, stripHTML(ex.q), stripHTML(ans), '⚠️ My mistakes', ex.e ? stripHTML(ex.e) : '');
    }
  }
  function checkLevelUp() {
    const p = S().profile; if (!p) return;
    const lv = p.level, inLevel = COURSE.filter(l => l.level === lv);
    if (inLevel.length && inLevel.every(l => S().lessons[l.id]?.completed) && levelIdx(lv) < LEVELS.length - 1) {
      p.level = LEVELS[levelIdx(lv) + 1];
      setTimeout(() => toast(`🎉 Félicitations ! You reached level <b>${p.level}</b>`), 600);
    }
  }
  function updateBadges() {
    const due = SRS.due(S().cards).length, hw = pendingHomework().length;
    document.getElementById('cardBadge').textContent = due || '';
    document.getElementById('hwBadge').textContent = hw || '';
  }
  function resultCard(score, xp, extra = '') {
    const msg = score >= 90 ? 'Excellent !' : score >= 70 ? 'Bien joué !' : score >= 50 ? 'Pas mal, continue !' : 'Courage — try it again!';
    return `<div class="card center"><div class="eyebrow">Result</div><div class="stat"><div class="num">${score}%</div></div>
      <h2 style="margin-top:.3em">${msg}</h2><p class="muted">+${xp} XP</p>${extra}</div>`;
  }

  // ---------- Router ----------
  navToggle?.addEventListener('click', () => {
    navToggle.setAttribute('aria-expanded', navToggle.getAttribute('aria-expanded') !== 'true');
  });
  document.addEventListener('click', e => {
    if (navToggle?.getAttribute('aria-expanded') !== 'true') return;
    if (!nav.contains(e.target) || e.target.closest('a')) {
      navToggle.setAttribute('aria-expanded', 'false');
      if (nav.contains(e.target)) navToggle.focus();
    }
  });
  nav.addEventListener('keydown', e => {
    if (e.key === 'Escape' && navToggle?.getAttribute('aria-expanded') === 'true') {
      navToggle.setAttribute('aria-expanded', 'false');
      navToggle.focus();
    }
  });

  const routes = [
    [/^$/, dashboard], [/^welcome$/, welcome], [/^placement$/, placement],
    [/^course$/, course], [/^lesson\/([\w-]+)$/, lesson], [/^guides(?:\/([\w-]+))?$/, guidesPage],
    [/^homework$/, homeworkList], [/^homework\/([\w-]+)$/, homework],
    [/^cards$/, cards], [/^cards\/review(?:\/(.+))?$/, review],
    [/^vocab$/, vocabList], [/^vocab\/([\w-]+)$/, vocabTheme],
    [/^writing$/, writingList], [/^writing\/([\w-]+)$/, writingTask],
    [/^listening$/, listeningList], [/^listening\/([\w-]+)$/, listeningItem],
    [/^speaking$/, speakingList], [/^speaking\/p\/([\w-]+)$/, speakingDrill], [/^speaking\/c\/([\w-]+)$/, speakingConvo], [/^speaking\/read$/, speakingRead],
    [/^practice$/, practice], [/^profile$/, profile], [/^sync$/, syncPage],
  ];
  function route() {
    if ('speechSynthesis' in window) speechSynthesis.cancel();
    const path = decodeURIComponent(location.hash.replace(/^#\/?/, ''));
    if (/access_token=|error_description=|type=recovery/.test(path)) return; // handled at boot
    if (!S().profile && !/^(welcome|placement|sync|guides)(\/|$)/.test(path)) { location.hash = '#/welcome'; return; }
    const seg = path.split('/')[0] || 'dashboard';
    const navKey = { lesson: 'course', guides: 'course', '': 'dashboard' }[seg] ?? seg;
    navToggle?.setAttribute('aria-expanded', 'false');
    nav.querySelectorAll('[data-nav]').forEach(a => {
      if (a.dataset.nav === navKey) a.setAttribute('aria-current', 'page');
      else a.removeAttribute('aria-current');
    });
    for (const [re, fn] of routes) {
      const m = path.match(re);
      if (m) { fn(...m.slice(1).map(x => x && decodeURIComponent(x))); updateBadges(); view.focus({ preventScroll: true }); window.scrollTo(0, 0); return; }
    }
    view.innerHTML = `<div class="empty">Page not found. <a href="#/">Go home</a></div>`;
  }

  // =====================================================================
  // ONBOARDING & PLACEMENT
  // =====================================================================
  function welcome() {
    const p = S().profile || {};
    const sel = { goals: new Set(p.goals || []), interests: new Set(p.interests || []) };
    view.innerHTML = `
      <div class="card hero" style="max-width:720px">
        ${Sync.configured && !Sync.user && !S().profile ? `<div class="feedback ok" style="margin:0 0 16px">Already using Parcours on another device? <a href="#/sync"><b>Sign in to sync your progress →</b></a></div>` : ''}
        <div class="eyebrow">Bienvenue</div>
        <h1>Let's build your French path</h1>
        <p class="muted">A few questions so Parcours can personalize your classes, vocabulary and daily plan. You can change everything later in Profile.</p>
        <form id="wf">
          <label class="field"><span>What should I call you?</span><input class="input" name="name" required value="${esc(p.name || '')}" placeholder="Prénom"></label>
          <div class="field"><span style="font-weight:600;font-size:.92rem">Why are you learning French?</span>
            <div class="choices mt" id="goals">${EXTRAS.goals.map(g => `<span class="choice ${sel.goals.has(g.id) ? 'on' : ''}" data-v="${g.id}">${g.label}</span>`).join('')}</div></div>
          <div class="field mt"><span style="font-weight:600;font-size:.92rem">What are you into? (for vocabulary & topics)</span>
            <div class="choices mt" id="interests">${EXTRAS.interests.map(i => `<span class="choice ${sel.interests.has(i) ? 'on' : ''}" data-v="${i}">${i}</span>`).join('')}</div></div>
          <label class="field mt"><span>Daily goal</span><select class="input" name="dailyGoal">${Object.entries(DAILY).map(([v, l]) => `<option value="${v}" ${+v === (p.dailyGoal || 50) ? 'selected' : ''}>${l} (${v} XP)</option>`).join('')}</select></label>
          <div class="field"><span style="font-weight:600;font-size:.92rem">Your current level</span>
            <select class="input" name="level">
              <option value="test">I'm not sure — give me a placement test (5 min)</option>
              ${LEVELS.map(l => `<option value="${l}" ${p.level === l ? 'selected' : ''}>${l} — ${LEVEL_NAMES[l]}${l === 'A1' ? ' (complete beginner)' : ''}</option>`).join('')}
            </select></div>
          <div class="row mt"><button class="btn primary">Continue →</button>
            ${Object.keys(guides).length ? '<a class="small" href="#/guides">Meet the guides</a>' : ''}</div>
        </form>
      </div>`;
    ['goals', 'interests'].forEach(k => view.querySelectorAll(`#${k} .choice`).forEach(c => c.onclick = () => {
      c.classList.toggle('on'); sel[k].has(c.dataset.v) ? sel[k].delete(c.dataset.v) : sel[k].add(c.dataset.v);
    }));
    view.querySelector('#wf').onsubmit = e => {
      e.preventDefault();
      const f = new FormData(e.target);
      const lv = f.get('level');
      S().profile = {
        ...p, name: f.get('name').trim(), goals: [...sel.goals], interests: [...sel.interests],
        dailyGoal: +f.get('dailyGoal'), level: lv === 'test' ? 'A1' : lv, createdAt: p.createdAt || new Date().toISOString(),
      };
      Store.save();
      location.hash = lv === 'test' ? '#/placement' : '#/';
    };
  }

  function placement() {
    const qs = EXTRAS.placement;
    view.innerHTML = `<h1>Placement test</h1><p class="muted">${qs.length} questions from A1 to C1. Don't guess wildly — it's fine to stop being sure!</p><div class="card" id="pt"></div>`;
    Ex.run(view.querySelector('#pt'), qs, {
      title: 'Placement',
      onDone(score, res) {
        let level = 'A1';
        for (const L of LEVELS) {
          const idx = qs.map((q, i) => (q.level === L ? i : -1)).filter(i => i >= 0);
          if (pct(idx.filter(i => res[i]).length, idx.length) >= 75) level = L; else break;
        }
        // Start at the level just above what you've mastered
        const start = levelIdx(level) === 0 && pct(res.filter(Boolean).length, qs.length) < 25 ? 'A1' : LEVELS[Math.min(levelIdx(level) + (res.filter(Boolean).length > 3 ? 1 : 0), LEVELS.length - 1)];
        if (!S().profile) S().profile = { name: 'Ami', goals: [], interests: [], dailyGoal: 50 };
        S().profile.level = start; S().profile.placement = { score, date: Store.today() };
        Store.addXP(20, 'grammar'); Store.save();
        view.querySelector('#pt').innerHTML = resultCard(score, 20, `<p>Your recommended starting level: ${pill(start)} <b>${LEVEL_NAMES[start]}</b></p>
          <p class="muted small">Earlier levels stay open for review.</p><a class="btn primary" href="#/">Go to my dashboard →</a>`);
      },
    });
  }

  // =====================================================================
  // DASHBOARD
  // =====================================================================
  function dailyGuide(st) {
    if (!guideStories.length) return '';
    const level = levelIdx(userLevel());
    const nearby = guideStories.filter(story => [level, level - 1].includes(levelIdx(story.level)));
    const pool = nearby.length ? nearby : byLevelFirst(guideStories);
    const day = Date.parse(`${Store.today()}T00:00:00Z`) / 864e5;
    const story = pool[day % pool.length];
    const guide = guides[story.guide];
    const conversation = st.listening[story.id] && guideConversations.find(item => item.guide === story.guide);
    const activity = conversation || story;
    const url = conversation ? `#/speaking/c/${activity.id}` : `#/listening/${activity.id}`;
    return `<a class="list-item daily-guide" href="${url}">
      ${guidePortrait(guide)}
      <div class="grow"><b lang="fr">${esc(activity.title)}</b><div class="small muted">
        ${conversation ? 'Talk with' : 'Listen to'} ${esc(guide.name)}
      </div></div>
    </a>`;
  }

  function dashboard() {
    const st = S(), p = st.profile, due = SRS.due(st.cards), next = nextLesson(), hw = pendingHomework(), weak = weakTopics();
    const hour = new Date().getHours(), hello = hour < 18 ? 'Bonjour' : 'Bonsoir';
    const goalsPool = (p.goals.length ? p.goals : ['travel']).flatMap(g => EXTRAS.phrases[g] || []);
    const dayN = Math.floor(Date.now() / 864e5);
    const phrase = goalsPool[dayN % goalsPool.length];
    const days = [...Array(7)].map((_, i) => { const d = new Date(); d.setDate(d.getDate() - (6 - i)); return d; });
    const maxXP = Math.max(goal(), ...days.map(d => st.activity[Store.today(d)] || 0));
    const lvlLessons = COURSE.filter(l => l.level === p.level), lvlDone = lvlLessons.filter(l => st.lessons[l.id]?.completed).length;
    const skills = Object.entries(st.skills);
    const weakestSkill = [...skills].sort((a, b) => a[1] - b[1])[0][0];
    const skillLink = { vocab: '#/vocab', grammar: '#/practice', writing: '#/writing', listening: '#/listening', speaking: '#/speaking' };
    const themes = VOCAB.filter(t => t.interests.some(i => p.interests.includes(i)) && !st.vocab[t.id]?.best);
    const maxSkill = Math.max(10, ...skills.map(s => s[1]));

    view.innerHTML = `
      <div class="poster"><span class="shape sh1"></span><span class="shape sh2"></span><span class="shape sh3"></span>
        <div class="poster-copy"><div class="eyebrow">${new Date().toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' })}</div>
        <h1>${hello}, ${esc(p.name)}&nbsp;!</h1>
        <div class="sub">${(() => { const w = next && weekOf(next.id); return w ? `Week ${w.week} of ${SYLLABUS.length} · ${esc(w.theme)} — ${esc(w.goal)}` : 'Programme complete. Chapeau !'; })()}</div></div>
        <span class="lvl">${p.level}</span>
      </div>

      <div class="grid g4 mt">
        <div class="card stat"><div class="eyebrow">Streak</div><div class="num">${st.streak.last === Store.today() || st.streak.last === Store.today(new Date(Date.now() - 864e5)) ? st.streak.count : 0}</div><div class="muted small">best ${st.streak.best || 0} days</div></div>
        <div class="card stat"><div class="eyebrow">Today</div><div class="num">${todayXP()}<span class="muted" style="font-size:1rem"> / ${goal()} XP</span></div>${bar(pct(todayXP(), goal()), todayXP() >= goal() ? 'green' : '')}</div>
        <div class="card stat"><div class="eyebrow">Cards due</div><div class="num">${due.length}</div><div class="muted small">${Object.keys(st.cards).length} cards total</div></div>
        <div class="card stat"><div class="eyebrow">Total XP</div><div class="num">${st.xp}</div><div class="muted small">${Object.values(st.lessons).filter(l => l.completed).length}/${SYLLABUS.reduce((s, w) => s + w.classes.length, 0)} classes</div></div>
      </div>

      <h2>Today's plan</h2>
      <div class="card">
        ${next ? `<a class="list-item" href="#/lesson/${next.id}"><span class="num-dot">▶</span><div class="grow"><div class="title"><b>Next class:</b> ${esc(next.title)}</div><div class="muted small">${next.level} · ${next.minutes} min · ${esc(next.fr)}</div></div>${pill(next.level)}</a>` : `<div class="list-item"><span class="num-dot done">✓</span><div class="grow">You finished every class. Chapeau ! Keep practising skills below.</div></div>`}
        ${due.length ? `<a class="list-item" href="#/cards/review"><span class="num-dot">❐</span><div class="grow"><div class="title"><b>Review ${due.length} flashcard${due.length > 1 ? 's' : ''}</b></div><div class="muted small">Spaced repetition keeps words in long-term memory</div></div></a>` : ''}
        ${hw.length ? `<a class="list-item" href="#/homework/${hw[0].id}"><span class="num-dot">✎</span><div class="grow"><div class="title"><b>Homework:</b> ${esc(hw[0].title)}</div><div class="muted small">${hw.length} assignment${hw.length > 1 ? 's' : ''} waiting</div></div><span class="pill todo">to do</span></a>` : ''}
        <a class="list-item" href="${skillLink[weakestSkill]}"><span class="num-dot">★</span><div class="grow"><div class="title"><b>Balance your skills:</b> ${SKILL_LABELS[weakestSkill]}</div><div class="muted small">Your least practised skill — a short session helps a lot</div></div></a>
        ${weak[0] ? `<a class="list-item" href="#/practice"><span class="num-dot">!</span><div class="grow"><div class="title"><b>Weak spot:</b> ${esc(topicName(weak[0].tag))}</div><div class="muted small">${Math.round(weak[0].acc * 100)}% accuracy — review your mistakes</div></div></a>` : ''}
        ${dailyGuide(st)}
        ${themes[0] ? `<a class="list-item" href="#/vocab/${themes[0].id}"><span class="num-dot">${themes[0].icon}</span><div class="grow"><div class="title"><b>For you:</b> ${esc(themes[0].fr)}</div><div class="muted small">Vocabulary matched to your interests</div></div>${pill(themes[0].level)}</a>` : ''}
      </div>

      <div class="grid g2 mt2">
        <div class="card"><div class="eyebrow">Phrase du jour</div>
          <p class="fr" style="font-size:1.3rem;margin:.5em 0">${esc(phrase[0])} ${speakBtn(phrase[0])}</p><p class="muted">${esc(phrase[1])}</p>
          <button class="btn small" id="addPhrase">+ Add to my cards</button></div>
        <div class="card"><div class="eyebrow">Last 7 days</div>
          <div class="week mt">${days.map(d => { const x = st.activity[Store.today(d)] || 0; return `<div title="${x} XP"><b class="${x >= goal() ? 'goal' : ''}" style="height:${pct(x, maxXP)}%"></b><span>${d.toLocaleDateString('fr-FR', { weekday: 'narrow' })}</span></div>`; }).join('')}</div></div>
      </div>

      <div class="grid g2 mt">
        <div class="card"><div class="eyebrow">Level ${p.level} — ${LEVEL_NAMES[p.level]}</div>
          <p class="mt">${lvlDone} of ${lvlLessons.length} classes completed</p>${bar(pct(lvlDone, lvlLessons.length))}
          <div class="mt small muted">${LEVELS.map(l => { const ls = COURSE.filter(x => x.level === l); const d = ls.filter(x => st.lessons[x.id]?.completed).length; return `${l}: ${d}/${ls.length}`; }).join(' · ')}</div></div>
        <div class="card"><div class="eyebrow">Skills</div>
          ${skills.map(([k, v]) => `<div class="row mt" style="gap:12px"><span style="width:96px" class="small">${SKILL_LABELS[k]}</span><div style="flex:1">${bar(pct(v, maxSkill))}</div><span class="small muted" style="width:52px;text-align:right">${v} XP</span></div>`).join('')}</div>
      </div>`;
    view.querySelector('#addPhrase').onclick = () => {
      toast(addCard('p:' + phrase[0], phrase[0], phrase[1], '💬 Useful phrases') ? 'Added to your cards ✓' : 'Already in your cards');
      Store.save(); updateBadges();
    };
  }

  // =====================================================================
  // CLASSES
  // =====================================================================
  function course() {
    const st = S(), next = nextLesson();
    const total = SYLLABUS.reduce((s, w) => s + w.classes.length, 0);
    const curWeek = next ? weekOf(next.id)?.week : SYLLABUS.length;
    view.innerHTML = `<div class="page-head"><div class="eyebrow">Programme · 1 year · A1 → C1</div><h1>Classes</h1>
      <p class="muted">${SYLLABUS.length} weeks · ${total} classes · 4 per week. Each class: lesson, vocabulary, practice and homework. ${COURSE.length} of ${total} are written so far — the rest are marked <span class="pill soon">soon</span>.</p>
      ${Object.keys(guides).length ? '<a class="btn small" href="#/guides">Meet the guides →</a>' : ''}</div>
      <div class="level-jump">${LEVELS.map(L => `<a href="#" data-jump="${L}" class="pill ${L}">${L}</a>`).join('')}</div>
      ${LEVELS.map(L => {
        const weeks = SYLLABUS.filter(w => w.level === L);
        const ids = weeks.flatMap(w => w.classes.map(c => c[0])), done = ids.filter(id => st.lessons[id]?.completed).length;
        return `<section class="level-block" id="lv-${L}"><div class="level-head"><span class="level-tag ${L}">${L}</span><div><h2>${LEVEL_NAMES[L]}</h2>
          <div class="small muted">Weeks ${weeks[0].week}–${weeks[weeks.length - 1].week} · ${done}/${ids.length} classes done</div></div><div class="grow">${bar(pct(done, ids.length))}</div></div>
          ${weeks.map(w => `<div class="week-card ${w.week === curWeek ? 'current' : ''}">
            <div class="week-num"><small>Week</small>${w.week}</div>
            <div class="week-body"><div class="week-title"><b>${esc(w.theme)}</b> <span class="muted">· ${esc(w.en)}</span></div><div class="small muted">${esc(w.goal)}</div>
            <div class="week-classes">${w.classes.map(([id, title], i) => {
              const l = lessonById(id), r = st.lessons[id], hw = st.homework[id];
              if (!l) return `<div class="class-row soon"><span class="num-dot">${i + 1}</span><div class="grow">${esc(title)}</div><span class="pill soon">soon</span></div>`;
              return `<a class="class-row" href="#/lesson/${id}"><span class="num-dot ${r?.completed ? 'done' : ''}">${r?.completed ? '✓' : i + 1}</span>
                <div class="grow"><b>${esc(l.title)}</b> ${next && next.id === id ? '<span class="pill todo">next</span>' : ''}<div class="muted small">${esc(l.fr)} · ${l.minutes} min${r?.completed ? ` · best ${r.score}%` : ''}</div></div>
                ${r?.completed ? (hw?.status === 'done' ? '<span class="pill done">hw ✓</span>' : '<span class="pill todo">hw</span>') : ''}</a>`;
            }).join('')}</div></div></div>`).join('')}</section>`;
      }).join('')}`;
    view.querySelectorAll('[data-jump]').forEach(a => a.onclick = e => { e.preventDefault(); document.getElementById('lv-' + a.dataset.jump).scrollIntoView({ behavior: 'smooth' }); });
    const cur = view.querySelector('.week-card.current');
    if (cur && curWeek > 1) setTimeout(() => cur.scrollIntoView({ block: 'center' }), 50);
  }

  function guidePortrait(guide) {
    const x = (guide.tile % 3) * 50, y = Math.floor(guide.tile / 3) * 50;
    return `<span class="guide-portrait" aria-hidden="true" style="--portrait-x:${x}%;--portrait-y:${y}%"></span>`;
  }

  function guidesPage(id) {
    const guide = guides[id];
    if (!guide) {
      view.innerHTML = `<a href="#/course" class="small">← Classes</a>
        <div class="page-head mt"><h1>Meet the guides</h1><p class="muted">These fictional characters bring real places, people and traditions into your French lessons.</p></div>
        <div class="grid g3">${Object.entries(guides).map(([key, person]) => `
          <a class="card guide-tile" href="#/guides/${key}">
            ${guidePortrait(person)}<span><strong>${esc(person.name)}</strong><span class="small muted">${esc(person.place)} · ${esc(person.role)}</span></span>
          </a>`).join('')}</div>`;
      return;
    }

    const lessons = COURSE.filter(l => scenes[l.id]?.guide === id);
    view.innerHTML = `<a href="#/guides" class="small">← All guides</a>
      <div class="card guide-profile mt">
        <div class="guide-heading">${guidePortrait(guide)}
          <div><p class="eyebrow">${esc(guide.place)} · ${esc(guide.role)}</p><h1>${esc(guide.name)}</h1></div>
        </div>
        <p class="mt">${esc(guide.bio)}</p>
        <div class="row profile-practice">
          <a class="btn primary" href="#/listening/guide-${id}">Listen to ${esc(guide.name.split(' ')[0])}</a>
          <a class="btn" href="#/speaking/c/guide-${id}">Talk with ${esc(guide.name.split(' ')[0])}</a>
        </div>
      </div>
      <h2>Lessons with ${esc(guide.name.split(' ')[0])}</h2>
      <div class="card">${lessons.map(l => `<a class="list-item" href="#/lesson/${esc(l.id)}">
        ${pill(l.level)}<div class="grow"><b>${esc(scenes[l.id].title)}</b><div class="small muted">${esc(l.title)}</div></div>
      </a>`).join('')}</div>
      <h2>Explore the references</h2>
      <ul class="guide-sources">${guide.sources.map(([label, url]) => `<li><a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(label)}</a></li>`).join('')}</ul>`;
  }

  function renderCultureScene(root, scene) {
    const guide = guides[scene.guide];
    const { q, o, a, e } = scene.check;
    root.innerHTML = `<div class="guide-heading">${guidePortrait(guide)}<div>
        <p class="small muted"><a href="#/guides/${scene.guide}">${esc(guide.name)}</a> · ${esc(guide.place)}</p>
        <h2 lang="fr">${esc(scene.title)}</h2>
      </div></div>
      <div class="guide-quote">
        <blockquote class="fr" lang="fr">${esc(scene.line)}</blockquote>
        ${speakBtn(scene.line, 'Listen to the French dialogue', guide.voice)}
      </div>
      <details class="guide-details"><summary>English translation</summary><p>${esc(scene.translation)}</p></details>
      <details class="guide-details"><summary>Quick check</summary>
        <p>${esc(q)}</p>
        <div class="options" role="group" aria-label="Answer choices">${o.map((answer, i) => `<button type="button" class="opt" data-choice="${i}" aria-pressed="false">${esc(answer)}</button>`).join('')}</div>
        <div class="guide-feedback" role="status"></div>
      </details>`;

    const options = root.querySelectorAll('[data-choice]');
    const feedback = root.querySelector('[role="status"]');
    options.forEach(option => option.onclick = () => {
      const correct = Number(option.dataset.choice) === a;
      options.forEach(other => {
        other.setAttribute('aria-pressed', other === option);
        other.classList.toggle('right', other === option && correct);
        other.classList.toggle('wrong', other === option && !correct);
      });
      feedback.className = `guide-feedback feedback ${correct ? 'ok' : 'near'}`;
      feedback.textContent = correct ? e : 'Try again. Listen to the dialogue or open the translation for a hint.';
    });
  }

  function lesson(id) {
    const l = lessonById(id);
    if (!l) { view.innerHTML = '<div class="empty">Class not found.</div>'; return; }
    const r = S().lessons[id];
    const idx = COURSE.indexOf(l), prev = COURSE[idx - 1], nxt = COURSE[idx + 1];
    view.innerHTML = `
      <a href="#/course" class="small">← All classes</a>
      <div class="row spread mt"><div><div class="eyebrow">${l.level} · ${(() => { const w = weekOf(id); return w ? `Week ${w.week} · ${esc(w.theme)} · Class ${w.classes.findIndex(c => c[0] === id) + 1}` : 'Extra class'; })()} · ${l.minutes} min</div><h1>${esc(l.title)}</h1><p class="fr muted" style="margin:0">${esc(l.fr)}</p></div>
      ${r?.completed ? `<span class="pill done">Completed · ${r.score}%</span>` : ''}</div>
      <div class="tabs"><button data-tab="learn" class="active">1 · Lesson</button><button data-tab="vocab">2 · Vocabulary</button><button data-tab="practice">3 · Practice</button><button data-tab="hw">4 · Homework</button></div>
      <div id="tab"></div>
      <div class="row spread mt2">${prev ? `<a class="btn" href="#/lesson/${prev.id}">← ${esc(prev.title)}</a>` : '<span></span>'}${nxt ? `<a class="btn" href="#/lesson/${nxt.id}">${esc(nxt.title)} →</a>` : ''}</div>`;
    const tab = view.querySelector('#tab');
    const tabs = {
      learn() {
        const scene = scenes[id];
        tab.innerHTML = `${scene ? '<section class="card culture-card" aria-label="French in context"></section>' : ''}
          <div class="card lesson-body">${l.body}</div><div class="row mt"><button class="btn primary" data-go="vocab">Next: vocabulary →</button></div>`;
        if (scene) renderCultureScene(tab.querySelector('.culture-card'), scene);
        // add 🔊 to examples
        tab.querySelectorAll('.ex').forEach(e => { const fr = e.childNodes[0]?.textContent?.trim(); if (fr) e.insertAdjacentHTML('afterbegin', speakBtn(fr) + ' '); });
      },
      vocab() {
        tab.innerHTML = `<div class="vocab">${l.vocab.map(([fr, en]) => `<div class="v">${speakBtn(fr)}<div><b>${esc(fr)}</b><div class="muted small">${esc(en)}</div></div></div>`).join('')}</div>
          <p class="muted small mt">These words are added to your flashcards when you complete the practice.</p>
          <div class="row mt"><button class="btn" id="addV">+ Add to cards now</button><button class="btn primary" data-go="practice">Next: practice →</button></div>`;
        tab.querySelector('#addV').onclick = () => { const n = addLessonCards(l); Store.save(); updateBadges(); toast(n ? `${n} cards added ✓` : 'Already in your cards'); };
      },
      practice() {
        tab.innerHTML = '<div class="card" id="ex"></div>';
        Ex.run(tab.querySelector('#ex'), l.practice, {
          title: 'Practice',
          onAnswer: (ex, ok) => recordAnswer(ex, ok, l.tags[0], l.id),
          onDone(score) {
            const first = !S().lessons[id]?.completed;
            const xp = (first ? 15 : 5) + Math.round(score / 10);
            const prevR = S().lessons[id] || { attempts: 0, score: 0 };
            S().lessons[id] = { completed: true, score: Math.max(prevR.score, score), attempts: prevR.attempts + 1, completedAt: prevR.completedAt || new Date().toISOString() };
            if (!S().homework[id]) S().homework[id] = { status: 'assigned', assignedAt: new Date().toISOString() };
            const n = addLessonCards(l);
            Store.addXP(xp, 'grammar'); checkLevelUp(); Store.save(); updateBadges();
            tab.innerHTML = resultCard(score, xp, `<p>${n ? `${n} new flashcards added. ` : ''}Your homework is ready.</p>
              <div class="row" style="justify-content:center"><button class="btn" data-go="practice">Retry</button><a class="btn primary" href="#/homework/${id}">Do the homework →</a></div>`);
            wireGo();
          },
        });
      },
      hw() {
        const h = S().homework[id];
        tab.innerHTML = `<div class="card"><h3>Homework</h3><p>${l.homework.exercises.length} exercises + a writing task (${l.homework.writing.min}+ words).</p>
          <p class="muted">${esc(l.homework.writing.prompt)}</p>
          <p>Status: ${h?.status === 'done' ? `<span class="pill done">done · ${h.score}%</span>` : h ? '<span class="pill todo">assigned</span>' : '<span class="pill">unlocks after practice</span>'}</p>
          <a class="btn primary" href="#/homework/${id}">Open homework →</a></div>`;
      },
    };
    function wireGo() { view.querySelectorAll('[data-go]').forEach(b => b.onclick = () => show(b.dataset.go)); }
    function show(name) {
      view.querySelectorAll('.tabs button').forEach(b => b.classList.toggle('active', b.dataset.tab === name));
      tabs[name](); wireGo();
    }
    view.querySelectorAll('.tabs button').forEach(b => b.onclick = () => show(b.dataset.tab));
    show('learn');
  }
  function addLessonCards(l) {
    let n = 0;
    l.vocab.forEach(([fr, en, ex], i) => { if (addCard(`l:${l.id}:${i}`, fr, en, `${l.level} · ${l.title}`, ex)) n++; });
    return n;
  }

  // =====================================================================
  // HOMEWORK
  // =====================================================================
  function homeworkList() {
    const st = S();
    const assigned = COURSE.filter(l => st.homework[l.id]);
    const pending = assigned.filter(l => st.homework[l.id].status !== 'done'), done = assigned.filter(l => st.homework[l.id].status === 'done');
    const row = l => { const h = st.homework[l.id]; return `<a class="list-item" href="#/homework/${l.id}"><span class="num-dot ${h.status === 'done' ? 'done' : ''}">${h.status === 'done' ? '✓' : '✎'}</span>
      <div class="grow"><div class="title"><b>${esc(l.title)}</b></div><div class="muted small">${l.level} · ${l.homework.exercises.length} exercises + writing${h.status === 'done' ? ` · ${h.score}% · ${new Date(h.submittedAt).toLocaleDateString()}` : h.draft ? ' · draft saved' : ''}</div></div>${pill(l.level)}</a>`; };
    view.innerHTML = `<h1>Homework</h1><p class="muted">Homework is assigned when you finish a class's practice. It combines exercises with a writing task that's saved in your portfolio.</p>
      <h2>To do (${pending.length})</h2><div class="card">${pending.length ? pending.map(row).join('') : '<div class="empty">Nothing pending. Finish a class to get new homework!</div>'}</div>
      ${done.length ? `<h2>Completed (${done.length})</h2><div class="card">${done.map(row).join('')}</div>` : ''}`;
  }

  function homework(id) {
    const l = lessonById(id);
    if (!l) return;
    const st = S(), h = st.homework[id] || (st.homework[id] = { status: 'assigned', assignedAt: new Date().toISOString() });
    view.innerHTML = `<a href="#/homework" class="small">← Homework</a><div class="eyebrow mt">${l.level} · Homework</div><h1>${esc(l.title)}</h1>
      ${h.status === 'done' ? `<div class="feedback ok">Submitted on ${new Date(h.submittedAt).toLocaleDateString()} · Score ${h.score}%. You can redo it anytime.</div>` : ''}
      <h2>Part 1 · Exercises</h2><div class="card" id="hwEx"></div>
      <h2>Part 2 · Writing</h2><div class="card" id="hwW"></div>`;
    let exScore = h.exScore ?? null;
    const exBox = view.querySelector('#hwEx');
    function startEx() {
      Ex.run(exBox, l.homework.exercises, {
        title: 'Homework',
        onAnswer: (ex, ok) => recordAnswer(ex, ok, l.tags[0], 'hw:' + id),
        onDone(score) {
          exScore = score; h.exScore = score; Store.addXP(10 + Math.round(score / 10), 'grammar'); Store.save();
          exBox.innerHTML = `<div class="feedback ${score >= 70 ? 'ok' : 'near'}"><b>Exercises: ${score}%</b> — now finish the writing task below.</div><button class="btn small mt" id="redo">Redo exercises</button>`;
          exBox.querySelector('#redo').onclick = startEx;
        },
      });
    }
    if (exScore !== null && h.status !== 'done') {
      exBox.innerHTML = `<div class="feedback ok"><b>Exercises done: ${exScore}%</b></div><button class="btn small mt" id="redo">Redo exercises</button>`;
      exBox.querySelector('#redo').onclick = startEx;
    } else startEx();

    writingEditor(view.querySelector('#hwW'), {
      ...l.homework.writing, level: l.level, draft: h.draft, done: h.status === 'done' ? h.writing : null,
      onDraft(t) { h.draft = t; Store.save(); },
      onSubmit(text, checks, analysis) {
        const writingScore = pct(checks.filter(Boolean).length, checks.length);
        const score = Math.round(((exScore ?? 0) + writingScore) / 2);
        Object.assign(h, { status: 'done', writing: text, checks, score, submittedAt: new Date().toISOString(), words: analysis.words });
        delete h.draft;
        S().writing.unshift({ id: 'hw-' + id + '-' + Date.now(), title: l.title, level: l.level, text, words: analysis.words, date: new Date().toISOString(), source: 'homework' });
        Store.addXP(20 + Math.min(30, Math.round(analysis.words / 4)), 'writing'); Store.save(); updateBadges();
        toast(`Homework submitted ✓ · ${score}%`);
      },
    });
  }

  // =====================================================================
  // WRITING (editor + analysis shared with homework)
  // =====================================================================
  // JS \b ignores accented letters (é, à…): rebuild each regex with a Unicode-aware word boundary
  const UB = "(?:(?<![\\p{L}\\d])(?=[\\p{L}\\d])|(?<=[\\p{L}\\d])(?![\\p{L}\\d]))";
  const U = re => new RegExp(re.source.replace(/\\b/g, UB), 'u');

  function analyze(text) {
    const lower = ' ' + text.toLowerCase().replace(/[’]/g, "'").replace(/\s+/g, ' ') + ' ';
    const words = text.match(/[\p{L}'’-]+/gu) || [];
    const unique = new Set(words.map(w => w.toLowerCase())).size;
    const sentences = text.split(/[.!?…]+/).filter(s => s.trim().length > 1).length;
    const CONN = ["d'abord", 'ensuite', 'puis', 'enfin', 'mais', 'cependant', 'pourtant', 'en revanche', 'néanmoins', 'donc', 'alors', 'parce que', 'car', 'puisque', 'grâce à', 'à cause de', 'par conséquent', 'bien que', 'même si', 'malgré', 'de plus', 'par ailleurs', 'en effet', 'toutefois', 'ainsi', 'en conclusion', 'bref', "d'ailleurs", 'certes', 'pendant que', 'quand', 'si bien que', 'afin de', 'pour que', 'tandis que', 'en outre', 'notamment', 'à mon avis', 'selon moi'];
    const connectors = CONN.filter(c => new RegExp(`[\\s,.;:!?(«]${c.replace(/'/g, "'")}[\\s,.;:!?)»]`).test(lower));
    const ws = words.map(w => w.toLowerCase());
    const EXCL = new Set(['mais', 'jamais', 'français', 'anglais', 'japonais', 'épais', 'désormais', 'vrai', 'frais', 'palais', 'souhait', 'portrait', 'parfait', 'retrait', 'balais']);
    const tenses = [];
    if (U(/\b(ai|as|a|avons|avez|ont|suis|es|est|sommes|êtes|sont)\s+(déjà\s+|pas\s+|jamais\s+|bien\s+|beaucoup\s+)?\p{L}+(é|ée|és|ées|i|ie|is|u|ue|us|it|ert|ait)\b/u).test(lower.replace(/\bj'/g, 'je ').replace(/\bc'est\b/g, ''))) tenses.push('passé composé');
    if (ws.some(w => w.length > 4 && !EXCL.has(w) && /[^r](ais|ait|aient)$/.test(w))) tenses.push('imparfait');
    if (ws.some(w => w.length > 4 && !EXCL.has(w) && /r(ai|as|ons|ez|ont)$/.test(w) && !/^(alors|pour|leur|jour|retour|sur)/.test(w))) tenses.push('futur');
    if (ws.some(w => w.length > 4 && !EXCL.has(w) && /r(ais|ait|ions|iez|aient)$/.test(w))) tenses.push('conditionnel');
    const SUBJ = ['il faut que', 'bien que', 'pour que', 'avant que', 'à condition que', 'je veux que', 'je voudrais que', 'il est important que', "j'ai peur que", 'je doute que', 'quoique', 'quoi que', 'sans que', 'il vaut mieux que', 'content que', 'dommage que', 'souhaite que'];
    const subj = SUBJ.filter(s => lower.includes(s));
    if (subj.length) tenses.push('subjonctif');
    const warnings = [];
    const rules = [
      [/\bje (suis|es) (\d+|[a-zé-]+) ans\b/, 'Age uses <b>avoir</b>: <i>j\'ai 20 ans</i>, not <i>je suis 20 ans</i>.'],
      [/\bs(i |')(j'|(je|tu|il|elle|on|nous|vous|ils|elles) )\p{L}*r(ais|ait|ions|iez|aient)\b/u, 'No conditional after <b>si</b>: <i>si j\'avais</i>, not <i>si j\'aurais</i>.'],
      [/\bje (ai|aime|habite|étais|écris|en|y|arrive|appelle)\b/, 'Elision: <b>je → j\'</b> before a vowel or mute h (j\'ai, j\'aime, j\'habite).'],
      [/\b(de le|de les)\b/, 'Contraction: <b>de + le = du</b>, <b>de + les = des</b>.'],
      [/\b(à le|à les)\b/, 'Contraction: <b>à + le = au</b>, <b>à + les = aux</b>.'],
      [/\btrès beaucoup\b/, '<i>Très beaucoup</i> is wrong — just <b>beaucoup</b>.'],
      [/\b(ne|n') ?\p{L}+ (rien|jamais|personne|plus) pas\b/u, 'Don\'t combine <i>pas</i> with rien/jamais/plus/personne.'],
      [/\bun (bonne|belle|petite|grande) /, 'Feminine adjective with <i>un</i>? Check the gender.'],
      [/\bje suis d'accord avec vous que\b/, 'Prefer <i>je suis d\'accord pour dire que…</i>'],
      [/\bla (problème|système|programme|thème|drame)\b/, 'Words in -<b>ème</b>/-<b>amme</b> from Greek are masculine: <i>le problème, le système</i>.'],
      [/\ble (personne|victime|plage|page|image)\b/, 'This noun is feminine: <i>la personne, la plage, l\'image</i>.'],
      [/\b(beaucoup|peu|trop|assez) des\b/, 'After quantities use <b>de</b>: <i>beaucoup de livres</i>.'],
      [/\bil y a \d+ ans que\b/, '✓ Nice structure (il y a … que).'],
    ];
    rules.forEach(([re, msg]) => { if (U(re).test(lower)) warnings.push(msg); });
    return { words: words.length, unique, sentences, connectors, tenses, subj, warnings };
  }

  function writingEditor(box, o) {
    const checks = o.checklist.map(() => false);
    const done = o.done;
    box.innerHTML = `
      <p class="fr" style="font-size:1.1rem">${esc(o.prompt)}</p>
      <p class="muted small">Target: ${o.min}+ words · Level ${o.level}</p>
      <div class="acc-scope">${Ex.accentBar()}<textarea class="input" id="wt" placeholder="Écrivez ici…" spellcheck="false">${esc(done || o.draft || '')}</textarea></div>
      <div class="row spread small muted mt"><span id="wc"></span><span id="ds"></span></div>
      <div class="grid g2 mt">
        <div><div class="eyebrow">Automatic analysis</div><div id="an" class="small mt"></div></div>
        <div><div class="eyebrow">Self-check (tick what you did)</div><div class="checklist mt">${o.checklist.map((c, i) => `<label><input type="checkbox" data-i="${i}"> <span>${esc(c)}</span></label>`).join('')}</div></div>
      </div>
      <div class="row mt"><button class="btn primary" id="sub">${done ? 'Resubmit' : 'Submit'}</button><button class="btn" id="ai" title="Copies your text with a correction request — paste it into Claude">📋 Copy for AI correction</button><button class="btn" id="mdl">Show model answer</button><button class="btn" id="rd">🔊 Read my text</button></div>
      <div id="model"></div>`;
    const ta = box.querySelector('#wt'), an = box.querySelector('#an'), wc = box.querySelector('#wc');
    let tmr;
    function refresh() {
      const a = analyze(ta.value);
      wc.innerHTML = `<b>${a.words}</b> / ${o.min} words · ${a.sentences} sentences · ${a.unique} different words`;
      wc.style.color = a.words >= o.min ? 'var(--vert)' : '';
      an.innerHTML = `
        <div>Tenses spotted: ${a.tenses.length ? a.tenses.map(t => `<span class="pill">${t}</span>`).join(' ') : '<span class="muted">—</span>'}</div>
        <div class="mt">Connectors: ${a.connectors.length ? a.connectors.map(c => `<span class="pill B1">${esc(c)}</span>`).join(' ') : '<span class="muted">none yet — try d\'abord, mais, donc…</span>'}</div>
        ${a.warnings.length ? `<div class="mt">${a.warnings.map(w => `<div class="feedback ${w.startsWith('✓') ? 'ok' : 'near'}" style="margin-top:6px;padding:8px 12px">${w}</div>`).join('')}</div>` : ''}
        <div class="mt muted">Hints are automatic, not a full correction.</div>`;
      return a;
    }
    refresh();
    ta.oninput = () => { refresh(); clearTimeout(tmr); box.querySelector('#ds').textContent = ''; tmr = setTimeout(() => { o.onDraft && o.onDraft(ta.value); box.querySelector('#ds').textContent = 'Draft saved'; }, 800); };
    box.querySelectorAll('[data-i]').forEach(c => c.onchange = () => checks[+c.dataset.i] = c.checked);
    box.querySelector('#mdl').onclick = () => {
      box.querySelector('#model').innerHTML = `<div class="card mt" style="background:var(--panel-2)"><div class="eyebrow">Model answer ${speakBtn(o.model)}</div><p class="fr mt" style="white-space:pre-line">${esc(o.model)}</p></div>`;
    };
    box.querySelector('#rd').onclick = () => ta.value.trim() && Ex.speak(ta.value);
    box.querySelector('#ai').onclick = async () => {
      const txt = `Corrige mon texte en français (je suis niveau ${o.level}). Consigne : « ${o.prompt} »\n\nPour chaque erreur, explique-la brièvement en anglais, puis propose une version corrigée et une version plus naturelle.\n\nMon texte :\n${ta.value}`;
      try { await navigator.clipboard.writeText(txt); toast('Copied! Paste it into Claude for a detailed correction.'); } catch (_) { toast('Could not copy — select the text manually.'); }
    };
    box.querySelector('#sub').onclick = () => {
      const a = refresh();
      if (a.words < Math.ceil(o.min * 0.6)) { toast(`Write a bit more — at least ~${o.min} words.`); return; }
      o.onSubmit(ta.value, checks, a);
      box.querySelector('#mdl').click();
      box.querySelector('#sub').textContent = 'Resubmit';
    };
  }

  function writingList() {
    const st = S();
    const tasks = byLevelFirst(SKILLS.writing);
    view.innerHTML = `<h1>Writing</h1><p class="muted">Guided writing tasks for every level, plus a free journal. Everything you write is saved in your portfolio below.</p>
      <div class="grid g2 mt">
        <a class="card list-item" href="#/writing/journal" style="border-bottom:1px solid var(--line)"><span class="num-dot">📓</span><div class="grow"><div class="title"><b>Journal du jour</b></div><div class="muted small">Free writing — today's prompt adapts to your level</div></div></a>
        <div class="card"><div class="eyebrow">Portfolio</div><div class="num stat"><span class="num">${st.writing.length}</span></div><div class="muted small">texts · ${st.writing.reduce((s, w) => s + (w.words || 0), 0)} words written</div></div>
      </div>
      <h2>Writing tasks</h2>
      <div class="card">${tasks.map(t => { const d = st.writing.find(w => w.taskId === t.id); return `<a class="list-item" href="#/writing/${t.id}"><span class="num-dot ${d ? 'done' : ''}">${d ? '✓' : '✍'}</span><div class="grow"><div class="title"><b>${esc(t.title)}</b></div><div class="muted small">${esc(t.prompt).slice(0, 110)}…</div></div>${pill(t.level)}</a>`; }).join('')}</div>
      <h2>My portfolio</h2>
      <div class="card">${st.writing.length ? st.writing.map((w, i) => `<details class="list-item" style="display:block"><summary style="cursor:pointer"><b>${esc(w.title)}</b> <span class="muted small">· ${new Date(w.date).toLocaleDateString()} · ${w.words} words · ${w.level}</span></summary>
        <p class="fr mt" style="white-space:pre-line">${esc(w.text)}</p><div class="row">${speakBtn(w.text)}<button class="btn small danger" data-del="${i}">Delete</button></div></details>`).join('') : '<div class="empty">Your texts will appear here.</div>'}</div>`;
    view.querySelectorAll('[data-del]').forEach(b => b.onclick = () => { if (confirm('Delete this text?')) { st.writing.splice(+b.dataset.del, 1); Store.save(); writingList(); } });
  }

  const JOURNAL = {
    A1: ['Décrivez votre journée d\'aujourd\'hui.', 'Qu\'est-ce que vous aimez manger ?', 'Décrivez votre meilleur ami.', 'Quel temps fait-il aujourd\'hui ? Qu\'est-ce que vous faites ?'],
    A2: ['Qu\'est-ce que vous avez fait le week-end dernier ?', 'Racontez votre dernier voyage.', 'Quels sont vos projets pour les vacances ?', 'Décrivez votre routine du matin.'],
    B1: ['Racontez un souvenir d\'enfance.', 'Si vous pouviez changer une chose dans votre vie, laquelle serait-ce ?', 'Parlez d\'un livre ou d\'un film qui vous a marqué.', 'Où vous voyez-vous dans cinq ans ?'],
    B2: ['Faut-il travailler moins pour vivre mieux ?', 'Quel bâtiment de votre ville mériterait d\'être transformé, et pourquoi ?', 'La technologie nous rend-elle plus libres ?', 'Racontez une décision difficile et ce que vous auriez fait autrement.'],
    C1: ['« On ne naît pas femme, on le devient. » Commentez.', 'La beauté est-elle utile ?', 'Peut-on encore être original aujourd\'hui ?', 'Quel est le rôle de l\'architecte dans la société ?'],
  };
  function writingTask(id) {
    let t;
    if (id === 'journal') {
      const lv = userLevel(), list = JOURNAL[lv], dayN = Math.floor(Date.now() / 864e5);
      t = { id: 'journal', level: lv, title: 'Journal du jour', prompt: list[dayN % list.length], min: { A1: 30, A2: 50, B1: 80, B2: 120, C1: 150 }[lv], checklist: ['I re-read my text', 'I used at least two tenses', 'I used a connector', 'I learned/used a new word'], model: 'No model for free writing — use “Copy for AI correction” to get detailed feedback.' };
    } else t = SKILLS.writing.find(w => w.id === id);
    if (!t) return;
    const drafts = S().writingDrafts || (S().writingDrafts = {});
    view.innerHTML = `<a href="#/writing" class="small">← Writing</a><div class="eyebrow mt">${t.level} · Writing</div><h1>${esc(t.title)}</h1><div class="card" id="we"></div>`;
    writingEditor(view.querySelector('#we'), {
      ...t, draft: drafts[t.id],
      onDraft(x) { drafts[t.id] = x; Store.save(); },
      onSubmit(text, checks, a) {
        S().writing.unshift({ id: t.id + '-' + Date.now(), taskId: t.id, title: t.id === 'journal' ? `Journal: ${t.prompt}` : t.title, level: t.level, text, words: a.words, date: new Date().toISOString(), source: 'writing' });
        delete drafts[t.id];
        const xp = 15 + Math.min(40, Math.round(a.words / 4));
        Store.addXP(xp, 'writing'); Store.save();
        toast(`Saved to your portfolio ✓ +${xp} XP`);
      },
    });
  }

  // =====================================================================
  // FLASHCARDS
  // =====================================================================
  function cards() {
    const st = S(), all = Object.values(st.cards), due = SRS.due(st.cards);
    const decks = {};
    all.forEach(c => { (decks[c.deck] ||= []).push(c); });
    const counts = { new: 0, learning: 0, mastered: 0 };
    all.forEach(c => counts[SRS.strength(c)]++);
    view.innerHTML = `<h1>Flashcards</h1><p class="muted">Spaced repetition: cards come back right before you'd forget them. Words from classes, vocabulary themes and your own mistakes land here automatically.</p>
      <div class="grid g4 mt">
        <div class="card stat"><div class="eyebrow">Due now</div><div class="num">${due.length}</div></div>
        <div class="card stat"><div class="eyebrow">New</div><div class="num">${counts.new}</div></div>
        <div class="card stat"><div class="eyebrow">Learning</div><div class="num">${counts.learning}</div></div>
        <div class="card stat"><div class="eyebrow">Mastered</div><div class="num">${counts.mastered}</div></div>
      </div>
      <div class="row mt"><a class="btn primary ${due.length ? '' : 'disabled'}" href="#/cards/review">▶ Review ${due.length} due card${due.length === 1 ? '' : 's'}</a>
        <label class="row small">Direction <select class="input" id="dir" style="width:auto;padding:6px 10px"><option value="fr-en">French → English</option><option value="en-fr">English → French</option><option value="mixed">Mixed</option></select></label></div>
      <h2>Decks</h2>
      <div class="card">${Object.keys(decks).length ? Object.entries(decks).sort().map(([d, cs]) => { const dd = cs.filter(c => c.due <= Date.now()).length, m = cs.filter(c => SRS.strength(c) === 'mastered').length; return `
        <div class="list-item"><div class="grow"><div class="title"><b>${esc(d)}</b></div><div class="muted small">${cs.length} cards · ${dd} due · ${m} mastered</div>${bar(pct(m, cs.length), 'green')}</div>
        <a class="btn small" href="#/cards/review/${encodeURIComponent(d)}">Study${dd ? ` (${dd})` : ' all'}</a></div>`; }).join('') : '<div class="empty">No cards yet. Complete a class or open a vocabulary theme to get started.</div>'}</div>
      <h2>Create a card</h2>
      <form class="card acc-scope" id="nc"><div class="grid g2"><label class="field"><span>French</span><input class="input" name="f" required></label><label class="field"><span>English / meaning</span><input class="input" name="b" required></label></div>
        <label class="field"><span>Example sentence (optional)</span><input class="input" name="x"></label>${Ex.accentBar()}<button class="btn primary">+ Add card</button></form>`;
    const dir = view.querySelector('#dir'); dir.value = st.settings.cardDirection || 'fr-en';
    dir.onchange = () => { st.settings.cardDirection = dir.value; Store.save(); };
    view.querySelector('#nc').onsubmit = e => {
      e.preventDefault(); const f = new FormData(e.target);
      addCard('c:' + Date.now(), f.get('f').trim(), f.get('b').trim(), '✏️ My cards', f.get('x').trim());
      Store.save(); toast('Card added ✓'); cards();
    };
  }

  function review(deck) {
    const st = S();
    let queue = deck ? Object.values(st.cards).filter(c => c.deck === deck) : SRS.due(st.cards);
    if (deck) { const d = queue.filter(c => c.due <= Date.now()); queue = (d.length ? d : queue).sort((a, b) => a.due - b.due); }
    queue = queue.slice(0, 40);
    let i = 0, right = 0, seen = 0;
    const dirSetting = st.settings.cardDirection || 'fr-en';
    if (!queue.length) { view.innerHTML = `<a href="#/cards" class="small">← Cards</a><div class="empty"><h2>Tout est à jour ! ✨</h2><p>No cards due. Come back later or learn new words.</p><a class="btn primary" href="#/vocab">Learn vocabulary</a></div>`; return; }
    function show() {
      if (i >= queue.length) {
        const xp = seen * 2; Store.addXP(xp, 'vocab'); Store.save(); updateBadges();
        view.innerHTML = `<a href="#/cards" class="small">← Cards</a>${resultCard(pct(right, seen), xp, `<p>${seen} cards reviewed.</p><a class="btn primary" href="#/cards">Done</a>`)}`;
        return;
      }
      const c = queue[i];
      const isMistake = c.id.startsWith('m:');
      const rev = !isMistake && (dirSetting === 'en-fr' || (dirSetting === 'mixed' && Math.random() < 0.5));
      const front = rev ? c.back : c.front, back = rev ? c.front : c.back;
      view.innerHTML = `<a href="#/cards" class="small">← Cards</a><div class="row spread mt"><span class="eyebrow">${esc(c.deck)}</span><span class="muted small">${i + 1} / ${queue.length}</span></div>
        <div class="flash mt" id="fl"><div class="flash-inner">
          <div class="flash-face"><div class="big ${rev ? '' : 'fr'}" style="${isMistake ? 'font-size:1.3rem' : ''}">${esc(front)}</div>${rev ? '' : `<div class="mt">${speakBtn(c.front)}</div>`}<div class="muted small mt">Click or press <kbd>Space</kbd> to flip</div></div>
          <div class="flash-face back"><div class="big" style="${isMistake ? 'font-size:1.3rem' : ''}">${esc(back)}</div>${c.ex ? `<p class="muted mt">${esc(c.ex)}</p>` : ''}<div class="mt">${speakBtn(c.front)}</div></div>
        </div></div>
        <div class="rate" id="rate" style="visibility:hidden">
          ${['Again', 'Hard', 'Good', 'Easy'].map((n, k) => `<button class="${['again', 'hard', 'good', 'easy'][k]}" data-r="${k}">${n}<small>${SRS.preview(c, k)} · ${k + 1}</small></button>`).join('')}
        </div>`;
      const fl = view.querySelector('#fl'), rate = view.querySelector('#rate');
      const flip = () => { fl.classList.toggle('flipped'); rate.style.visibility = 'visible'; if (rev && fl.classList.contains('flipped')) Ex.speak(c.front); };
      fl.onclick = flip;
      if (!rev) setTimeout(() => Ex.speak(c.front), 200);
      rate.querySelectorAll('button').forEach(b => b.onclick = () => grade(+b.dataset.r));
      function grade(r) {
        SRS.review(c, r); seen++; if (r > 0) right++;
        if (r === 0) queue.push(c);
        Store.save(); i++; show();
      }
      document.onkeydown = e => {
        if (!location.hash.startsWith('#/cards/review')) { document.onkeydown = null; return; }
        if (e.code === 'Space') { e.preventDefault(); flip(); }
        if (rate.style.visibility === 'visible' && ['1', '2', '3', '4'].includes(e.key)) grade(+e.key - 1);
      };
    }
    show();
  }

  // =====================================================================
  // VOCABULAIRE
  // =====================================================================
  function vocabList() {
    const st = S(), p = st.profile;
    const forYou = VOCAB.filter(t => t.interests.some(i => p.interests.includes(i)));
    const tile = t => { const r = st.vocab[t.id]; const inCards = t.words.filter((_, i) => st.cards[`v:${t.id}:${i}`]).length; return `
      <a class="card" href="#/vocab/${t.id}" style="text-decoration:none;color:inherit"><div class="row spread"><span style="font-size:1.6rem">${t.icon}</span>${pill(t.level)}</div>
      <h3 class="mt" style="margin-bottom:.1em">${esc(t.fr)}</h3><div class="muted small">${esc(t.title)} · ${t.words.length} words</div>
      <div class="mt">${bar(pct(inCards, t.words.length), 'green')}</div><div class="muted small mt">${r?.best !== undefined ? `Best quiz ${r.best}%` : 'Not started'} · ${inCards} in cards</div></a>`; };
    view.innerHTML = `<h1>Vocabulaire</h1><p class="muted">Thematic word lists with audio. Study a list, add it to your flashcards, then test yourself three ways: recognise, produce, and listen.</p>
      ${forYou.length ? `<h2>Picked for you</h2><div class="grid g3">${forYou.map(tile).join('')}</div>` : ''}
      ${LEVELS.map(L => { const ts = VOCAB.filter(t => t.level === L); return ts.length ? `<h2>${pill(L)} ${LEVEL_NAMES[L]}</h2><div class="grid g3">${ts.map(tile).join('')}</div>` : ''; }).join('')}
      <h2>Words from your classes</h2><div class="card"><p>${COURSE.filter(l => st.lessons[l.id]?.completed).reduce((s, l) => s + l.vocab.length, 0)} words learned through classes.</p><a class="btn" href="#/cards">Open flashcards →</a></div>`;
  }

  function vocabTheme(id) {
    const t = VOCAB.find(v => v.id === id);
    if (!t) return;
    const st = S();
    view.innerHTML = `<a href="#/vocab" class="small">← Vocabulaire</a>
      <div class="row spread mt"><div><div class="eyebrow">${t.level} · ${t.words.length} words</div><h1>${t.icon} ${esc(t.fr)}</h1><p class="muted">${esc(t.title)}</p></div></div>
      <div class="tabs"><button data-tab="list" class="active">Word list</button><button data-tab="recog">Quiz: recognise</button><button data-tab="prod">Quiz: produce</button><button data-tab="listen">Quiz: listen</button></div>
      <div id="tab"></div>`;
    const tab = view.querySelector('#tab');
    const sample = (n = 10) => Ex.shuffle(t.words).slice(0, n);
    function finish(score, mode) {
      const r = st.vocab[t.id] || (st.vocab[t.id] = { best: 0, seen: 0 });
      r.best = Math.max(r.best || 0, score); r.seen++;
      const xp = 5 + Math.round(score / 10);
      Store.addXP(xp, mode === 'listen' ? 'listening' : 'vocab'); Store.save();
      tab.innerHTML = resultCard(score, xp, `<button class="btn" id="again">Try again</button>`);
      tab.querySelector('#again').onclick = () => show(mode);
    }
    const modes = {
      list() {
        tab.innerHTML = `<div class="row" style="margin-bottom:14px"><button class="btn primary" id="addAll">+ Add all to flashcards</button><button class="btn" id="playAll">🔊 Listen to all</button></div>
          <div class="vocab">${t.words.map(([fr, en, ex], i) => `<div class="v">${speakBtn(fr)}<div class="grow" style="flex:1"><b>${esc(fr)}</b><div class="muted small">${esc(en)}</div>${ex ? `<div class="small fr">${esc(ex)}</div>` : ''}</div>${st.cards[`v:${t.id}:${i}`] ? '<span class="pill done">✓</span>' : ''}</div>`).join('')}</div>`;
        tab.querySelector('#addAll').onclick = () => { let n = 0; t.words.forEach(([fr, en, ex], i) => { if (addCard(`v:${t.id}:${i}`, fr, en, `${t.icon} ${t.fr}`, ex)) n++; }); Store.save(); updateBadges(); toast(n ? `${n} cards added ✓` : 'Already in your cards'); modes.list(); };
        tab.querySelector('#playAll').onclick = () => { speechSynthesis.cancel(); t.words.forEach(([fr]) => speechSynthesis.speak(Ex.utter(fr))); };
      },
      recog() {
        const list = sample().map(([fr, en]) => { const opts = Ex.shuffle([en, ...Ex.shuffle(t.words.filter(w => w[1] !== en)).slice(0, 3).map(w => w[1])]); return { t: 'mcq', q: `${esc(fr)} ${speakBtn(fr)}`, o: opts.map(esc), a: opts.indexOf(en), tag: 'vocab-' + t.id }; });
        tab.innerHTML = '<div class="card" id="q"></div>'; Ex.run(tab.querySelector('#q'), list, { title: 'Recognise', onDone: s => finish(s, 'recog') });
      },
      prod() {
        const list = sample().map(([fr, en]) => ({ t: 'tr', q: esc(en), a: [fr, fr.replace(/\s*\(.*?\)/g, ''), fr.replace(/^(le|la|les|l'|un|une)\s*/i, '').replace(/\s*\(.*?\)/g, ''), ...fr.split(/\s*\/\s*/)], hint: fr.split(' ')[0].length < 4 && fr.includes(' ') ? `starts with “${fr.split(' ')[0]}”` : '' }));
        tab.innerHTML = '<div class="card" id="q"></div>'; Ex.run(tab.querySelector('#q'), list, { title: 'Produce', onDone: s => finish(s, 'prod') });
      },
      listen() {
        const list = sample(8).map(([fr]) => ({ t: 'listen', a: fr.replace(/\s*\(.*?\)/g, '').split(' / ')[0] }));
        tab.innerHTML = '<div class="card" id="q"></div>'; Ex.run(tab.querySelector('#q'), list, { title: 'Listen', onDone: s => finish(s, 'listen') });
      },
    };
    function show(m) { view.querySelectorAll('.tabs button').forEach(b => b.classList.toggle('active', b.dataset.tab === m)); modes[m](); }
    view.querySelectorAll('.tabs button').forEach(b => b.onclick = () => show(b.dataset.tab));
    show('list');
  }

  // =====================================================================
  // LISTENING
  // =====================================================================
  function guideActivities(activities, route, progress) {
    return `<div class="grid g3">${byLevelFirst(activities).map(activity => {
      const guide = guides[activity.guide], result = progress[activity.id];
      return `<a class="card guide-tile guide-activity" href="${route}${activity.id}">
        ${guidePortrait(guide)}
        <span><strong lang="fr">${esc(activity.title)}</strong>
          <span class="small muted">${esc(guide.name)} · ${activity.level}${result ? ` · best ${result.best}%` : ''}</span>
        </span>
      </a>`;
    }).join('')}</div>`;
  }

  function guideActivityHeading(key, label, title) {
    const guide = guides[key];
    return `<div class="guide-heading mt">${guidePortrait(guide)}<div>
      <p class="small muted">${label} <a href="#/guides/${key}">${esc(guide.name)}</a> · ${esc(guide.place)}</p>
      <h1 lang="fr">${esc(title)}</h1>
    </div></div>`;
  }

  function listeningList() {
    const st = S();
    view.innerHTML = `<h1>Listening</h1><p class="muted">Dialogues and short texts read by a French voice. Listen first without reading, answer the questions, then do the dictation. Use 🐢 to slow down.</p>
      ${'speechSynthesis' in window ? '' : '<div class="feedback bad">Your browser has no speech synthesis. Use Edge or Chrome.</div>'}
      ${guideStories.length ? `<h2>Stories with your guides</h2>${guideActivities(guideStories, '#/listening/', st.listening)}<h2>More listening practice</h2>` : ''}
      <div class="card mt">${byLevelFirst(SKILLS.listening).map(x => { const r = st.listening[x.id]; return `<a class="list-item" href="#/listening/${x.id}"><span class="num-dot ${r ? 'done' : ''}">${r ? '✓' : x.icon}</span><div class="grow"><div class="title"><b>${esc(x.title)}</b></div><div class="muted small">${x.lines.length > 1 ? 'Dialogue' : 'Monologue'} · ${x.questions.length} questions + dictation${r ? ` · best ${r.best}%` : ''}</div></div>${pill(x.level)}</a>`; }).join('')}</div>
      <h2>More listening</h2><div class="card"><p>Every vocabulary theme has a <b>listen</b> quiz, and every class has dictation exercises. For real-world audio, try <i>RFI Français facile</i>, <i>InnerFrench</i> (podcast) and <i>TV5Monde Apprendre</i>.</p></div>`;
  }

  function listeningItem(id) {
    const x = guideStories.find(l => l.id === id) || SKILLS.listening.find(l => l.id === id);
    if (!x) return;
    const guide = guides[x.guide];
    const hasAudio = 'speechSynthesis' in window;
    let rate = S().settings.ttsRate || 0.9, showText = false;
    view.innerHTML = `<a href="#/listening" class="small">← Listening</a>
      ${guide ? guideActivityHeading(x.guide, 'Narrated by', x.title) : `<div class="eyebrow mt">${x.level} · Listening</div><h1>${x.icon} ${esc(x.title)}</h1>`}
      <div class="card mt"><div class="row"><button class="btn primary" id="play" ${hasAudio ? '' : 'disabled'}>▶ Play</button><button class="btn" id="stop" ${hasAudio ? '' : 'disabled'}>■ Stop</button>
        <label class="row small">Speed <select class="input" id="spd" style="width:auto;padding:6px 10px"><option value="0.65">🐢 Slow</option><option value="0.9">Normal</option><option value="1.1">Fast</option></select></label>
        <button class="btn" id="tx" aria-controls="trans" aria-expanded="false">Show transcript</button></div>
        <div id="trans" class="mt" style="display:none"></div></div>
      <h2>Comprehension</h2><div class="card" id="qs"></div>
      ${guide ? `<div class="row mt"><a class="btn" href="#/speaking/c/${id}">Talk with ${esc(guide.name.split(' ')[0])} →</a></div>` : ''}`;
    const spd = view.querySelector('#spd'); spd.value = rate >= 1 ? '1.1' : rate < 0.8 ? '0.65' : '0.9';
    spd.onchange = () => rate = +spd.value;
    const trans = view.querySelector('#trans');
    trans.innerHTML = x.lines.map(([who, t], i) => `<p data-line="${i}" style="padding:4px 8px;border-radius:6px"><b class="muted">${who === 'N' ? '' : who + ' :'}</b> <span class="fr" lang="fr">${esc(t)}</span> ${speakBtn(t, 'Listen to this line', guide?.voice)}</p>`).join('');
    const transcriptButton = view.querySelector('#tx');
    function toggleTranscript(visible) {
      showText = visible;
      trans.style.display = visible ? '' : 'none';
      transcriptButton.textContent = visible ? 'Hide transcript' : 'Show transcript';
      transcriptButton.setAttribute('aria-expanded', visible);
    }
    transcriptButton.onclick = () => toggleTranscript(!showText);
    view.querySelector('#stop').onclick = () => speechSynthesis.cancel();
    view.querySelector('#play').onclick = () => {
      speechSynthesis.cancel();
      x.lines.forEach(([who, t], i) => {
        const voice = guide?.voice || { pitch: who === 'A' ? 1.15 : who === 'B' ? 0.85 : 1, voiceIndex: who === 'B' ? 1 : who === 'A' ? 0 : undefined };
        const u = Ex.utter(t, { ...voice, rate });
        u.onstart = () => trans.querySelectorAll('[data-line]').forEach(p => p.style.background = +p.dataset.line === i ? 'var(--bleu-soft)' : '');
        speechSynthesis.speak(u);
      });
    };
    const list = [...x.questions, ...x.dictation.map(d => ({ t: 'listen', a: d }))];
    Ex.run(view.querySelector('#qs'), list, {
      title: 'Questions',
      voice: guide?.voice,
      onDone(score) {
        const r = S().listening[id] || (S().listening[id] = { best: 0, attempts: 0 });
        r.best = Math.max(r.best, score); r.attempts++;
        const xp = 10 + Math.round(score / 5);
        Store.addXP(xp, 'listening'); Store.save();
        view.querySelector('#qs').innerHTML = resultCard(score, xp, `<p>Now read the transcript and shadow it (repeat along with the audio) to boost your speaking too.</p><a class="btn primary" href="#/listening">More listening</a>`);
        toggleTranscript(true);
      },
    });
  }

  // =====================================================================
  // SPEAKING
  // =====================================================================
  function speakingList() {
    const st = S();
    view.innerHTML = `<h1>Speaking</h1><p class="muted">Practise pronunciation and real conversation. Parcours listens through your microphone and compares what it heard with the target.</p>
      ${Ex.canListen ? '' : '<div class="feedback near">Speech recognition works in <b>Microsoft Edge</b> or <b>Google Chrome</b>. In other browsers you can still listen, repeat, and rate yourself.</div>'}
      ${guideConversations.length ? `<h2>Talk with your guides</h2>${guideActivities(guideConversations, '#/speaking/c/', st.speaking)}` : ''}
      <h2>Pronunciation drills</h2><div class="grid g3">${SKILLS.pronunciation.map(p => { const r = st.speaking[p.id]; return `<a class="card" href="#/speaking/p/${p.id}" style="text-decoration:none;color:inherit"><div class="row spread"><b>${esc(p.title)}</b>${pill(p.level)}</div><p class="muted small mt">${stripHTML(p.tip).slice(0, 80)}…</p>${r ? `<span class="pill done">best ${r.best}%</span>` : ''}</a>`; }).join('')}</div>
      <h2>Read aloud</h2><div class="card"><a class="list-item" href="#/speaking/read"><span class="num-dot">📖</span><div class="grow"><div class="title"><b>Sentences from your classes</b></div><div class="muted small">Read sentences from classes you've completed — great for fluency</div></div></a></div>
      <h2>Conversation</h2><p class="muted small">The app asks a question out loud; answer freely. You'll see your transcript, key words you used, and a model answer.</p>
      <div class="card">${byLevelFirst(SKILLS.conversation).map(c => { const r = st.speaking[c.id]; return `<a class="list-item" href="#/speaking/c/${c.id}"><span class="num-dot ${r ? 'done' : ''}">${r ? '✓' : '💬'}</span><div class="grow"><div class="title fr">${esc(c.q)}</div><div class="muted small">${esc(c.en)}</div></div>${pill(c.level)}</a>`; }).join('')}</div>`;
  }

  function speakRun(id, list, title, back) {
    const box = view.querySelector('#sp');
    Ex.run(box, list, {
      title,
      onDone(score) {
        const r = S().speaking[id] || (S().speaking[id] = { best: 0, attempts: 0 });
        r.best = Math.max(r.best, score); r.attempts++;
        const xp = 10 + Math.round(score / 5);
        Store.addXP(xp, 'speaking'); Store.save();
        box.innerHTML = resultCard(score, xp, `<a class="btn primary" href="${back}">Back</a>`);
      },
    });
  }
  function speakingDrill(id) {
    const p = SKILLS.pronunciation.find(x => x.id === id); if (!p) return;
    view.innerHTML = `<a href="#/speaking" class="small">← Speaking</a><div class="eyebrow mt">${p.level} · Pronunciation</div><h1>${esc(p.title)}</h1><div class="tip card" style="background:var(--or-soft)">${p.tip}</div><div class="card mt" id="sp"></div>`;
    speakRun(id, p.items.map(a => ({ t: 'speak', a })), 'Pronunciation', '#/speaking');
  }
  function speakingRead() {
    const done = COURSE.filter(l => S().lessons[l.id]?.completed);
    const pool = (done.length ? done : COURSE.filter(l => l.level === userLevel())).flatMap(l => [...l.practice, ...l.homework.exercises].filter(e => e.t === 'speak' || e.t === 'listen' || e.t === 'order').map(e => ({ t: 'speak', a: e.a, en: e.en })));
    view.innerHTML = `<a href="#/speaking" class="small">← Speaking</a><div class="eyebrow mt">Read aloud</div><h1>Read aloud</h1><p class="muted">${done.length ? 'Sentences from your completed classes.' : 'Sentences from your current level.'} Listen first with 🔊, then speak.</p><div class="card" id="sp"></div>`;
    speakRun('read-aloud', Ex.shuffle(pool).slice(0, 8), 'Read aloud', '#/speaking');
  }
  function speakingConvo(id) {
    const c = guideConversations.find(x => x.id === id) || SKILLS.conversation.find(x => x.id === id); if (!c) return;
    const guide = guides[c.guide];
    view.innerHTML = `<a href="#/speaking" class="small">← Speaking</a>
      ${guide ? guideActivityHeading(c.guide, 'Talk with', c.title) : `<div class="eyebrow mt">${c.level} · Conversation</div>`}
      <div class="card mt"><div class="guide-quote convo-prompt"><h2 class="fr" lang="fr">${esc(c.q)}</h2>${speakBtn(c.q, 'Listen to the question', guide?.voice)}</div>
        <p class="muted mt">${esc(c.en)}</p><p class="small">Try to use: ${c.hints.map(h => `<span class="pill B1" data-h="${esc(h)}">${esc(h)}</span>`).join(' ')}</p>
        <div class="row mt"><button class="btn primary" id="rec">🎙 Start answering</button><button class="btn" id="type">⌨ Type instead</button></div>
        <div id="out" class="mt"></div></div>`;
    const out = view.querySelector('#out'), recBtn = view.querySelector('#rec');
    setTimeout(() => { if (out.isConnected) Ex.speak(c.q, undefined, guide?.voice); }, 300);
    let r = null, transcript = '';
    function evaluate(text) {
      const l = Ex.norm(text);
      const used = c.hints.filter(h => l.includes(Ex.norm(h)));
      view.querySelectorAll('[data-h]').forEach(p => { if (used.includes(p.dataset.h)) p.className = 'pill done'; });
      const words = l.split(' ').filter(Boolean).length;
      const score = Math.min(100, Math.round(pct(used.length, c.hints.length) * 0.6 + Math.min(40, words * 2)));
      const rec = S().speaking[id] || (S().speaking[id] = { best: 0, attempts: 0 });
      rec.best = Math.max(rec.best, score); rec.attempts++; rec.last = text;
      const xp = 10 + Math.round(score / 5);
      Store.addXP(xp, 'speaking'); Store.save();
      out.innerHTML = `<div class="feedback ${score >= 70 ? 'ok' : 'near'}"><b>You said (${words} words):</b><div class="explain fr">${esc(text)}</div>
        <div class="explain">Key words used: ${used.length}/${c.hints.length} · +${xp} XP</div></div>
        <div class="card mt" style="background:var(--panel-2)"><div class="eyebrow">A possible answer ${speakBtn(c.model, 'Listen to the model answer', guide?.voice)}</div><p class="fr mt" lang="fr">${esc(c.model)}</p></div>
        <div class="row mt"><button class="btn" id="again">Answer again</button><button class="btn" id="cp">📋 Copy for AI feedback</button><a class="btn primary" href="#/speaking">More conversation</a></div>`;
      out.querySelector('#again').onclick = () => speakingConvo(id);
      out.querySelector('#cp').onclick = async () => { try { await navigator.clipboard.writeText(`Question : ${c.q}\nMa réponse (transcription orale, niveau ${userLevel()}) : ${text}\n\nCorrige ma réponse, explique les erreurs en anglais et propose une version plus naturelle.`); toast('Copied — paste into Claude for feedback'); } catch (_) {} };
    }
    recBtn.onclick = () => {
      if (r) { r.stop(); return; }
      transcript = '';
      out.innerHTML = '<p class="muted">Listening… speak freely, then press Stop.</p>';
      recBtn.textContent = '■ Stop';
      r = Ex.listen(t => { transcript = t; out.innerHTML = `<p class="fr">${esc(t)}</p>`; }, (err, fin) => {
        if (err === 'unsupported') { out.innerHTML = '<p>Speech recognition needs Edge or Chrome — use “Type instead”.</p>'; recBtn.textContent = '🎙 Start answering'; r = null; return; }
        if (err && err !== 'no-speech' && err !== 'aborted') { out.innerHTML = `<p class="muted">Microphone error: ${esc(err)}. Allow mic access in the browser.</p>`; }
        if (fin === undefined && err) return;
        recBtn.textContent = '🎙 Start answering'; r = null;
        if ((fin || transcript).trim()) evaluate(fin || transcript);
        else out.innerHTML = '<p class="muted">I didn\'t hear anything — check your microphone and try again.</p>';
      }, { continuous: true });
    };
    view.querySelector('#type').onclick = () => {
      out.innerHTML = `<div class="acc-scope">${Ex.accentBar()}<textarea class="input" id="ta" style="min-height:100px" placeholder="Votre réponse…"></textarea></div><button class="btn primary mt" id="go">Submit</button>`;
      out.querySelector('#go').onclick = () => { const v = out.querySelector('#ta').value; if (v.trim()) evaluate(v); };
    };
  }

  // =====================================================================
  // GRAMMAR DRILLS (conjugation + mistakes review)
  // =====================================================================
  function practice() {
    const st = S(), ui = levelIdx(userLevel());
    const avail = Object.entries(Conj.TENSES);
    const weak = weakTopics();
    view.innerHTML = `<h1>Grammar drills</h1><p class="muted">Conjugation practice and a review of your own mistakes.</p>
      <div class="grid g2 mt">
        <div class="card"><h3>Conjugation</h3>
          <div class="field"><span class="small"><b>Tenses</b></span><div class="choices mt" id="tn">${avail.map(([k, t]) => `<span class="choice ${levelIdx(t.level) <= ui ? 'on' : ''}" data-v="${k}">${t.label} <small class="muted">${t.level}</small></span>`).join('')}</div></div>
          <div class="field mt"><span class="small"><b>Verbs</b></span><select class="input" id="vb"><option value="irr">Common irregular verbs</option><option value="reg">Regular verbs (-er, -ir, -re)</option><option value="all">All verbs</option></select></div>
          <button class="btn primary mt" id="go">Start 10 questions</button>
          <details class="mt"><summary class="small" style="cursor:pointer">📖 Look up a verb</summary><div class="row mt"><select class="input" id="lv" style="flex:1">${Conj.VERBS.map(v => `<option>${v}</option>`).join('')}</select></div><div id="tbl" class="mt"></div></details>
        </div>
        <div class="card"><h3>My mistakes</h3><p class="muted">${st.mistakes.length} recent mistakes saved. Getting one right removes it from the list.</p>
          ${weak.length ? `<div class="small"><b>Weak topics:</b><ul>${weak.slice(0, 5).map(w => `<li>${esc(topicName(w.tag))} — ${Math.round(w.acc * 100)}%</li>`).join('')}</ul></div>` : '<p class="small muted">No weak topics detected yet. 👍</p>'}
          <button class="btn primary" id="mis" ${st.mistakes.length ? '' : 'disabled'}>Review my mistakes</button>
          ${weak[0] ? (() => { const l = COURSE.find(l => l.tags.includes(weak[0].tag)); return l ? `<a class="btn mt" href="#/lesson/${l.id}">Revisit: ${esc(l.title)}</a>` : ''; })() : ''}</div>
      </div>
      <div class="card mt2" id="run" style="display:none"></div>`;
    view.querySelectorAll('#tn .choice').forEach(c => c.onclick = () => c.classList.toggle('on'));
    const lv = view.querySelector('#lv'), tbl = view.querySelector('#tbl');
    const showTable = () => {
      const v = lv.value;
      tbl.innerHTML = `<p class="muted small">${esc(Conj.EN[v] || '')}</p><div class="grid g2">${avail.map(([k, t]) => `<div><b class="small">${t.label}</b><table class="conj-table small">${t.fn(v).map((f, i) => `<tr><td class="muted">${Conj.pronoun(i, f)}</td><td class="fr">${esc(f)}</td></tr>`).join('')}</table></div>`).join('')}</div>`;
    };
    lv.onchange = showTable; showTable();
    const runBox = view.querySelector('#run');
    view.querySelector('#go').onclick = () => {
      const tenses = [...view.querySelectorAll('#tn .choice.on')].map(c => c.dataset.v);
      if (!tenses.length) return toast('Pick at least one tense');
      const set = view.querySelector('#vb').value;
      const pool = set === 'irr' ? Conj.IRREGULAR : set === 'reg' ? Conj.REGULAR : Conj.VERBS;
      const qs = [...Array(10)].map(() => {
        const v = pool[Math.floor(Math.random() * pool.length)], tn = tenses[Math.floor(Math.random() * tenses.length)], i = Math.floor(Math.random() * 6);
        const form = Conj.TENSES[tn].fn(v)[i];
        return { t: 'fill', q: `<span class="muted">${Conj.pronoun(i, form)}</span> ___ <span class="muted small">(${v} · ${Conj.TENSES[tn].label})</span>`, a: Conj.accepts(v, tn, i), tag: 'conj-' + tn, e: `${Conj.pronoun(i, form)} ${form}` };
      });
      runBox.style.display = ''; runBox.scrollIntoView({ behavior: 'smooth' });
      Ex.run(runBox, qs, {
        title: 'Conjugation', onAnswer: (ex, ok) => Store.trackTopic(ex.tag, ok),
        onDone(score) { const xp = 5 + Math.round(score / 10); Store.addXP(xp, 'grammar'); Store.save(); runBox.innerHTML = resultCard(score, xp, '<button class="btn" onclick="location.reload()">Again</button>'); },
      });
    };
    view.querySelector('#mis').onclick = () => {
      const items = st.mistakes.slice(0, 10);
      runBox.style.display = ''; runBox.scrollIntoView({ behavior: 'smooth' });
      Ex.run(runBox, items.map(m => m.ex), {
        title: 'Mistakes',
        onAnswer(ex, ok) { Store.trackTopic(ex.tag, ok); if (ok) st.mistakes = st.mistakes.filter(m => m.ex !== ex); },
        onDone(score) { const xp = 5 + Math.round(score / 10); Store.addXP(xp, 'grammar'); Store.save(); runBox.innerHTML = resultCard(score, xp, `<p>${st.mistakes.length} mistakes left to review.</p>`); },
      });
    };
  }

  // =====================================================================
  // PROFILE
  // =====================================================================
  function profile() {
    const st = S(), p = st.profile;
    const voices = Ex.frVoices();
    view.innerHTML = `<h1>Profile</h1>
      <div class="grid g2">
        <div class="card"><div class="eyebrow">You</div><h2 style="margin-top:.3em">${esc(p.name)}</h2>
          <p>${pill(p.level)} ${LEVEL_NAMES[p.level]}</p>
          <p class="small muted">Learning since ${new Date(p.createdAt).toLocaleDateString()} · ${st.xp} XP · best streak ${st.streak.best || 0} days</p>
          <p class="small"><b>Goals:</b> ${p.goals.map(g => EXTRAS.goals.find(x => x.id === g)?.label).join(', ') || '—'}<br><b>Interests:</b> ${p.interests.join(', ') || '—'}<br><b>Daily goal:</b> ${DAILY[p.dailyGoal] || p.dailyGoal}</p>
          <div class="row"><a class="btn" href="#/welcome">Edit personalization</a><a class="btn" href="#/placement">Retake placement test</a></div>
          <label class="field mt"><span>Change level manually</span><select class="input" id="lvl">${LEVELS.map(l => `<option ${l === p.level ? 'selected' : ''}>${l}</option>`).join('')}</select></label></div>
        <div class="card"><div class="eyebrow">Settings</div>
          <label class="field mt"><span>Voice speed</span><input type="range" min="0.5" max="1.2" step="0.05" id="rate" value="${st.settings.ttsRate}"> <span id="rv">${st.settings.ttsRate}</span></label>
          <label class="field"><span>French voice</span><select class="input" id="voice"><option value="">Automatic</option>${voices.map(v => `<option ${v.name === st.settings.voice ? 'selected' : ''}>${esc(v.name)}</option>`).join('')}</select>
            <span class="small muted">${voices.length ? `${voices.length} French voices found.` : 'No French voice found — install one in Windows Settings › Time & language › Speech.'}</span></label>
          <button class="btn small" data-say="Bonjour ! Je suis votre voix française.">🔊 Test voice</button>
          <label class="row mt"><input type="checkbox" id="strict" ${st.settings.strictAccents ? 'checked' : ''}> Strict accents (a missing accent counts as wrong)</label></div>
      </div>
      <h2>Cloud sync</h2>
      <div class="card">${syncCard()}</div>
      <h2>Your data</h2>
      <div class="card"><p>Progress is saved automatically ${Store.local ? 'to <code>data/progress.json</code> in your FRENCH folder (with daily backups in <code>data/backups/</code>), ' : ''}in this browser${Sync.configured ? ', and in the cloud when you are signed in' : ''}.</p>
        ${Store.local ? `<p class="small muted">${Store.online ? '✓ Connected to the local server.' : '⚠ Local server not running — start it with the Parcours desktop shortcut, F5 in VS Code, or <code>npm start</code>.'}</p>` : ''}
        <div class="row"><button class="btn" id="exp">⬇ Export progress</button><label class="btn">⬆ Import progress<input type="file" id="imp" accept=".json" hidden></label><button class="btn danger" id="rst">Reset everything</button></div></div>`;
    view.querySelector('#lvl').onchange = e => { p.level = e.target.value; Store.save(); toast('Level updated'); };
    const rate = view.querySelector('#rate');
    rate.oninput = () => { st.settings.ttsRate = +rate.value; view.querySelector('#rv').textContent = rate.value; Store.save(); };
    view.querySelector('#voice').onchange = e => { st.settings.voice = e.target.value; Store.save(); };
    view.querySelector('#strict').onchange = e => { st.settings.strictAccents = e.target.checked; Store.save(); };
    view.querySelector('#exp').onclick = () => Store.exportJSON();
    view.querySelector('#imp').onchange = async e => {
      const f = e.target.files[0]; if (!f) return;
      try { Store.importJSON(JSON.parse(await f.text())); toast('Progress imported ✓'); route(); } catch (_) { toast('Invalid file'); }
    };
    view.querySelector('#rst').onclick = () => { if (confirm('Erase ALL progress on this device? (Daily backups remain in data/backups. Other synced devices keep their copy and may sync it back.)')) { Store.reset(); location.hash = '#/welcome'; } };
    wireSync(view, () => profile());
  }

  // =====================================================================
  // CLOUD SYNC (sign-in)
  // =====================================================================
  function syncCard() {
    if (!Sync.configured) return `<p>Cloud sync isn't set up yet. Once it is, you can sign in on your phone and computer and your progress follows you.</p><p class="small muted">Setup: see <b>ONLINE-SETUP.md</b> in the FRENCH folder.</p>`;
    if (!Sync.available) return `<p class="muted">Cloud sync couldn't load (no internet?). Your progress is still saved on this device and will sync when you're back online.</p>`;
    if (Sync.user) return `<p>☁️ Signed in as <b>${esc(Sync.user.email)}</b>. Your progress syncs automatically between all devices where you're signed in.</p>
      <p class="small muted">Status: ${{ ok: 'synced ✓', error: 'sync error — will retry', offline: 'offline — will sync when connected' }[Store.cloud] || '…'}</p>
      <div class="row"><button class="btn" id="syncNow">⟳ Sync now</button><button class="btn" id="chpw">Change password</button><button class="btn danger" id="signOut">Sign out</button></div><div id="syncMsg" class="mt"></div>`;
    return `<p>Sign in to sync your progress between your phone and computer.</p>
      <form id="authForm" style="max-width:420px">
        <label class="field"><span>Email</span><input class="input" type="email" name="email" autocomplete="email" required></label>
        <label class="field"><span>Password</span><input class="input" type="password" name="password" autocomplete="current-password" minlength="8" required></label>
        <div class="row"><button class="btn primary" data-act="in">Sign in</button><button class="btn" data-act="up">Create account</button><button type="button" class="btn small" id="forgot">Forgot password?</button></div>
      </form><div id="syncMsg" class="mt"></div>`;
  }

  function wireSync(root, rerender) {
    const msg = t => { const m = root.querySelector('#syncMsg'); if (m) m.innerHTML = t; };
    const form = root.querySelector('#authForm');
    if (form) {
      let act = 'in';
      form.querySelectorAll('[data-act]').forEach(b => b.onclick = () => act = b.dataset.act);
      form.onsubmit = async e => {
        e.preventDefault();
        const email = form.email.value.trim(), pw = form.password.value;
        msg('<span class="muted">Connecting…</span>');
        try {
          if (act === 'up') {
            const r = await Sync.signUp(email, pw);
            if (r.needsConfirmation) { msg(`<div class="feedback ok">Account created! Check your email and click the confirmation link, then sign in here.</div>`); return; }
          } else await Sync.signIn(email, pw);
          await afterSignIn();
          toast('☁️ Signed in — progress synced');
          rerender();
        } catch (err) { msg(`<div class="feedback bad">${esc(err.message || String(err))}</div>`); }
      };
      root.querySelector('#forgot').onclick = async () => {
        const email = form.email.value.trim();
        if (!email) { msg('<div class="feedback near">Type your email first.</div>'); return; }
        try { await Sync.resetPassword(email); msg('<div class="feedback ok">Password reset email sent.</div>'); } catch (err) { msg(`<div class="feedback bad">${esc(err.message)}</div>`); }
      };
    }
    const q = s => root.querySelector(s);
    if (q('#syncNow')) q('#syncNow').onclick = async () => { msg('<span class="muted">Syncing…</span>'); await Store.refresh(); Store.save({ quiet: true }); setTimeout(rerender, 900); };
    if (q('#signOut')) q('#signOut').onclick = async () => { await Sync.signOut(); Store.cloud = 'signed-out'; Store.status(); toast('Signed out. Progress stays on this device.'); rerender(); };
    if (q('#chpw')) q('#chpw').onclick = async () => {
      const pw = prompt('New password (min. 8 characters):');
      if (!pw) return;
      try { await Sync.updatePassword(pw); toast('Password updated ✓'); } catch (err) { msg(`<div class="feedback bad">${esc(err.message)}</div>`); }
    };
  }

  async function afterSignIn() {
    // Merge this device's progress with the cloud copy, then save the result everywhere
    let remote = null;
    try { remote = await Sync.pull(); } catch (_) {}
    const mine = S().profile ? S() : null;
    const merged = Store.merge(mine, remote);
    if (merged) Store.importJSON(merged);
    else Store.save({ quiet: true });
    Store.cloud = 'ok';
  }

  function syncPage() {
    view.innerHTML = `<div class="card hero" style="max-width:620px"><div class="eyebrow">Cloud sync</div><h1>Sign in</h1>${syncCard()}
      <p class="mt"><a href="#/welcome">← Back</a></p></div>`;
    wireSync(view, () => { location.hash = S().profile ? '#/' : '#/welcome'; });
  }

  // ---------- boot ----------
  window.addEventListener('hashchange', route);
  // Coming back to the app (e.g. after studying on your phone): pull the latest progress
  document.addEventListener('visibilitychange', async () => {
    if (document.visibilityState !== 'visible' || !Sync.user) return;
    const changed = await Store.refresh();
    if (changed && /^#?\/?(|course|homework|cards|vocab|writing|listening|speaking|profile)$/.test(location.hash)) route();
  });
  Store.load().then(() => {
    // Returning from an email confirmation / password-reset link
    if (/type=recovery/.test(location.hash)) {
      location.hash = '#/profile';
      setTimeout(async () => { const pw = prompt('Choose a new password (min. 8 characters):'); if (pw) { try { await Sync.updatePassword(pw); toast('Password updated ✓'); } catch (e) { toast(esc(e.message)); } } }, 500);
      return;
    }
    if (/access_token=|error_description=/.test(location.hash)) {
      if (Sync.user) afterSignIn().then(() => { location.hash = S().profile ? '#/' : '#/welcome'; });
      else location.hash = '#/sync';
      return;
    }
    route();
  });
})();
