// Shared exercise engine + audio helpers (text-to-speech & speech recognition)
(function () {
  const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  // ---------- Text comparison ----------
  function norm(s) {
    return String(s || '').toLowerCase()
      .replace(/[’‘`´]/g, "'").replace(/[«»“”"]/g, '')
      .replace(/\s*'\s*/g, "'")
      .replace(/[.,!?;:…]+/g, ' ')
      .replace(/\s+/g, ' ').trim();
  }
  const noAccents = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/œ/g, 'oe').replace(/æ/g, 'ae');

  // returns 'ok' | 'near' (accents only) | 'bad'
  function check(input, answers, strict) {
    const list = Array.isArray(answers) ? answers : [answers];
    const n = norm(input);
    if (!n) return 'bad';
    if (list.some(a => norm(a) === n)) return 'ok';
    if (list.some(a => noAccents(norm(a)) === noAccents(n))) return strict ? 'bad' : 'near';
    return 'bad';
  }

  // Word-level similarity 0..1 (for dictation & speaking)
  function similarity(a, b) {
    const x = noAccents(norm(a)).split(' ').filter(Boolean);
    const y = noAccents(norm(b)).split(' ').filter(Boolean);
    if (!x.length && !y.length) return 1;
    const d = Array.from({ length: x.length + 1 }, (_, i) => [i, ...Array(y.length).fill(0)]);
    for (let j = 1; j <= y.length; j++) d[0][j] = j;
    for (let i = 1; i <= x.length; i++)
      for (let j = 1; j <= y.length; j++)
        d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (x[i - 1] === y[j - 1] ? 0 : 1));
    return Math.max(0, 1 - d[x.length][y.length] / Math.max(x.length, y.length));
  }

  // Highlight which target words were missed
  function diffHTML(target, said) {
    const heard = new Set(noAccents(norm(said)).split(' '));
    return target.split(/\s+/).map(w => {
      const k = noAccents(norm(w));
      return heard.has(k) || !k ? `<span>${esc(w)}</span>` : `<span style="color:var(--rouge);text-decoration:underline">${esc(w)}</span>`;
    }).join(' ');
  }

  // ---------- Text to speech ----------
  let voices = [];
  function loadVoices() { voices = (speechSynthesis.getVoices() || []).filter(v => /^fr/i.test(v.lang)); }
  if ('speechSynthesis' in window) { loadVoices(); speechSynthesis.onvoiceschanged = loadVoices; }

  function utter(text, opts = {}) {
    const u = new SpeechSynthesisUtterance(String(text).replace(/\(.*?\)/g, ''));
    u.lang = 'fr-FR';
    const st = window.Store?.state?.settings || {};
    u.rate = opts.rate || st.ttsRate || 0.9;
    u.pitch = opts.pitch || 1;
    const pool = opts.voiceIndex !== undefined && voices.length > 1 ? voices : null;
    const localVoice = opts.lang && voices.find(v => v.lang.toLowerCase() === opts.lang.toLowerCase());
    const v = localVoice || (pool ? pool[opts.voiceIndex % pool.length] : (voices.find(v => v.name === st.voice) || voices.find(v => v.lang === 'fr-FR') || voices[0]));
    if (v) { u.voice = v; if (localVoice) u.lang = v.lang; }
    return u;
  }
  function speak(text, rate, voice = {}) {
    if (!('speechSynthesis' in window)) return;
    speechSynthesis.cancel();
    speechSynthesis.speak(utter(text, { ...voice, rate }));
  }
  const voiceData = ({ lang, pitch } = {}) => `${lang ? ` data-lang="${esc(lang)}"` : ''}${pitch ? ` data-pitch="${pitch}"` : ''}`;
  const speakBtn = (text, title = 'Listen', voice) => `<button type="button" class="speak" title="${esc(title)}" aria-label="${esc(title)}" data-say="${esc(text)}"${voiceData(voice)}>🔊</button>`;
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-say]');
    if (b) {
      e.stopPropagation();
      speak(b.dataset.say, +b.dataset.rate || undefined, { lang: b.dataset.lang, pitch: +b.dataset.pitch || undefined });
    }
  });

  // ---------- Speech recognition ----------
  const Rec = window.SpeechRecognition || window.webkitSpeechRecognition;
  function listen(onResult, onEnd, opts = {}) {
    if (!Rec) { onEnd && onEnd('unsupported'); return null; }
    const r = new Rec();
    r.lang = 'fr-FR'; r.interimResults = true; r.maxAlternatives = 3; r.continuous = !!opts.continuous;
    let finalText = '';
    r.onresult = ev => {
      let interim = '';
      for (let i = ev.resultIndex; i < ev.results.length; i++) {
        const res = ev.results[i];
        if (res.isFinal) finalText += (finalText ? ' ' : '') + res[0].transcript.trim(); else interim += res[0].transcript;
      }
      onResult((finalText + ' ' + interim).trim(), !!finalText);
    };
    r.onerror = ev => onEnd && onEnd(ev.error);
    r.onend = () => onEnd && onEnd(null, finalText);
    r.start();
    return r;
  }

  // ---------- Accent keyboard ----------
  const ACCENTS = ['é', 'è', 'ê', 'ë', 'à', 'â', 'ç', 'î', 'ï', 'ô', 'û', 'ù', 'œ', '«', '»'];
  function accentBar() {
    return `<div class="accent-bar">${ACCENTS.map(a => `<button type="button" data-acc="${a}" tabindex="-1">${a}</button>`).join('')}</div>`;
  }
  document.addEventListener('mousedown', e => {
    const b = e.target.closest('[data-acc]');
    if (!b) return;
    e.preventDefault();
    const box = b.closest('.ex-box, .acc-scope') || document;
    const inp = box.querySelector('input.answer-input, textarea.input') || document.activeElement;
    if (!inp || !('value' in inp)) return;
    const s = inp.selectionStart ?? inp.value.length, en = inp.selectionEnd ?? s;
    inp.value = inp.value.slice(0, s) + b.dataset.acc + inp.value.slice(en);
    inp.focus(); inp.selectionStart = inp.selectionEnd = s + 1;
    inp.dispatchEvent(new Event('input'));
  });

  const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

  // ---------- Exercise runner ----------
  // Exercise shapes (see app/content/README in README.md):
  //  {t:'mcq', q, o:[...], a:index, e}
  //  {t:'fill', q:'Je ___ étudiant.', a:['suis'], e, hint}
  //  {t:'tr', q:'English sentence', a:['French', ...], e}
  //  {t:'order', a:'Sentence to rebuild', en:'translation'}
  //  {t:'listen', a:'Sentence to write from audio'}
  //  {t:'speak', a:'Sentence to say aloud', en}
  function run(root, list, opts = {}) {
    const results = list.map(() => null);
    let i = 0;
    const strict = !!(window.Store?.state?.settings?.strictAccents);

    function dots() {
      return `<div class="progress-dots">${list.map((_, k) => `<i class="${results[k] === true ? 'ok' : results[k] === false ? 'bad' : k === i ? 'cur' : ''}"></i>`).join('')}</div>`;
    }

    function finish() {
      const score = Math.round(100 * results.filter(Boolean).length / list.length);
      opts.onDone && opts.onDone(score, results);
    }

    function render() {
      const ex = list[i];
      let body = '';
      const head = `<div class="row spread"><span class="eyebrow">${opts.title ? esc(opts.title) + ' · ' : ''}${i + 1} / ${list.length}</span></div>`;
      if (ex.t === 'mcq') {
        body = `<div class="ex-q">${ex.q}</div><div class="options">${ex.o.map((o, k) => `<button class="opt" data-k="${k}">${o}</button>`).join('')}</div>`;
      } else if (ex.t === 'fill' || ex.t === 'tr') {
        const label = ex.t === 'tr' ? `<div class="eyebrow">Translate into French</div>` : `<div class="eyebrow">Fill in the blank</div>`;
        body = `${label}<div class="ex-q">${ex.q}</div>${ex.hint ? `<p class="muted small">Hint: ${ex.hint}</p>` : ''}
          <form class="check-form"><input class="answer-input" autocomplete="off" spellcheck="false" placeholder="Type your answer…">${accentBar()}
          <div class="row"><button class="btn primary">Check</button><button type="button" class="btn skip">I don't know</button></div></form>`;
      } else if (ex.t === 'order') {
        body = `<div class="eyebrow">Put the words in order</div>${ex.en ? `<div class="ex-q">${esc(ex.en)}</div>` : ''}
          <div class="tokens built"></div><div class="tokens pool">${shuffle(ex.a.replace(/[.!?]$/, '').split(' ')).map(w => `<button class="token">${esc(w)}</button>`).join('')}</div>
          <div class="row"><button class="btn primary ord-check">Check</button><button class="btn ord-reset">Reset</button></div>`;
      } else if (ex.t === 'listen') {
        body = `<div class="eyebrow">Listen and write what you hear</div>
          <div class="row" style="margin:10px 0 14px">${speakBtn(ex.a, 'Listen to the dictation', opts.voice)} <button class="btn small" data-say="${esc(ex.a)}" data-rate="0.6"${voiceData(opts.voice)}>🐢 Slow</button></div>
          <form class="check-form"><input class="answer-input" autocomplete="off" spellcheck="false" placeholder="Écrivez ici…">${accentBar()}
          <div class="row"><button class="btn primary">Check</button></div></form>`;
      } else if (ex.t === 'speak') {
        body = `<div class="eyebrow">Say it out loud</div><div class="ex-q">${esc(ex.a)} ${speakBtn(ex.a)}</div>${ex.en ? `<p class="muted">${esc(ex.en)}</p>` : ''}
          <div class="row"><button class="btn primary mic">🎙 Speak</button><button class="btn skip">Skip</button></div><div class="heard mt muted"></div>`;
      }
      root.innerHTML = `<div class="ex-box">${dots()}${head}${body}<div class="fb"></div></div>`;
      wire(ex);
      const inp = root.querySelector('.answer-input');
      if (inp) inp.focus();
      if (ex.t === 'listen') setTimeout(() => speak(ex.a), 300);
    }

    function feedback(kind, ex, extra = '') {
      const ok = kind !== 'bad';
      results[i] = ok;
      opts.onAnswer && opts.onAnswer(ex, ok);
      const correct = ex.t === 'mcq' ? ex.o[ex.a] : Array.isArray(ex.a) ? ex.a[0] : ex.a;
      const msg = kind === 'ok' ? 'Très bien ! ✓' : kind === 'near' ? 'Presque ! Watch the accents.' : 'Pas tout à fait.';
      root.querySelector('.fb').innerHTML = `<div class="feedback ${kind}"><b>${msg}</b>
        ${kind !== 'ok' ? `<div class="explain">Answer: <span class="fr">${correct}</span> ${speakBtn(String(correct).replace(/<[^>]+>/g, ''))}</div>` : ''}
        ${extra}${ex.e ? `<div class="explain">${ex.e}</div>` : ''}</div>
        <div class="row mt"><button class="btn primary next">${i + 1 < list.length ? 'Continue →' : 'See results'}</button></div>`;
      root.querySelectorAll('input, .check-form button, .opt, .token, .ord-check, .mic, .skip').forEach(b => b.disabled = true);
      const n = root.querySelector('.next');
      n.focus();
      n.onclick = () => { i++; i < list.length ? render() : finish(); };
    }

    function wire(ex) {
      if (ex.t === 'mcq') {
        root.querySelectorAll('.opt').forEach(b => b.onclick = () => {
          const k = +b.dataset.k;
          b.classList.add(k === ex.a ? 'right' : 'wrong');
          root.querySelector(`.opt[data-k="${ex.a}"]`).classList.add('right');
          feedback(k === ex.a ? 'ok' : 'bad', ex);
        });
      }
      const form = root.querySelector('.check-form');
      if (form) {
        form.onsubmit = e => {
          e.preventDefault();
          const v = form.querySelector('input').value;
          if (ex.t === 'listen') {
            const sim = similarity(ex.a, v);
            const kind = check(v, ex.a, strict) !== 'bad' ? check(v, ex.a, strict) : sim >= 0.85 ? 'near' : 'bad';
            feedback(kind, ex, `<div class="explain">Match: ${Math.round(sim * 100)}% — ${diffHTML(ex.a, v)}</div>`);
          } else feedback(check(v, ex.a, strict), ex);
        };
      }
      root.querySelectorAll('.skip').forEach(b => b.onclick = () => feedback('bad', ex));
      if (ex.t === 'order') {
        const built = root.querySelector('.built'), pool = root.querySelector('.pool');
        root.querySelectorAll('.token').forEach(t => t.onclick = () => (t.parentElement === pool ? built : pool).appendChild(t));
        root.querySelector('.ord-reset').onclick = () => [...built.children].forEach(t => pool.appendChild(t));
        root.querySelector('.ord-check').onclick = () => {
          const s = [...built.children].map(t => t.textContent).join(' ');
          feedback(norm(s) === norm(ex.a) ? 'ok' : 'bad', ex);
        };
      }
      if (ex.t === 'speak') {
        const heard = root.querySelector('.heard');
        root.querySelector('.mic').onclick = () => {
          heard.textContent = 'Listening… speak now';
          let stopped = false;
          const r = listen(t => heard.innerHTML = `Heard: <span class="fr">${esc(t)}</span>`, (err, finalText) => {
            if (stopped) return;
            if (err) stopped = true;
            if (err === 'unsupported') { heard.innerHTML = 'Speech recognition needs Edge or Chrome. Say it aloud, then judge yourself: <button class="btn small selfok">I said it well</button>'; root.querySelector('.selfok').onclick = () => feedback('ok', ex); return; }
            if (err) { heard.textContent = `Microphone error (${err}). Check the mic permission and try again.`; return; }
            if (finalText === undefined) return;
            stopped = true;
            if (!finalText) { heard.textContent = "I didn't catch that — press Speak and try again."; return; }
            const sim = similarity(ex.a, finalText || '');
            feedback(sim >= 0.8 ? 'ok' : sim >= 0.6 ? 'near' : 'bad', ex, `<div class="explain">Pronunciation match: <b>${Math.round(sim * 100)}%</b> — ${diffHTML(ex.a, finalText || '')}</div>`);
          });
          if (!r) return;
        };
      }
    }

    render();
  }

  window.Ex = { run, check, norm, similarity, diffHTML, speak, utter, speakBtn, frVoices: () => voices, listen, accentBar, shuffle, esc, canListen: !!Rec };
})();
