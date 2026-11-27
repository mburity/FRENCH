// ===== Level A2 — Élémentaire =====
window.COURSE = window.COURSE || [];
COURSE.push(
{
  id: 'a2-1', level: 'A2', title: 'Passé composé with avoir', fr: 'Le passé composé (1)', minutes: 30,
  tags: ['passe-compose'],
  body: `
<p>The <b>passé composé</b> tells completed actions in the past: <i>I ate, I have eaten</i>.</p>
<p><b>Formula:</b> avoir (present) + past participle.</p>
<table><tr><th>verb type</th><th>participle</th><th>example</th></tr>
<tr><td>-er</td><td>-é</td><td class="fr">parler → parlé</td></tr>
<tr><td>-ir</td><td>-i</td><td class="fr">finir → fini</td></tr>
<tr><td>-re</td><td>-u</td><td class="fr">vendre → vendu</td></tr></table>
<div class="ex">Hier, j'ai mangé une pizza. Nous avons fini le projet.<em>Yesterday I ate a pizza. We finished the project.</em></div>
<h3>Common irregular participles</h3>
<p>avoir → <b>eu</b> · être → <b>été</b> · faire → <b>fait</b> · prendre → <b>pris</b> · mettre → <b>mis</b> · voir → <b>vu</b> · boire → <b>bu</b> · lire → <b>lu</b> · pouvoir → <b>pu</b> · vouloir → <b>voulu</b> · dire → <b>dit</b> · écrire → <b>écrit</b> · ouvrir → <b>ouvert</b></p>
<h3>Negation</h3>
<div class="ex">Je n'ai pas vu le film.<em>ne … pas surrounds the auxiliary (avoir), not the participle.</em></div>
<p>Time words: <b>hier</b> (yesterday), <b>la semaine dernière</b> (last week), <b>il y a deux jours</b> (two days ago), <b>déjà</b> (already), <b>ne … pas encore</b> (not yet).</p>`,
  vocab: [
    ['hier', 'yesterday'], ['la semaine dernière', 'last week'], ['il y a deux jours', 'two days ago'], ['déjà', 'already'], ['pas encore', 'not yet'],
    ['fait', 'done/made (faire)'], ['pris', 'taken (prendre)'], ['vu', 'seen (voir)'], ['bu', 'drunk (boire)'], ['lu', 'read (lire)'],
    ['ouvert', 'opened (ouvrir)'], ['le week-end dernier', 'last weekend'],
  ],
  practice: [
    { t: 'fill', q: "Hier, j'ai ___ (regarder) un film.", a: ['regardé'] },
    { t: 'fill', q: 'Nous avons ___ (prendre) le train.', a: ['pris'] },
    { t: 'fill', q: 'Ils ont ___ (faire) les courses.', a: ['fait'] },
    { t: 'mcq', q: 'I haven\'t read the book.', o: ["Je n'ai lu pas le livre.", "Je n'ai pas lu le livre.", 'Je ne pas ai lu le livre.'], a: 1 },
    { t: 'tr', q: 'She finished her homework.', a: ['elle a fini ses devoirs'] },
    { t: 'order', a: "Nous avons vu ce film la semaine dernière", en: 'We saw this film last week.' },
    { t: 'listen', a: "Il y a deux jours, j'ai écrit une lettre." },
    { t: 'speak', a: "Le week-end dernier, j'ai fait du vélo.", en: 'Last weekend, I went cycling.' },
  ],
  homework: {
    exercises: [
      { t: 'fill', q: 'Tu as ___ (boire) du café ce matin ?', a: ['bu'] },
      { t: 'fill', q: 'Vous avez ___ (attendre) longtemps ?', a: ['attendu'] },
      { t: 'fill', q: "J'ai ___ (ouvrir) la fenêtre.", a: ['ouvert'] },
      { t: 'tr', q: 'We have already eaten.', a: ['nous avons déjà mangé', 'on a déjà mangé'] },
      { t: 'tr', q: "I didn't see Paul yesterday.", a: ["je n'ai pas vu paul hier", "hier, je n'ai pas vu paul"] },
      { t: 'listen', a: 'Elle a pris le bus et elle a lu un magazine.' },
    ],
    writing: {
      prompt: 'Tell what you did last weekend. Use at least 6 different verbs in the passé composé with avoir, including 3 irregular participles.',
      min: 50,
      checklist: ['6 verbs in passé composé', '3 irregular participles', 'Time expressions (hier, samedi…)', 'One negative sentence'],
      model: "Samedi matin, j'ai fait le ménage et j'ai pris un long petit-déjeuner. L'après-midi, j'ai vu une exposition avec ma sœur et nous avons bu un chocolat chaud. Le soir, j'ai lu un roman. Dimanche, je n'ai pas travaillé : j'ai regardé un film et j'ai téléphoné à mes parents.",
    },
  },
},
{
  id: 'a2-2', level: 'A2', title: 'Passé composé with être', fr: 'Le passé composé (2)', minutes: 30,
  tags: ['passe-compose', 'agreement'],
  body: `
<p>About 15 verbs (mostly movement / change of state) use <b>être</b> instead of avoir. Remember <b>DR MRS VANDERTRAMP</b>:</p>
<p class="fr">devenir, revenir, monter, rester, sortir, venir, aller, naître, descendre, entrer, rentrer, tomber, retourner, arriver, mourir, partir</p>
<p>…plus <b>all reflexive verbs</b> (se lever, s'habiller — see next units).</p>
<h3>Agreement!</h3>
<p>With être, the participle agrees with the subject like an adjective:</p>
<div class="ex">Il est allé · Elle est allée · Ils sont allés · Elles sont allées<em>He / she / they went</em></div>
<div class="ex">Marie est née en 1990. Nous sommes arrivés en retard.<em>Marie was born in 1990. We arrived late.</em></div>
<div class="tip">Participles: venir → <b>venu</b>, naître → <b>né</b>, mourir → <b>mort</b>, partir → <b>parti</b>, descendre → <b>descendu</b>.</div>`,
  vocab: [
    ['aller', 'to go'], ['venir', 'to come'], ['arriver', 'to arrive'], ['partir', 'to leave'], ['sortir', 'to go out'], ['entrer', 'to enter'],
    ['rester', 'to stay'], ['tomber', 'to fall'], ['naître (né)', 'to be born'], ['mourir (mort)', 'to die'], ['en retard', 'late'], ["à l'heure", 'on time'],
  ],
  practice: [
    { t: 'mcq', q: 'Nous ___ partis à 8 heures.', o: ['avons', 'sommes', 'êtes'], a: 1 },
    { t: 'fill', q: 'Elle est ___ (aller) au cinéma.', a: ['allée'] },
    { t: 'fill', q: 'Ils sont ___ (venir) avec nous.', a: ['venus'] },
    { t: 'mcq', q: "Hier, j'___ un gâteau.", o: ['ai fait', 'suis fait'], a: 0 },
    { t: 'tr', q: 'She was born in Paris.', a: ['elle est née à paris'] },
    { t: 'order', a: 'Nous sommes restés à la maison', en: 'We stayed at home.' },
    { t: 'listen', a: 'Elles sont arrivées en retard.' },
    { t: 'speak', a: 'Je suis sorti avec des amis et je suis rentré tard.', en: 'I went out with friends and came home late.' },
  ],
  homework: {
    exercises: [
      { t: 'fill', q: 'Marie et Julie sont ___ (tomber).', a: ['tombées'] },
      { t: 'fill', q: 'Mon grand-père est ___ (mourir) en 2010.', a: ['mort'] },
      { t: 'mcq', q: 'Vous ___ entrés ?', o: ['avez', 'êtes'], a: 1 },
      { t: 'tr', q: 'They (masc.) left yesterday.', a: ['ils sont partis hier', 'hier, ils sont partis'] },
      { t: 'listen', a: 'Nous sommes montés au sommet.' },
    ],
    writing: {
      prompt: 'Tell the story of a trip you took. Mix verbs with avoir and être (at least 4 of each) and pay attention to agreement.',
      min: 60,
      checklist: ['4 verbs with être', '4 verbs with avoir', 'Correct agreement (e / s)', 'Time sequence (d\'abord, ensuite, enfin)'],
      model: "L'été dernier, ma copine et moi, nous sommes allés en Bretagne. D'abord, nous avons pris le train jusqu'à Rennes. Ensuite, nous sommes arrivés à Saint-Malo. Nous avons mangé des crêpes et nous avons visité la vieille ville. Un jour, ma copine est tombée sur la plage ! Nous sommes restés une semaine, puis nous sommes rentrés à Paris.",
    },
  },
},
{
  id: 'a2-3', level: 'A2', title: 'Near future & places', fr: 'Le futur proche et les lieux', minutes: 25,
  tags: ['futur-proche', 'prepositions'],
  body: `
<h3>Futur proche = aller + infinitive</h3>
<div class="ex">Je vais partir demain. Nous allons manger au restaurant.<em>I'm going to leave tomorrow. We're going to eat at the restaurant.</em></div>
<p>Negation: <i>Je <b>ne</b> vais <b>pas</b> travailler.</i></p>
<h3>Passé récent = venir de + infinitive</h3>
<div class="ex">Il vient d'arriver.<em>He has just arrived.</em></div>
<h3>Going to / being in places</h3>
<table><tr><th>place</th><th>use</th><th>example</th></tr>
<tr><td>city</td><td class="fr">à</td><td>à Paris, à Tokyo</td></tr>
<tr><td>feminine country (-e)</td><td class="fr">en</td><td>en France, en Italie</td></tr>
<tr><td>masculine country</td><td class="fr">au</td><td>au Canada, au Japon, au Brésil</td></tr>
<tr><td>plural country</td><td class="fr">aux</td><td>aux États-Unis</td></tr></table>
<p><b>à + le = au</b>, <b>à + les = aux</b>: <i>au cinéma, à la plage, à l'hôpital, aux toilettes</i>. With people: <b>chez</b> (<i>chez moi, chez le médecin</i>).</p>`,
  vocab: [
    ['demain', 'tomorrow'], ['ce soir', 'tonight'], ['la semaine prochaine', 'next week'], ['venir de', 'to have just'], ['chez moi', 'at my place'],
    ['la plage', 'the beach'], ['la gare', 'train station'], ["l'aéroport (m)", 'airport'], ['le voyage', 'trip'], ['les vacances (f)', 'holidays'],
    ['visiter', 'to visit (a place)'], ['rendre visite à', 'to visit (a person)'],
  ],
  practice: [
    { t: 'fill', q: 'Nous ___ voyager en juin. (are going to)', a: ['allons'] },
    { t: 'mcq', q: 'Je vais ___ Portugal.', o: ['en', 'au', 'à'], a: 1 },
    { t: 'mcq', q: 'Elle habite ___ Espagne.', o: ['en', 'au', 'à la'], a: 0 },
    { t: 'fill', q: 'On va ___ cinéma ce soir ?', a: ['au'] },
    { t: 'tr', q: 'I have just eaten.', a: ['je viens de manger'] },
    { t: 'tr', q: "We're going to New York next week.", a: ['nous allons à new york la semaine prochaine', 'on va à new york la semaine prochaine'] },
    { t: 'listen', a: 'Ils vont passer les vacances aux États-Unis.' },
    { t: 'speak', a: 'Ce soir, je vais dîner chez mes parents.', en: "Tonight, I'm going to have dinner at my parents' place." },
  ],
  homework: {
    exercises: [
      { t: 'mcq', q: 'Ils habitent ___ Pays-Bas.', o: ['au', 'aux', 'en'], a: 1 },
      { t: 'fill', q: 'Tu vas ___ médecin ? (to the doctor\'s)', a: ['chez le'] },
      { t: 'fill', q: 'Le train ___ de partir. (has just)', a: ['vient'] },
      { t: 'tr', q: "I'm not going to work tomorrow.", a: ['je ne vais pas travailler demain', 'demain, je ne vais pas travailler'] },
      { t: 'listen', a: "Je vais rendre visite à ma grand-mère à Marseille." },
    ],
    writing: {
      prompt: 'Plan your dream holiday: where are you going, with whom, what are you going to do each day? Use the futur proche and at least 3 place prepositions.',
      min: 60,
      checklist: ['5+ verbs in futur proche', 'à + city', 'en/au + country', 'au/à la + place', 'One "venir de"'],
      model: "Je viens de réserver mes billets ! En août, je vais aller au Maroc avec mon frère. D'abord, nous allons passer trois jours à Marrakech. Nous allons visiter les souks et manger un tajine. Ensuite, nous allons aller à la plage, à Essaouira. Je ne vais pas travailler du tout !",
    },
  },
},
{
  id: 'a2-4', level: 'A2', title: 'Reflexive verbs & daily routine', fr: 'La routine quotidienne', minutes: 25,
  tags: ['reflexive'],
  body: `
<p>Reflexive verbs have an extra pronoun: the action "comes back" to the subject.</p>
<table><tr><th>se lever (to get up)</th></tr>
<tr><td class="fr">je me lève</td></tr><tr><td class="fr">tu te lèves</td></tr><tr><td class="fr">il/elle se lève</td></tr>
<tr><td class="fr">nous nous levons</td></tr><tr><td class="fr">vous vous levez</td></tr><tr><td class="fr">ils/elles se lèvent</td></tr></table>
<div class="ex">Je me réveille à 7h, je me douche et je m'habille.<em>I wake up at 7, shower and get dressed.</em></div>
<p><b>Negation:</b> <i>Je ne me lève pas tôt.</i> &nbsp; <b>Passé composé (with être!):</b> <i>Elle s'est levée tard.</i></p>
<p><b>Futur proche:</b> the pronoun matches the subject: <i>Je vais me coucher.</i></p>
<div class="tip">Some verbs change meaning: <i>s'appeler</i> (to be called), <i>s'amuser</i> (to have fun), <i>s'ennuyer</i> (to be bored), <i>se souvenir de</i> (to remember), <i>se dépêcher</i> (to hurry).</div>`,
  vocab: [
    ['se réveiller', 'to wake up'], ['se lever', 'to get up'], ['se doucher', 'to shower'], ["s'habiller", 'to get dressed'], ['se coucher', 'to go to bed'],
    ['se dépêcher', 'to hurry'], ["s'amuser", 'to have fun'], ["s'ennuyer", 'to be bored'], ['se souvenir de', 'to remember'], ['tôt', 'early'],
    ['tard', 'late'], ["d'habitude", 'usually'],
  ],
  practice: [
    { t: 'fill', q: 'Nous ___ levons à 6h.', a: ['nous'] },
    { t: 'fill', q: 'Tu ___ couches tard ?', a: ['te'] },
    { t: 'mcq', q: 'Elle ___ levée à midi.', o: ["s'est", "s'a", 'se est'], a: 0 },
    { t: 'tr', q: "I'm going to go to bed.", a: ['je vais me coucher'] },
    { t: 'tr', q: 'Hurry up! (tu)', a: ['dépêche-toi'], e: 'Imperative: pronoun after the verb with a hyphen, <i>te</i> → <i>toi</i>.' },
    { t: 'order', a: "D'habitude je me réveille tôt", en: 'Usually I wake up early.' },
    { t: 'listen', a: 'Les enfants se sont bien amusés au parc.' },
    { t: 'speak', a: 'Le matin, je me lève, je me douche et je prends un café.', en: 'In the morning I get up, shower and have a coffee.' },
  ],
  homework: {
    exercises: [
      { t: 'fill', q: 'Vous ___ souvenez de moi ?', a: ['vous'] },
      { t: 'fill', q: 'Je ne ___ ennuie jamais.', a: ["m'"] },
      { t: 'tr', q: 'We had fun.', a: ['nous nous sommes amusés', 'on s\'est amusés', 'on s\'est amusé', 'nous nous sommes amusées'] },
      { t: 'tr', q: 'They get dressed quickly.', a: ["ils s'habillent vite", "elles s'habillent vite", "ils s'habillent rapidement"] },
      { t: 'speak', a: 'Je me suis couché très tard hier soir.', en: 'I went to bed very late last night.' },
    ],
    writing: {
      prompt: 'Describe your daily routine, then what was different yesterday. Use 6 reflexive verbs: present for the routine, passé composé for yesterday.',
      min: 60,
      checklist: ['6 reflexive verbs', 'Present tense routine', 'Passé composé with être for yesterday', 'Time words (d\'abord, puis, ensuite)'],
      model: "D'habitude, je me réveille à six heures et demie. Je me lève tout de suite, je me douche et je m'habille. Puis je me dépêche pour prendre le bus. Le soir, je me couche vers onze heures. Mais hier, c'était dimanche : je me suis réveillé à dix heures, je ne me suis pas dépêché et je me suis bien amusé avec mes amis.",
    },
  },
},
{
  id: 'a2-5', level: 'A2', title: 'Object pronouns', fr: 'Les pronoms COD et COI', minutes: 30,
  tags: ['pronouns-objects'],
  body: `
<p>Pronouns replace nouns to avoid repetition. They go <b>before the conjugated verb</b>.</p>
<table><tr><th></th><th>direct (COD)</th><th>indirect (COI, à + person)</th></tr>
<tr><td>me</td><td class="fr">me (m')</td><td class="fr">me (m')</td></tr>
<tr><td>you</td><td class="fr">te (t')</td><td class="fr">te (t')</td></tr>
<tr><td>him/her/it</td><td class="fr">le / la (l')</td><td class="fr">lui</td></tr>
<tr><td>us / you</td><td class="fr">nous / vous</td><td class="fr">nous / vous</td></tr>
<tr><td>them</td><td class="fr">les</td><td class="fr">leur</td></tr></table>
<div class="ex">Tu vois Paul ? — Oui, je <b>le</b> vois.<em>Do you see Paul? — Yes, I see him.</em></div>
<div class="ex">Tu parles à Marie ? — Oui, je <b>lui</b> parle.<em>Are you talking to Marie? — Yes, I'm talking to her.</em></div>
<p>Verbs with <b>à + person</b> → indirect: parler à, téléphoner à, donner à, dire à, écrire à, répondre à, demander à.</p>
<div class="tip">With an infinitive, the pronoun goes before the infinitive: <i>Je vais <b>le</b> faire.</i> In passé composé, before the auxiliary: <i>Je <b>l'</b>ai vu.</i></div>`,
  vocab: [
    ['donner', 'to give'], ['dire', 'to say / tell'], ['téléphoner à', 'to call (someone)'], ['répondre à', 'to answer'], ['demander à', 'to ask (someone)'],
    ['envoyer', 'to send'], ['prêter', 'to lend'], ['aider', 'to help (+ COD)'], ['le cadeau', 'gift'], ['le message', 'message'],
    ['offrir', 'to offer / give (a gift)'], ['montrer', 'to show'],
  ],
  practice: [
    { t: 'mcq', q: 'Tu aimes cette chanson ? — Oui, je ___ adore.', o: ['la', "l'", 'lui'], a: 1 },
    { t: 'mcq', q: 'Tu téléphones à tes parents ? — Oui, je ___ téléphone.', o: ['les', 'leur', 'lui'], a: 1 },
    { t: 'fill', q: 'Tu as vu le film ? — Oui, je ___ ai vu.', a: ["l'"] },
    { t: 'fill', q: 'Il écrit à sa sœur ? — Oui, il ___ écrit.', a: ['lui'] },
    { t: 'tr', q: "I'm going to help them.", a: ['je vais les aider'] },
    { t: 'order', a: 'Je lui ai donné un cadeau', en: 'I gave him/her a gift.' },
    { t: 'listen', a: 'Elle ne nous répond jamais.' },
  ],
  homework: {
    exercises: [
      { t: 'fill', q: 'Tu connais Marc ? — Oui, je ___ connais bien.', a: ['le'] },
      { t: 'fill', q: 'Vous parlez aux étudiants ? — Oui, nous ___ parlons.', a: ['leur'] },
      { t: 'mcq', q: 'Où sont mes clés ? Je ne ___ trouve pas.', o: ['les', 'leur', 'la'], a: 0 },
      { t: 'tr', q: 'Can you help me?', a: ['tu peux m\'aider', 'vous pouvez m\'aider', 'peux-tu m\'aider', 'pouvez-vous m\'aider'] },
      { t: 'speak', a: 'Je te téléphone ce soir, promis !', en: "I'll call you tonight, promise!" },
    ],
    writing: {
      prompt: 'Write a short message to a friend about gifts you bought for your family and what you are going to say to them. Replace nouns with pronouns where possible.',
      min: 50,
      checklist: ['2 direct pronouns (le/la/les)', '2 indirect pronouns (lui/leur)', 'One pronoun with an infinitive', 'One pronoun in passé composé'],
      model: "Salut Emma ! J'ai trouvé des cadeaux pour ma famille. Pour ma mère, j'ai acheté un foulard : je vais le lui offrir dimanche. Mes frères adorent les jeux vidéo, donc je leur ai pris un nouveau jeu. Je les ai cachés dans mon armoire ! Et toi, tu as parlé à ta sœur ? Tu lui as dit pour la fête ? Bisous !",
    },
  },
},
);
