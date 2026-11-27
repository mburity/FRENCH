// Verb conjugator used by the grammar drills
(function () {
  const P = ['je', 'tu', 'il/elle', 'nous', 'vous', 'ils/elles'];

  const PRESENT = {
    'être': ['suis', 'es', 'est', 'sommes', 'êtes', 'sont'],
    avoir: ['ai', 'as', 'a', 'avons', 'avez', 'ont'],
    aller: ['vais', 'vas', 'va', 'allons', 'allez', 'vont'],
    faire: ['fais', 'fais', 'fait', 'faisons', 'faites', 'font'],
    pouvoir: ['peux', 'peux', 'peut', 'pouvons', 'pouvez', 'peuvent'],
    vouloir: ['veux', 'veux', 'veut', 'voulons', 'voulez', 'veulent'],
    venir: ['viens', 'viens', 'vient', 'venons', 'venez', 'viennent'],
    prendre: ['prends', 'prends', 'prend', 'prenons', 'prenez', 'prennent'],
    savoir: ['sais', 'sais', 'sait', 'savons', 'savez', 'savent'],
    devoir: ['dois', 'dois', 'doit', 'devons', 'devez', 'doivent'],
    voir: ['vois', 'vois', 'voit', 'voyons', 'voyez', 'voient'],
    dire: ['dis', 'dis', 'dit', 'disons', 'dites', 'disent'],
    mettre: ['mets', 'mets', 'met', 'mettons', 'mettez', 'mettent'],
    partir: ['pars', 'pars', 'part', 'partons', 'partez', 'partent'],
    lire: ['lis', 'lis', 'lit', 'lisons', 'lisez', 'lisent'],
    écrire: ['écris', 'écris', 'écrit', 'écrivons', 'écrivez', 'écrivent'],
    manger: ['mange', 'manges', 'mange', 'mangeons', 'mangez', 'mangent'],
    commencer: ['commence', 'commences', 'commence', 'commençons', 'commencez', 'commencent'],
  };
  const PARTICIPLE = {
    'être': 'été', avoir: 'eu', aller: 'allé', faire: 'fait', pouvoir: 'pu', vouloir: 'voulu', venir: 'venu',
    prendre: 'pris', savoir: 'su', devoir: 'dû', voir: 'vu', dire: 'dit', mettre: 'mis', partir: 'parti',
    lire: 'lu', écrire: 'écrit',
  };
  const FUTURE_STEM = {
    'être': 'ser', avoir: 'aur', aller: 'ir', faire: 'fer', pouvoir: 'pourr', vouloir: 'voudr', venir: 'viendr',
    savoir: 'saur', devoir: 'devr', voir: 'verr',
  };
  const SUBJ = {
    'être': ['sois', 'sois', 'soit', 'soyons', 'soyez', 'soient'],
    avoir: ['aie', 'aies', 'ait', 'ayons', 'ayez', 'aient'],
    faire: ['fasse', 'fasses', 'fasse', 'fassions', 'fassiez', 'fassent'],
    pouvoir: ['puisse', 'puisses', 'puisse', 'puissions', 'puissiez', 'puissent'],
    savoir: ['sache', 'saches', 'sache', 'sachions', 'sachiez', 'sachent'],
    aller: ['aille', 'ailles', 'aille', 'allions', 'alliez', 'aillent'],
    vouloir: ['veuille', 'veuilles', 'veuille', 'voulions', 'vouliez', 'veuillent'],
  };
  const ETRE_VERBS = ['aller', 'venir', 'partir', 'arriver', 'entrer', 'sortir', 'rester', 'tomber', 'naître', 'mourir', 'monter', 'descendre', 'retourner', 'devenir', 'rentrer'];

  const REGULAR = ['parler', 'aimer', 'travailler', 'habiter', 'regarder', 'écouter', 'arriver', 'rester', 'finir', 'choisir', 'réussir', 'vendre', 'attendre', 'répondre', 'entendre', 'rentrer'];
  const VERBS = [...Object.keys(PRESENT), ...REGULAR];
  const EN = {
    'être': 'to be', avoir: 'to have', aller: 'to go', faire: 'to do/make', pouvoir: 'can', vouloir: 'to want', venir: 'to come',
    prendre: 'to take', savoir: 'to know', devoir: 'must', voir: 'to see', dire: 'to say', mettre: 'to put', partir: 'to leave',
    lire: 'to read', écrire: 'to write', manger: 'to eat', commencer: 'to begin', parler: 'to speak', aimer: 'to like/love',
    travailler: 'to work', habiter: 'to live', regarder: 'to watch', écouter: 'to listen', arriver: 'to arrive', rester: 'to stay',
    finir: 'to finish', choisir: 'to choose', réussir: 'to succeed', vendre: 'to sell', attendre: 'to wait', répondre: 'to answer',
    entendre: 'to hear', rentrer: 'to go home',
  };

  function present(v) {
    if (PRESENT[v]) return PRESENT[v];
    const st = v.slice(0, -2);
    if (v.endsWith('er')) return ['e', 'es', 'e', 'ons', 'ez', 'ent'].map(e => st + e);
    if (v.endsWith('ir')) return ['is', 'is', 'it', 'issons', 'issez', 'issent'].map(e => st + e);
    if (v.endsWith('re')) return ['s', 's', '', 'ons', 'ez', 'ent'].map(e => st + e);
  }
  function participle(v) {
    if (PARTICIPLE[v]) return PARTICIPLE[v];
    const st = v.slice(0, -2);
    return v.endsWith('er') ? st + 'é' : v.endsWith('ir') ? st + 'i' : st + 'u';
  }
  function imparfait(v) {
    const st = v === 'être' ? 'ét' : present(v)[3].replace(/ons$/, '');
    return ['ais', 'ais', 'ait', 'ions', 'iez', 'aient'].map((e, i) => (st.endsWith('ge') && i >= 3 && i <= 4 ? st.slice(0, -1) : st.endsWith('ç') && i >= 3 && i <= 4 ? st.slice(0, -1) + 'c' : st) + e);
  }
  function futStem(v) { return FUTURE_STEM[v] || (v.endsWith('re') ? v.slice(0, -1) : v); }
  function futur(v) { return ['ai', 'as', 'a', 'ons', 'ez', 'ont'].map(e => futStem(v) + e); }
  function conditionnel(v) { return ['ais', 'ais', 'ait', 'ions', 'iez', 'aient'].map(e => futStem(v) + e); }
  function passeCompose(v) {
    const pp = participle(v);
    if (ETRE_VERBS.includes(v)) return PRESENT['être'].map((a, i) => `${a} ${pp}${i >= 3 ? 's' : ''}`);
    return PRESENT.avoir.map(a => `${a} ${pp}`);
  }
  function subjonctif(v) {
    if (SUBJ[v]) return SUBJ[v];
    const st = present(v)[5].replace(/ent$/, '');
    const imp = imparfait(v);
    return ['e', 'es', 'e', null, null, 'ent'].map((e, i) => (e === null ? imp[i] : st + e));
  }

  const TENSES = {
    present: { label: 'Présent', level: 'A1', fn: present },
    passeCompose: { label: 'Passé composé', level: 'A2', fn: passeCompose },
    imparfait: { label: 'Imparfait', level: 'B1', fn: imparfait },
    futur: { label: 'Futur simple', level: 'B1', fn: futur },
    conditionnel: { label: 'Conditionnel', level: 'B1', fn: conditionnel },
    subjonctif: { label: 'Subjonctif présent', level: 'B2', fn: subjonctif },
  };

  // Answer variants: agreement for être verbs (allé/allée/allés/allées)
  function accepts(v, tense, i) {
    const form = TENSES[tense].fn(v)[i];
    if (tense === 'passeCompose' && ETRE_VERBS.includes(v)) {
      const base = form.replace(/s$/, '');
      return [base, base + 'e', base + 's', base + 'es'];
    }
    return [form];
  }

  function pronoun(i, form) {
    if (i === 0 && /^[aeéèêiîoôuh]/i.test(form)) return "j'";
    return P[i] === 'il/elle' ? 'il / elle' : P[i] === 'ils/elles' ? 'ils / elles' : P[i];
  }

  window.Conj = { P, VERBS, IRREGULAR: Object.keys(PRESENT), REGULAR, EN, TENSES, accepts, pronoun, ETRE_VERBS };
})();
