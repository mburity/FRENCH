// Progress storage. Saved to up to three places at once:
//  1. data/progress.json through the local server (desktop app / VS Code)
//  2. this browser's localStorage (always — works offline)
//  3. the cloud (Supabase) when you're signed in — syncs phone ↔ computer
// When two copies differ, they are merged item by item (nothing you did on one device is lost).
(function () {
  const LS_KEY = 'parcours-progress-v1';
  const LOCAL = /^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname);
  // Local progress server: same origin on :4321, or :4321 when opened through Live Server (Go Live)
  const API = !LOCAL ? null : location.port === '4321' ? '/api/progress' : 'http://localhost:4321/api/progress';
  const LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1'];

  function today(d = new Date()) {
    const z = n => String(n).padStart(2, '0');
    return `${d.getFullYear()}-${z(d.getMonth() + 1)}-${z(d.getDate())}`;
  }

  function fresh() {
    return {
      version: 1,
      createdAt: new Date().toISOString(),
      profile: null,               // set during onboarding
      xp: 0,
      activity: {},                // { 'YYYY-MM-DD': xp }
      streak: { count: 0, last: null, best: 0 },
      lessons: {},                 // { lessonId: { completed, score, completedAt, attempts } }
      homework: {},                // { lessonId: { status, score, writing, submittedAt } }
      cards: {},                   // { cardId: { front, back, ex, deck, ef, interval, reps, due, lapses, last } }
      topics: {},                  // { tag: { right, wrong } } — finds your weak points
      skills: { vocab: 0, grammar: 0, writing: 0, listening: 0, speaking: 0 }, // XP per skill
      vocab: {},                   // { themeId: { best, seen } }
      writing: [],                 // portfolio entries
      writingDrafts: {},
      listening: {},               // { itemId: { best, attempts } }
      speaking: {},                // { itemId: { best, attempts } }
      mistakes: [],                // recent mistakes for review
      settings: { strictAccents: false, ttsRate: 0.9, voice: '' },
    };
  }

  let state = fresh();
  let serverOnline = false;
  let cloud = 'off';               // off | signed-out | ok | error | offline
  let saveTimer = null;
  const listeners = [];

  function fill(base, saved) {
    // Keep new fields added in future versions while loading old progress files
    for (const k of Object.keys(saved || {})) {
      if (base[k] && typeof base[k] === 'object' && !Array.isArray(base[k]) && saved[k] && typeof saved[k] === 'object' && !Array.isArray(saved[k])) {
        base[k] = fill(base[k], saved[k]);
      } else base[k] = saved[k];
    }
    return base;
  }

  // ---------- Merge two progress copies (e.g. phone + computer) ----------
  const clone = o => JSON.parse(JSON.stringify(o));
  const newer = (a, b) => ((a?.savedAt || '') >= (b?.savedAt || '') ? [a, b] : [b, a]);
  function mergeMap(a = {}, b = {}, pick) {
    const out = { ...a };
    for (const k of Object.keys(b)) out[k] = k in a ? pick(a[k], b[k]) : b[k];
    return out;
  }
  function merge(x, y) {
    if (!x) return y ? clone(y) : null;
    if (!y) return clone(x);
    const [n, o] = newer(clone(x), clone(y));   // n = most recently saved copy (wins for settings/profile)
    const m = n;
    m.profile = n.profile || o.profile;
    if (m.profile && o.profile && (n.profile.level || 'A1') < (o.profile.level || 'A1')) m.profile.level = o.profile.level;
    m.createdAt = [n.createdAt, o.createdAt].filter(Boolean).sort()[0];
    m.activity = mergeMap(n.activity, o.activity, (a, b) => Math.max(a, b));
    m.xp = Math.max(n.xp || 0, o.xp || 0, Object.values(m.activity).reduce((s, v) => s + v, 0));
    m.skills = mergeMap(n.skills, o.skills, (a, b) => Math.max(a, b));
    m.streak = { ...((n.streak?.last || '') >= (o.streak?.last || '') ? n.streak : o.streak), best: Math.max(n.streak?.best || 0, o.streak?.best || 0) };
    m.lessons = mergeMap(n.lessons, o.lessons, (a, b) => ({ ...a, ...b, completed: a.completed || b.completed, score: Math.max(a.score || 0, b.score || 0), attempts: Math.max(a.attempts || 0, b.attempts || 0), completedAt: [a.completedAt, b.completedAt].filter(Boolean).sort()[0] }));
    m.homework = mergeMap(n.homework, o.homework, (a, b) => {
      if ((a.status === 'done') !== (b.status === 'done')) return a.status === 'done' ? a : b;
      return (a.submittedAt || a.assignedAt || '') >= (b.submittedAt || b.assignedAt || '') ? a : b;
    });
    m.cards = mergeMap(n.cards, o.cards, (a, b) => ((a.last || 0) >= (b.last || 0) ? a : b));
    m.topics = mergeMap(n.topics, o.topics, (a, b) => ({ right: Math.max(a.right, b.right), wrong: Math.max(a.wrong, b.wrong) }));
    const best = (a, b) => ({ ...a, ...b, best: Math.max(a.best || 0, b.best || 0), attempts: Math.max(a.attempts || 0, b.attempts || 0), seen: Math.max(a.seen || 0, b.seen || 0) });
    m.vocab = mergeMap(n.vocab, o.vocab, best);
    m.listening = mergeMap(n.listening, o.listening, best);
    m.speaking = mergeMap(n.speaking, o.speaking, best);
    const seen = new Set();
    m.writing = [...(n.writing || []), ...(o.writing || [])].filter(w => !seen.has(w.id) && seen.add(w.id)).sort((a, b) => (b.date || '').localeCompare(a.date || ''));
    m.writingDrafts = { ...(o.writingDrafts || {}), ...(n.writingDrafts || {}) };
    m.savedAt = n.savedAt;
    return m;
  }
  const same = (a, b) => { const s = o => JSON.stringify({ ...o, savedAt: 0 }); return s(a) === s(b); };

  // ---------- Load ----------
  async function load() {
    let fromServer = null, fromLocal = null, fromCloud = null;
    if (API) {
      try {
        const r = await fetch(API, { cache: 'no-store' });
        if (r.ok) { serverOnline = true; fromServer = await r.json(); }
      } catch (_) { serverOnline = false; }
    }
    try { fromLocal = JSON.parse(localStorage.getItem(LS_KEY) || 'null'); } catch (_) {}
    if (window.Sync?.available) {
      await Sync.init();
      if (Sync.user) {
        try { fromCloud = await Sync.pull(); cloud = 'ok'; } catch (_) { cloud = navigator.onLine ? 'error' : 'offline'; }
      } else cloud = 'signed-out';
    }
    const merged = [fromServer, fromLocal, fromCloud].reduce((acc, s) => (s ? merge(acc, s) : acc), null);
    state = fill(fresh(), merged || {});
    // If the copies disagreed, write the merged result back everywhere
    if ([fromServer, fromLocal, fromCloud].some(s => s && !same(s, state))) save({ quiet: true });
    else status();
    return state;
  }

  // Pull from the cloud again (e.g. when you come back to the app after using your phone)
  async function refresh() {
    if (!window.Sync?.user) return false;
    try {
      const remote = await Sync.pull();
      cloud = 'ok';
      if (!remote || same(remote, state)) { status(); return false; }
      const before = JSON.stringify(state);
      state = fill(fresh(), merge(state, remote));
      if (JSON.stringify(state) !== before) { save({ quiet: true }); return true; }
    } catch (_) { cloud = navigator.onLine ? 'error' : 'offline'; status(); }
    return false;
  }

  function status(text) {
    const el = document.getElementById('saveStatus');
    if (!el) return;
    if (text) { el.textContent = text; return; }
    const parts = [];
    if (serverOnline) parts.push('💾 Saved on this computer');
    if (cloud === 'ok') parts.push('☁️ Synced');
    else if (cloud === 'signed-out') parts.push('☁️ Sign in to sync');
    else if (cloud === 'error') parts.push('☁️ Sync error — retrying');
    else if (cloud === 'offline') parts.push('☁️ Offline — will sync later');
    if (!parts.length) parts.push('Saved in this browser');
    el.textContent = parts.join(' · ');
  }

  function save(opts = {}) {
    if (!opts.quiet) state.savedAt = new Date().toISOString();
    else state.savedAt = state.savedAt || new Date().toISOString();
    try { localStorage.setItem(LS_KEY, JSON.stringify(state)); } catch (_) {}
    clearTimeout(saveTimer);
    status('Saving…');
    saveTimer = setTimeout(async () => {
      const body = JSON.stringify(state);
      if (API) {
        try {
          const r = await fetch(API, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body });
          serverOnline = r.ok;
        } catch (_) { serverOnline = false; }
      }
      if (window.Sync?.user) {
        try { await Sync.push(JSON.parse(body)); cloud = 'ok'; } catch (_) { cloud = navigator.onLine ? 'error' : 'offline'; }
      }
      status();
    }, 600);
    if (!opts.quiet) listeners.forEach(fn => fn(state));
  }

  // Retry cloud sync when the connection comes back
  window.addEventListener('online', () => { if (window.Sync?.user) save({ quiet: true }); });

  function addXP(n, skill) {
    if (!n) return;
    const d = today();
    state.xp += n;
    state.activity[d] = (state.activity[d] || 0) + n;
    if (skill && state.skills[skill] !== undefined) state.skills[skill] += n;
    const s = state.streak;
    if (s.last !== d) {
      const y = new Date(); y.setDate(y.getDate() - 1);
      s.count = s.last === today(y) ? s.count + 1 : 1;
      s.last = d;
      s.best = Math.max(s.best || 0, s.count);
    }
  }

  function trackTopic(tag, ok) {
    if (!tag) return;
    const t = state.topics[tag] || (state.topics[tag] = { right: 0, wrong: 0 });
    ok ? t.right++ : t.wrong++;
  }

  function logMistake(m) {
    state.mistakes.unshift({ ...m, at: new Date().toISOString() });
    state.mistakes = state.mistakes.slice(0, 60);
  }

  function exportJSON() {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `french-progress-${today()}.json`;
    a.click();
  }

  function importJSON(obj) { state = fill(fresh(), obj); save(); }
  function reset() { state = fresh(); save(); }

  // Heartbeat so the desktop launcher's server knows the app is still open
  if (API) setInterval(() => { fetch(API.replace('/progress', '/ping'), { cache: 'no-store' }).catch(() => {}); }, 60 * 1000);

  window.Store = {
    LEVELS, today, load, save, refresh, merge, addXP, trackTopic, logMistake, exportJSON, importJSON, reset, status,
    get state() { return state; },
    get online() { return serverOnline; },
    get local() { return LOCAL; },
    get cloud() { return cloud; },
    set cloud(v) { cloud = v; },
    onChange(fn) { listeners.push(fn); },
  };
})();
